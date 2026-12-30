/* Trekky Mountain 3D — Three.js + Motor Completo 2026 (36 eventos) + Estética 2027 */
(function () {
  "use strict";

  if (typeof THREE === "undefined") {
    document.getElementById("webgl-fallback").style.display = "flex";
    return;
  }

  const GRID_W = 20, GRID_H = 20, HEX_R = 0.92;
  const HEX_W = Math.sqrt(3) * HEX_R;
  const FINALE_ORDER = [30, 31, 35, 36];
  const STATS = ["cordura", "hambreSed", "temperatura", "energia"];
  const STAT_LABELS = { cordura: "COR", hambreSed: "HS", temperatura: "TMP", energia: "ENE" };
  const STAT_NAMES = { cordura: "Cordura", hambreSed: "Hambre-Sed", temperatura: "Temperatura", energia: "Energía" };
  const PHASE_WEIGHTS = { 1: 1.0, 2: 1.2, 3: 1.5, 4: 2.0 };
  const PHASE_NAMES = { 1: "Fase I (Base)", 2: "Fase II (Ascenso)", 3: "Fase III (Cumbre)", 4: "Fase IV (Cierre)" };

  const ITEM_CATALOG = {
    syringe_green:  { name: "Jeringa Verde",  cordura: 0,  hambreSed: 0,  temperatura: 10, energia: 30 },
    syringe_purple: { name: "Jeringa Morada", cordura: 20, hambreSed: 0,  temperatura: 0,  energia: 0  },
    berries_purple: { name: "Bayas Moradas",  cordura: 0,  hambreSed: 25, temperatura: 0,  energia: 0  },
    water_bottle:   { name: "Botella Agua",   cordura: 0,  hambreSed: 10, temperatura: 0,  energia: 0  }
  };
  const DRAIN_PER_STEP = { cordura: 1, hambreSed: 1, temperatura: 1, energia: 1 };

  const COMP_NAMES = {
    APR: "Análisis de problemas", COM: "Comunicación", LID: "Liderazgo",
    PYO: "Planificación y organización", TAP: "Tolerancia a la presión",
    TEE: "Trabajo en equipo", TFR: "Tolerancia a la frustración", CTD: "Capacidad de toma de decisiones"
  };
  const COMP_COLORS = {
    DISC: 0xd9e2ec, BTSA: 0x3fd0c9, APR: 0x38bdf8, COM: 0x22d3ee,
    LID: 0x7fdc9a, PYO: 0xffb547, TAP: 0xff7a7a, TEE: 0x10b981, TFR: 0xe672d2, CTD: 0xfb923c
  };
  const BTSA_NAMES = {
    FI: "Lógico - Estructurado (FI)", FD: "Estratega - Creativo (FD)",
    BI: "Hacedor - Detallista (BI)", BD: "Empático - Armonizador (BD)"
  };
  const DISC_NAMES = { D: "Dominancia (D)", I: "Influencia (I)", S: "Estabilidad (S)", C: "Cumplimiento (C)" };
  const DISC_COORDS = { D: { x: 1, y: 1 }, I: { x: -1, y: 1 }, S: { x: -1, y: -1 }, C: { x: 1, y: -1 } };

  const EVENT_LAYOUT = {
    1:[2,4], 2:[4,3], 3:[6,4], 4:[9,2], 5:[11,4], 6:[12,2], 7:[14,3], 8:[15,4], 9:[18,2], 10:[18,5],
    11:[17,7], 12:[14,7], 13:[14,9], 14:[17,10], 15:[19,12], 16:[17,17], 17:[15,13], 18:[15,17], 19:[13,16], 20:[11,18],
    21:[12,13], 22:[11,11], 23:[10,9], 24:[9,12], 25:[8,15], 26:[6,15], 27:[3,15], 28:[1,17], 29:[2,13], 30:[6,11],
    31:[7,9], 32:[9,5], 33:[8,7], 34:[4,8], 35:[3,6], 36:[1,2]
  };

  const CREW_VOICES = {
    DISC: [
      { name: "Deby", color: "#ec4899", text: "Cada minuto cuenta; elijamos un rumbo claro y avancemos." },
      { name: "Lisa", color: "#eab308", text: "Asegurémonos de que nadie del equipo quede atrás o incómodo." }
    ],
    BTSA: [
      { name: "Morty", color: "#ef4444", text: "Prefiero revisar paso a paso lo que tenemos comprobado." },
      { name: "Walter", color: "#f97316", text: "¿Y si miramos posibilidades nuevas antes de encerrarnos en una?" }
    ],
    BARS: [
      { name: "Deby", color: "#ec4899", text: "Fíjate bien en qué dato real cambia la situación antes de actuar." },
      { name: "Morty", color: "#ef4444", text: "Si decidimos sin respaldo nos puede costar recursos en la subida." }
    ]
  };

  const FULL_TEMPLATE = {
    name: "Líder de Operaciones (36 eventos · 8 competencias)",
    expectedBtsa: "FI",
    expectedDisc: "D",
    competences: { APR: [true, 3], COM: [true, 2], LID: [true, 3], PYO: [true, 3], TAP: [true, 3], TEE: [true, 2], TFR: [true, 2], CTD: [true, 4] }
  };

  // --- Utilidades de grilla ---
  function hexToWorld(col, row) {
    const x = (col - GRID_W / 2) * HEX_W + ((row & 1) ? HEX_W / 2 : 0);
    const z = ((GRID_H / 2) - row) * (1.5 * HEX_R);
    return { x, z };
  }

  function hexElevation(col, row) {
    const dx = (col - 7) / 11;
    const dz = (row - 9) / 11;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const ridge = Math.max(0, 1.0 - dist * 0.85);
    const noise = (Math.sin(col * 0.8 + row * 0.4) * 0.28 + Math.cos(row * 0.9 - col * 0.3) * 0.2);
    return 0.65 + ridge * 3.8 + noise;
  }

  function hexDistance(a, b) {
    const ax = a.col - ((a.row - (a.row & 1)) >> 1), az = a.row, ay = -ax - az;
    const bx = b.col - ((b.row - (b.row & 1)) >> 1), bz = b.row, by = -bx - bz;
    return (Math.abs(ax - bx) + Math.abs(ay - by) + Math.abs(az - bz)) / 2;
  }

  // Mismas casillas bloqueadas (obstáculos) que TrekkyWeb 2D; nunca bloquean (0,0) ni los 36 eventos
  const OBSTACLE_COORDS = new Set([
    "1,4","3,2","5,1","5,2","5,5","7,3","8,1","8,4","10,3","10,6","12,5","13,2","13,5",
    "16,2","16,5","16,8","15,6","14,11","13,11","12,8","10,12","9,10","8,12","7,6","5,7",
    "5,10","4,11","3,10","2,8","1,9","2,15","4,16","5,14","6,17","8,18","9,16","10,15",
    "12,16","14,14","16,14","18,14","18,9","18,7","15,11","13,13","11,7","6,13","4,13"
  ].filter(k => k !== "0,0" && !Object.values(EVENT_LAYOUT).some(c => `${c[0]},${c[1]}` === k)));

  function isBlocked(col, row) { return OBSTACLE_COORDS.has(`${col},${row}`); }

  function getNeighbors(c) {
    const offs = (c.row & 1) === 0
      ? [[1,0],[0,-1],[-1,-1],[-1,0],[-1,1],[0,1]]
      : [[1,0],[1,-1],[0,-1],[-1,0],[0,1],[1,1]];
    const res = [];
    for (const [dc, dr] of offs) {
      const nc = c.col + dc, nr = c.row + dr;
      if (nc >= 0 && nc < GRID_W && nr >= 0 && nr < GRID_H && !isBlocked(nc, nr)) res.push({ col: nc, row: nr });
    }
    return res;
  }

  function findPath(start, goal) {
    if (isBlocked(goal.col, goal.row)) return null;
    if (start.col === goal.col && start.row === goal.row) return [start];
    const key = p => `${p.col},${p.row}`;
    const open = [start], closed = new Set(), came = {};
    const g = { [key(start)]: 0 }, f = { [key(start)]: hexDistance(start, goal) };
    while (open.length) {
      open.sort((a, b) => (f[key(a)] ?? 1e9) - (f[key(b)] ?? 1e9));
      const cur = open.shift();
      if (cur.col === goal.col && cur.row === goal.row) {
        const path = [cur]; let k = key(cur);
        while (came[k]) { path.push(came[k]); k = key(came[k]); }
        return path.reverse();
      }
      closed.add(key(cur));
      for (const n of getNeighbors(cur)) {
        const nk = key(n);
        if (closed.has(nk)) continue;
        const tg = (g[key(cur)] ?? 0) + 1;
        if (!open.some(o => o.col === n.col && o.row === n.row)) open.push(n);
        else if (tg >= (g[nk] ?? 1e9)) continue;
        came[nk] = cur; g[nk] = tg; f[nk] = tg + hexDistance(n, goal);
      }
    }
    return null;
  }

  // --- Variables Three.js ---
  let scene, camera, renderer, raycaster, pointer;
  let hexMeshes = [], hexMap = {};
  let markerGroup, pathLine, crewGroup;
  let eventMarkers = {}; // eventId -> { mesh, beam, ring }
  let camAngle = 0.72, camPitch = 0.72, camDist = (window.innerWidth / window.innerHeight) < 0.85 ? 44 : 30;
  let isDragging = false, dragMoved = false, prevX = 0, prevY = 0;
  let pinchStartDist = 0, pinchStartCamDist = 30;
  let animTimer = null;
  let state = null;
  let clock = new THREE.Clock();

  // --- Audio Web API (sin archivos externos) ---
  let soundEnabled = true;
  let audioCtx = null;
  function playSfx(type) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain); gain.connect(audioCtx.destination);
      const now = audioCtx.currentTime;
      if (type === "click") { osc.frequency.setValueAtTime(520, now); gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08); osc.start(now); osc.stop(now + 0.08); }
      else if (type === "step") { osc.type = "triangle"; osc.frequency.setValueAtTime(220, now); osc.frequency.exponentialRampToValueAtTime(140, now + 0.07); gain.gain.setValueAtTime(0.04, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08); osc.start(now); osc.stop(now + 0.08); }
      else if (type === "event") { osc.type = "sine"; osc.frequency.setValueAtTime(440, now); osc.frequency.setValueAtTime(660, now + 0.09); gain.gain.setValueAtTime(0.06, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25); osc.start(now); osc.stop(now + 0.25); }
      else if (type === "confirm") { osc.frequency.setValueAtTime(587, now); osc.frequency.setValueAtTime(880, now + 0.07); gain.gain.setValueAtTime(0.06, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18); osc.start(now); osc.stop(now + 0.18); }
      else if (type === "victory") { osc.frequency.setValueAtTime(523, now); osc.frequency.setValueAtTime(659, now + 0.12); osc.frequency.setValueAtTime(784, now + 0.24); gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45); osc.start(now); osc.stop(now + 0.45); }
    } catch (_) {}
  }

  // --- Textos flotantes de stats ---
  function popDelta(text, isUp) {
    const host = document.getElementById("floating-deltas");
    if (!host) return;
    const el = document.createElement("div");
    el.className = "delta-pop " + (isUp ? "up" : "down");
    el.textContent = text;
    host.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 1550);
  }

  // --- Guardado automático localStorage ---
  const SAVE_KEY = "trekky_v01_save";
  function saveProgress() {
    if (!state) return;
    try {
      const data = {
        mode: state.mode,
        playerInfo: state.playerInfo,
        pos: state.pos,
        speed: state.speed,
        completedIds: Array.from(state.completedIds),
        crew: state.crew.map(m => ({ id: m.id, stats: m.stats })),
        run: state.run
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (_) {}
  }
  function loadSavedProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
  }
  function clearSavedProgress() {
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
  }

  // --- Onboarding ---
  let chosenSuitColor = "#3fd0c9";
  let pendingSelectedOption = null;
  let pendingOptionChanges = 0;

  function initThree() {
    const canvas = document.getElementById("scene-3d");
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x120e22, 1);

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x120e22, 0.014);

    camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 200);
    updateCamera();

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    // Iluminación nocturna bioluminiscente
    scene.add(new THREE.AmbientLight(0x8fa8ff, 0.65));
    const keyLight = new THREE.DirectionalLight(0xffb547, 0.85);
    keyLight.position.set(18, 28, 16);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xe672d2, 0.55);
    rimLight.position.set(-20, 14, -18);
    scene.add(rimLight);
    const peakLight = new THREE.PointLight(0x3fd0c9, 1.5, 28);
    const gemW = hexToWorld(7, 9);
    peakLight.position.set(gemW.x, hexElevation(7, 9) + 4, gemW.z);
    scene.add(peakLight);

    // Campo de estrellas
    const starGeo = new THREE.BufferGeometry();
    const starPos = [];
    for (let i = 0; i < 650; i++) {
      const r = 48 + Math.random() * 60;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos.push(r * Math.sin(p) * Math.cos(t), r * Math.cos(p) * 0.7 + 12, r * Math.sin(p) * Math.sin(t));
    }
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xf3eefc, size: 0.35, transparent: true, opacity: 0.8 })));

    // 400 columnas hexagonales 3D
    const colGeo = new THREE.CylinderGeometry(HEX_R * 0.96, HEX_R * 0.98, 1, 6);
    const mushCapGeo = new THREE.ConeGeometry(0.32, 0.22, 6);
    const mushStemGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.36, 5);
    const cryGeo = new THREE.OctahedronGeometry(0.35, 0);

    const rockGeo = new THREE.DodecahedronGeometry(0.46, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x100c1f, roughness: 0.92, metalness: 0.05, flatShading: true });
    const blockedHexMat = new THREE.MeshStandardMaterial({ color: 0x0d0919, roughness: 0.95, metalness: 0.0, flatShading: true });

    for (let row = 0; row < GRID_H; row++) {
      for (let col = 0; col < GRID_W; col++) {
        const w = hexToWorld(col, row);
        const h = hexElevation(col, row);
        const blocked = isBlocked(col, row);
        const color = blocked ? 0x0d0919 : (h > 3.6 ? 0x3b2c68 : (h > 2.4 ? 0x262952 : 0x1b1836));
        const mat = blocked ? blockedHexMat : new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.15, flatShading: true });
        const mesh = new THREE.Mesh(colGeo, mat);
        const colH = blocked ? h + 0.55 : h;
        mesh.scale.set(1, colH, 1);
        mesh.position.set(w.x, colH / 2 - 2.2, w.z);
        mesh.userData = { col, row, baseColor: color, topY: colH - 2.2, blocked };
        scene.add(mesh);
        hexMeshes.push(mesh);
        hexMap[`${col},${row}`] = mesh;

        if (blocked) {
          const rock = new THREE.Mesh(rockGeo, rockMat);
          rock.position.set(w.x, colH - 2.2 + 0.25, w.z);
          rock.scale.set(1.0, 0.9 + ((col + row) % 3) * 0.25, 0.95);
          rock.rotation.set(col * 0.5, row * 0.7, 0.2);
          scene.add(rock);
          continue;
        }

        // Decoración bioluminiscente sutil en hexágonos sin evento
        const hasEvent = Object.values(EVENT_LAYOUT).some(c => c[0] === col && c[1] === row);
        if (!hasEvent && ((col * 17 + row * 31) % 13 === 0)) {
          const cap = new THREE.Mesh(mushCapGeo, new THREE.MeshBasicMaterial({ color: 0xe672d2 }));
          const stem = new THREE.Mesh(mushStemGeo, new THREE.MeshStandardMaterial({ color: 0x5c4b80 }));
          stem.position.set(w.x + 0.25, h - 2.2 + 0.18, w.z - 0.18);
          cap.position.set(w.x + 0.25, h - 2.2 + 0.38, w.z - 0.18);
          scene.add(stem, cap);
        } else if (!hasEvent && h > 3.1 && ((col * 7 + row * 19) % 11 === 0)) {
          const cr = new THREE.Mesh(cryGeo, new THREE.MeshBasicMaterial({ color: 0x3fd0c9, transparent: true, opacity: 0.85 }));
          cr.position.set(w.x - 0.2, h - 2.2 + 0.35, w.z + 0.2);
          cr.scale.set(0.7, 1.8, 0.7);
          scene.add(cr);
        }
      }
    }

    // Obelisco luminoso en "La Gema" (#31 en 7,9)
    const gemHex = hexMap["7,9"];
    if (gemHex) {
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.95, 0),
        new THREE.MeshBasicMaterial({ color: 0x3fd0c9, wireframe: false, transparent: true, opacity: 0.9 })
      );
      gem.position.set(gemHex.position.x, gemHex.userData.topY + 2.4, gemHex.position.z);
      gem.scale.set(0.75, 1.45, 0.75);
      gem.name = "laGema";
      scene.add(gem);
    }

    markerGroup = new THREE.Group();
    scene.add(markerGroup);

    // Equipo 3D (4 astronautas estilizados)
    crewGroup = new THREE.Group();
    const crewCols = [0xef4444, 0xec4899, 0xf97316, 0xeab308];
    const offs = [[-0.26, -0.22], [0.26, -0.22], [-0.26, 0.22], [0.26, 0.22]];
    const bodyGeo = new THREE.CylinderGeometry(0.12, 0.16, 0.42, 6);
    const headGeo = new THREE.SphereGeometry(0.14, 8, 8);
    for (let i = 0; i < 4; i++) {
      const fig = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: crewCols[i], roughness: 0.4 }));
      body.position.y = 0.21;
      const head = new THREE.Mesh(headGeo, new THREE.MeshStandardMaterial({ color: 0xf3eefc, emissive: crewCols[i], emissiveIntensity: 0.35 }));
      head.position.y = 0.52;
      fig.add(body, head);
      fig.position.set(offs[i][0], 0, offs[i][1]);
      crewGroup.add(fig);
    }
    scene.add(crewGroup);

    // Controles de cámara (mouse) y raycast
    canvas.addEventListener("pointerdown", e => { isDragging = true; dragMoved = false; prevX = e.clientX; prevY = e.clientY; });
    window.addEventListener("pointermove", e => {
      if (!isDragging) return;
      const dx = e.clientX - prevX, dy = e.clientY - prevY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
      camAngle -= dx * 0.006;
      camPitch = Math.max(0.28, Math.min(1.28, camPitch + dy * 0.005));
      prevX = e.clientX; prevY = e.clientY;
      updateCamera();
    });
    window.addEventListener("pointerup", e => {
      if (isDragging && !dragMoved) onCanvasClick(e);
      isDragging = false;
    });
    canvas.addEventListener("wheel", e => {
      camDist = Math.max(12, Math.min(58, camDist + e.deltaY * 0.015));
      updateCamera();
    }, { passive: true });
    // Gestos táctiles para teléfono: 2 dedos = pellizcar para zoom
    canvas.addEventListener("touchstart", e => {
      if (e.touches.length === 2) {
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartCamDist = camDist;
      }
    }, { passive: true });
    canvas.addEventListener("touchmove", e => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0) {
          camDist = Math.max(12, Math.min(58, pinchStartCamDist * (pinchStartDist / dist)));
          updateCamera();
        }
      }
    }, { passive: true });
    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
  }

  function updateCamera() {
    const x = Math.cos(camPitch) * Math.sin(camAngle) * camDist;
    const y = Math.sin(camPitch) * camDist + 1.5;
    const z = Math.cos(camPitch) * Math.cos(camAngle) * camDist;
    camera.position.set(x, y, z);
    camera.lookAt(0, 0.2, 0);
  }

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const gema = scene.getObjectByName("laGema");
    if (gema) { gema.rotation.y = t * 0.9; gema.position.y = hexMap["7,9"].userData.topY + 2.3 + Math.sin(t * 2) * 0.2; }
    if (crewGroup) {
      crewGroup.children.forEach((fig, i) => {
        fig.position.y = Math.max(0, Math.sin(t * 3 + i * 1.1) * 0.06);
      });
    }
    Object.values(eventMarkers).forEach(m => {
      if (m.diamond) {
        m.diamond.rotation.y = t * 2.4;
        const bob = Math.sin(t * 3.1) * 0.18;
        m.diamond.position.y = m.baseY + bob;
        if (m.label) m.label.position.y = m.labelBaseY + bob;
      }
    });
    renderer.render(scene, camera);
  }

  function placeCrewAt(col, row) {
    const mesh = hexMap[`${col},${row}`];
    if (!mesh) return;
    crewGroup.position.set(mesh.position.x, mesh.userData.topY, mesh.position.z);
  }

  function createEventLabelSprite(text, accentHex) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const g = c.getContext("2d");

    // Fondo pill oscuro nocturno con borde ámbar
    g.fillStyle = "rgba(18, 14, 34, 0.90)";
    g.strokeStyle = "#" + accentHex.toString(16).padStart(6, "0");
    g.lineWidth = 4;
    const r = 20, x = 12, y = 14, w = c.width - 24, h = c.height - 28;
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
    g.fill();
    g.stroke();

    g.fillStyle = "#ffb547";
    g.font = "bold 30px 'Oxanium', 'Segoe UI', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    const clipped = text.length > 28 ? text.slice(0, 27) + "…" : text;
    g.fillText(clipped, c.width / 2, c.height / 2 + 1);

    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(4.8, 0.9, 1);
    sprite.renderOrder = 10;
    return sprite;
  }

  function rebuildEventMarkers() {
    while (markerGroup.children.length) markerGroup.remove(markerGroup.children[0]);
    eventMarkers = {};
    const unlocked = getUnlockedEventIds();

    // Optimizado: SOLO dibujar la gema pequeña flotante + etiqueta #N Título + haz sutil en el evento activo actual
    unlocked.forEach(evId => {
      const ev = state.eventsById[evId];
      const c = EVENT_LAYOUT[evId];
      if (!ev || !c) return;
      const hex = hexMap[`${c[0]},${c[1]}`];
      if (!hex) return;

      const color = COMP_COLORS[ev.kind === "BARS" ? ev.comp : ev.kind];
      const baseY = hex.userData.topY + 1.05;
      const diamond = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.36, 0),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.96 })
      );
      diamond.scale.set(0.85, 1.25, 0.85);
      diamond.position.set(hex.position.x, baseY, hex.position.z);
      markerGroup.add(diamond);

      const label = createEventLabelSprite(`#${ev.id} ${ev.title}`, color);
      const labelBaseY = baseY + 1.15;
      label.position.set(hex.position.x, labelBaseY, hex.position.z);
      markerGroup.add(label);

      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.24, 5.2, 6, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffb547, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
      );
      beam.position.set(hex.position.x, hex.userData.topY + 2.6, hex.position.z);
      markerGroup.add(beam);

      eventMarkers[evId] = { diamond, label, beam, baseY, labelBaseY };
    });
  }

  function renderPathPreview() {
    if (pathLine) { scene.remove(pathLine); pathLine = null; }
    hexMeshes.forEach(m => {
      m.material.emissive.setHex(0x000000);
      m.material.emissiveIntensity = 0;
    });
    if (!state.previewPath || state.previewPath.length < 2) return;

    const pts = [];
    state.previewPath.forEach(p => {
      const m = hexMap[`${p.col},${p.row}`];
      if (!m) return;
      m.material.emissive.setHex(0x3fd0c9);
      m.material.emissiveIntensity = 0.5;
      pts.push(new THREE.Vector3(m.position.x, m.userData.topY + 0.25, m.position.z));
    });
    pathLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0xffb547 })
    );
    scene.add(pathLine);
  }

  function onCanvasClick(e) {
    if (!state || state.moving || state.activeEvent || state.invSession) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hexMeshes);
    if (!hits.length) return;
    const picked = { col: hits[0].object.userData.col, row: hits[0].object.userData.row };
    if (isBlocked(picked.col, picked.row)) {
      showToast("Casilla bloqueada por obstáculo: rodea por otro hexágono.");
      return;
    }

    const pickedEvId = state.eventAt[`${picked.col},${picked.row}`];
    if (pickedEvId && state.activeIds.has(pickedEvId) && !state.completedIds.has(pickedEvId)) {
      const reason = getLockReason(pickedEvId);
      if (reason) { showToast(reason); return; }
    }

    if (state.previewPath) {
      const last = state.previewPath[state.previewPath.length - 1];
      if (last.col === picked.col && last.row === picked.row) {
        moveAlongPath(state.previewPath);
        return;
      }
    }

    const p = findPath(state.pos, picked);
    if (p && p.length > 1) {
      state.previewPath = p;
      const evId = state.eventAt[`${picked.col},${picked.row}`];
      const lbl = evId && state.activeIds.has(evId) && !state.completedIds.has(evId)
        ? ` → #${evId} ${state.eventsById[evId].title}` : "";
      showToast(`Ruta 3D: ${p.length - 1} pasos${lbl}. 2.º clic para subir.`);
      renderPathPreview();
    }
  }

  // --- Lógica completa idéntica a TrekkyWeb (36 eventos + orden + telemetría + TM26) ---
  function initGame() {
    if (animTimer) { clearInterval(animTimer); animTimer = null; }
    const mode = document.getElementById("select-mode").value;
    const events = (window.TREKKY_EVENTS || []).map(ev => ({
      ...ev, nodes: JSON.parse(JSON.stringify(ev.nodes)), rewards: ev.rewards ? ev.rewards.map(r => ({ ...r })) : []
    }));
    const eventsById = {}, eventAt = {};
    events.forEach(e => {
      eventsById[e.id] = e;
      const c = EVENT_LAYOUT[e.id];
      if (c) eventAt[`${c[0]},${c[1]}`] = e.id;
    });

    state = {
      tpl: FULL_TEMPLATE, mode, eventsById, eventAt,
      activeIds: new Set(events.map(e => e.id)),
      completedIds: new Set(),
      crew: [
        { id: "morty", name: "Morty", color: "#ef4444", role: "BI / C", stats: { cordura: 95, hambreSed: 90, temperatura: 94, energia: 92 } },
        { id: "deby", name: "Deby", color: "#ec4899", role: "FI / D", stats: { cordura: 95, hambreSed: 90, temperatura: 94, energia: 92 } },
        { id: "walter", name: "Walter", color: "#f97316", role: "FD / I", stats: { cordura: 95, hambreSed: 90, temperatura: 94, energia: 92 } },
        { id: "lisa", name: "Lisa", color: "#eab308", role: "BD / S", stats: { cordura: 95, hambreSed: 90, temperatura: 94, energia: 92 } }
      ],
      pos: { col: 0, row: 0 },
      previewPath: null, speed: 1, moving: false,
      activeEvent: null, activeNodeId: null, eventOpenedAt: 0, lastConsequence: null, invSession: null,
      playerInfo: { name: "Participante", email: "", role: "", suitColor: chosenSuitColor },
      run: { btsaAnswers: [], discAnswers: [], barsAnswers: [], decisionLog: [], totalAnswerChanges: 0, socialFrictionCount: 0, reachedZeroStat: false, zeroStatMoments: 0, startedAt: new Date() },
      logs: []
    };

    closeModals();
    placeCrewAt(0, 0);
    renderCrew();
    updateTopHud();
    rebuildEventMarkers();
    renderPathPreview();
    logEntry("Montaña 3D lista (400 hexágonos · 36 eventos).");
  }

  function getUnlockedEventIds() {
    const ids = Array.from(state.activeIds).filter(id => !state.completedIds.has(id)).sort((a, b) => a - b);
    if (!ids.length) return new Set();
    // Orden estrictamente lineal: #1 -> #2 -> #3 -> ... -> #36
    return new Set([ids[0]]);
  }

  function getLockReason(evId) {
    const unlocked = getUnlockedEventIds();
    if (unlocked.has(evId)) return null;
    const nextId = Array.from(unlocked)[0];
    const nextEv = state.eventsById[nextId];
    return `Bloqueado: primero debes completar el evento #${nextId} (${nextEv.title}).`;
  }

  function findNearestActiveEvent() {
    const unlocked = getUnlockedEventIds();
    let best = null;
    for (const id of unlocked) {
      const c = EVENT_LAYOUT[id];
      const p = findPath(state.pos, { col: c[0], row: c[1] });
      if (p && (!best || p.length < best.length)) best = p;
    }
    return best;
  }

  function moveAlongPath(path) {
    if (!path || path.length < 2 || state.moving) return;
    state.moving = true;
    let idx = 1;
    const stepMs = Math.max(70, Math.floor(280 / state.speed));
    animTimer = setInterval(() => {
      state.pos = path[idx];
      placeCrewAt(state.pos.col, state.pos.row);
      playSfx("step");
      applyTeamDelta({ cordura: -DRAIN_PER_STEP.cordura, hambreSed: -DRAIN_PER_STEP.hambreSed, temperatura: -DRAIN_PER_STEP.temperatura, energia: -DRAIN_PER_STEP.energia });
      idx++;
      renderCrew();
      updateTopHud();

      if (anyZero() && !state.run.reachedZeroStat) {
        state.run.reachedZeroStat = true;
        showToast("Stat en 0: la evaluación continúa bajo Presión ALTA.");
        logEntry("Aviso contextual: stat en 0 (Presión ALTA).");
      }
      if (anyZero()) state.run.zeroStatMoments++;

      if (idx >= path.length) {
        clearInterval(animTimer); animTimer = null;
        state.moving = false; state.previewPath = null;
        renderPathPreview();
        saveProgress();
        const evId = state.eventAt[`${state.pos.col},${state.pos.row}`];
        if (evId && state.activeIds.has(evId) && !state.completedIds.has(evId) && !getLockReason(evId)) {
          startEvent(evId);
        }
      }
    }, stepMs);
  }

  function getPressure() {
    let min = 100;
    state.crew.forEach(m => STATS.forEach(s => { if (m.stats[s] < min) min = m.stats[s]; }));
    return min < 30 ? "High" : min <= 70 ? "Medium" : "Low";
  }

  function anyZero() { return state.crew.some(m => STATS.some(s => m.stats[s] <= 0)); }
  function applyTeamDelta(d) {
    state.crew.forEach(m => STATS.forEach(s => { m.stats[s] = Math.max(0, Math.min(100, m.stats[s] + (d[s] || 0))); }));
  }

  function renderCrew() {
    document.getElementById("crew-panel").innerHTML = state.crew.map(m => `
      <div class="crew-card">
        <div class="crew-head">
          <div class="crew-name"><span class="suit-dot" style="background:${m.color}"></span><span>${m.name}</span></div>
          <span class="crew-role">${m.role}</span>
        </div>
        <div class="stats-row">
          ${STATS.map(s => {
            const v = m.stats[s];
            const bg = v > 70 ? "#7fdc9a" : v >= 30 ? "#ffd166" : "#ff7a7a";
            return `<div class="stat-hex" style="background:${bg}"><small>${STAT_LABELS[s]}</small><span>${v}</span></div>`;
          }).join("")}
        </div>
      </div>
    `).join("");
  }

  function updateTopHud() {
    document.getElementById("hud-events").textContent = `${state.completedIds.size}/${state.activeIds.size}`;
    document.getElementById("hud-pos").textContent = `(${state.pos.col},${state.pos.row})`;
    const unlocked = getUnlockedEventIds();
    const pEl = document.getElementById("hud-phase");
    if (!unlocked.size) pEl.textContent = "Completado";
    else {
      const f = Array.from(unlocked)[0];
      pEl.textContent = FINALE_ORDER.includes(f) ? `Cierre (#${f})` : PHASE_NAMES[state.eventsById[f].phase];
    }
    const pr = getPressure();
    const prEl = document.getElementById("hud-pressure");
    prEl.textContent = pr === "Low" ? "BAJA" : pr === "Medium" ? "MEDIA" : "ALTA";
    prEl.className = pr === "Low" ? "pressure-low" : pr === "Medium" ? "pressure-medium" : "pressure-high";
    document.getElementById("speed-val").textContent = state.speed.toFixed(1) + "x";

    const track = document.getElementById("route-track");
    const ids = Object.keys(state.eventsById).map(Number).sort((a, b) => a - b);
    track.innerHTML = ids.map(id => {
      const ev = state.eventsById[id];
      const cls = ["route-node"];
      if (FINALE_ORDER.includes(id) || ev.kind === "BTSA" || ev.kind === "DISC") cls.push("dl");
      if (state.completedIds.has(id)) cls.push("done");
      else if (unlocked.has(id)) cls.push("unlocked");
      return `<span class="${cls.join(" ")}" title="#${ev.id} ${ev.title} (${ev.kind})"></span>`;
    }).join("");
    document.getElementById("route-next").textContent = unlocked.size ? `Siguiente: #${Array.from(unlocked)[0]}` : "Completa";
  }

  function startEvent(evId) {
    state.activeEvent = state.eventsById[evId];
    state.activeNodeId = "n1";
    state.lastConsequence = null;
    state.eventOpenedAt = Date.now();
    pendingSelectedOption = null;
    pendingOptionChanges = 0;
    playSfx("event");
    renderEventModal();
    document.getElementById("modal-event").classList.remove("hidden");
  }

  function renderEventModal() {
    const ev = state.activeEvent, node = ev.nodes[state.activeNodeId];
    const pr = getPressure();
    const pLbl = pr === "Low" ? "Baja (>70%)" : pr === "Medium" ? "Media (30-69%)" : "Alta (<30%)";
    document.getElementById("ev-badge").textContent = ev.kind === "BARS" ? `BARS · ${ev.comp}` : ev.kind;
    document.getElementById("ev-title").textContent = `${ev.id}. ${ev.title}`;
    document.getElementById("ev-meta").textContent = PHASE_NAMES[ev.phase];
    document.getElementById("ev-context-bar").innerHTML = [
      `<span><strong>Enfoque:</strong> ${esc(ev.focusLabel || ev.kind)}</span>`,
      `<span><strong>Presión:</strong> ${pLbl}</span>`,
      `<span><strong>Etapa:</strong> ${ev.kind === "BARS" ? (state.activeNodeId === "n1" ? "Decisión 1/2" : "Decisión 2/2") : "Única"}</span>`
    ].join("");
    const cons = document.getElementById("ev-consequence");
    if (state.lastConsequence) { cons.textContent = "Consecuencia: " + state.lastConsequence; cons.classList.remove("hidden"); }
    else cons.classList.add("hidden");
    document.getElementById("ev-narrative").textContent = ev.narrative;
    document.getElementById("ev-crew-talk").innerHTML = (CREW_VOICES[ev.kind] || []).map(l =>
      `<div class="say"><span class="av" style="background:${l.color}">${l.name[0]}</span><div><strong>${l.name}:</strong> ${esc(l.text)}</div></div>`
    ).join("");
    document.getElementById("ev-prompt").textContent = node.prompt;
    const box = document.getElementById("ev-options");
    box.innerHTML = "";
    pendingSelectedOption = null;
    pendingOptionChanges = 0;
    const confirmBtn = document.getElementById("btn-ev-confirm");
    if (confirmBtn) confirmBtn.disabled = true;

    node.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "ev-opt-btn";
      btn.dataset.optId = opt.id;
      btn.innerHTML = `<kbd>${i + 1}</kbd><span>${esc(opt.text)}</span>`;
      btn.onclick = () => preselectOption(opt, btn);
      box.appendChild(btn);
    });
  }

  function preselectOption(opt, btn) {
    if (pendingSelectedOption && pendingSelectedOption.id !== opt.id) {
      pendingOptionChanges++;
    }
    pendingSelectedOption = opt;
    document.querySelectorAll("#ev-options .ev-opt-btn").forEach(b => b.classList.remove("selected"));
    if (btn) btn.classList.add("selected");
    const confirmBtn = document.getElementById("btn-ev-confirm");
    if (confirmBtn) confirmBtn.disabled = false;
    playSfx("click");
  }

  function selectOption(opt) {
    const ev = state.activeEvent, pr = getPressure();
    const sec = Math.max(1, Math.round((Date.now() - state.eventOpenedAt) / 1000));
    const changes = pendingOptionChanges;
    state.run.totalAnswerChanges = (state.run.totalAnswerChanges || 0) + changes;
    state.eventOpenedAt = Date.now();
    state.run.decisionLog.push({ eventId: ev.id, title: ev.title, kind: ev.kind, nodeId: state.activeNodeId, seconds: sec, changes });
    playSfx("confirm");

    if (opt.delta) {
      applyTeamDelta(opt.delta);
      renderCrew();
      Object.entries(opt.delta).forEach(([k, v]) => {
        if (v !== 0) popDelta(`${STAT_LABELS[k]} ${v > 0 ? "+" : ""}${v}`, v > 0);
      });
    }

    if (ev.kind === "BTSA") { state.run.btsaAnswers.push({ eventId: ev.id, phase: ev.phase, q: opt.btsa, pressure: pr, seconds: sec, changes }); logEntry(`BTSA #${ev.id}: ${opt.btsa} (${sec}s · ${changes} cambios)`); }
    else if (ev.kind === "DISC") { state.run.discAnswers.push({ eventId: ev.id, phase: ev.phase, t: opt.disc, pressure: pr, seconds: sec, changes }); logEntry(`DISC #${ev.id}: ${opt.disc} (${sec}s · ${changes} cambios)`); }
    else { state.run.barsAnswers.push({ eventId: ev.id, nodeId: state.activeNodeId, phase: ev.phase, comp: ev.comp, bars: opt.bars, pressure: pr, seconds: sec, changes }); logEntry(`BARS ${ev.comp} #${ev.id}/${state.activeNodeId}: ${opt.bars} (${sec}s · ${changes} cambios)`); }

    if (opt.next) { state.lastConsequence = opt.consequence || null; state.activeNodeId = opt.next; renderEventModal(); saveProgress(); return; }
    state.completedIds.add(ev.id);
    document.getElementById("modal-event").classList.add("hidden");
    state.activeEvent = null;
    updateTopHud();
    rebuildEventMarkers();
    saveProgress();
    if (ev.rewards && ev.rewards.length) openInventoryModal(ev.rewards);
    else if (state.completedIds.size === state.activeIds.size) { playSfx("victory"); openReportModal(); }
  }

  function openInventoryModal(rewards) {
    const pool = { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 };
    rewards.forEach(r => { const d = ITEM_CATALOG[r.itemId]; if (d) STATS.forEach(s => { pool[s] += d[s] * r.qty; }); });
    state.invSession = {
      rewards, initialPool: { ...pool }, remainingPool: { ...pool },
      baseline: Object.fromEntries(state.crew.map(m => [m.id, { ...m.stats }])),
      alloc: Object.fromEntries(state.crew.map(m => [m.id, { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 }]))
    };
    document.getElementById("inv-items-text").textContent = rewards.map(r => `${ITEM_CATALOG[r.itemId].name} ×${r.qty}`).join(" · ");
    renderInventoryModal();
    document.getElementById("modal-inventory").classList.remove("hidden");
  }

  function renderInventoryModal() {
    const inv = state.invSession;
    document.getElementById("inv-pools").innerHTML = STATS.map(s => `<div class="pool-box"><span>${STAT_NAMES[s]}</span><strong>+${inv.remainingPool[s]}</strong></div>`).join("");
    const box = document.getElementById("inv-crew");
    box.innerHTML = "";
    state.crew.forEach(m => {
      const row = document.createElement("div");
      row.className = "inv-row";
      row.innerHTML = `<div class="crew-name"><span class="suit-dot" style="background:${m.color}"></span><span>${m.name}</span></div>`;
      STATS.forEach(s => {
        const base = inv.baseline[m.id][s], add = inv.alloc[m.id][s];
        const cell = document.createElement("div");
        cell.className = "inv-cell";
        cell.innerHTML = `<div class="inv-bar"><div class="inv-fill-base" style="width:${base}%"></div><div class="inv-fill-preview" style="left:${base}%;width:${add}%"></div><span>${STAT_LABELS[s]} ${base + add}</span></div>
          <div class="inv-btns"><button class="btn-minus" data-m="${m.id}" data-s="${s}">−</button><small>+${add}</small><button class="btn-plus" data-m="${m.id}" data-s="${s}">+</button></div>`;
        row.appendChild(cell);
      });
      box.appendChild(row);
    });
    box.querySelectorAll(".btn-plus").forEach(b => b.onclick = () => invAdj(b.dataset.m, b.dataset.s, 5));
    box.querySelectorAll(".btn-minus").forEach(b => b.onclick = () => invAdj(b.dataset.m, b.dataset.s, -5));
    const fBox = document.getElementById("inv-friction");
    const totals = state.crew.map(m => ({ name: m.name, g: STATS.reduce((a, s) => a + inv.alloc[m.id][s], 0) }));
    const leftOut = totals.filter(t => t.g === 0).map(t => t.name);
    if (totals.some(t => t.g > 0) && leftOut.length) { fBox.textContent = `Sin recibir nada: ${leftOut.join(", ")}. Lo notaron.`; fBox.classList.remove("hidden"); }
    else fBox.classList.add("hidden");
  }

  function invAdj(id, s, step) {
    const inv = state.invSession;
    if (step > 0) {
      const a = Math.min(step, 100 - (inv.baseline[id][s] + inv.alloc[id][s]), inv.remainingPool[s]);
      if (a > 0) { inv.alloc[id][s] += a; inv.remainingPool[s] -= a; }
    } else {
      const a = Math.min(-step, inv.alloc[id][s]);
      if (a > 0) { inv.alloc[id][s] -= a; inv.remainingPool[s] += a; }
    }
    renderInventoryModal();
  }

  function autoDistributeInventory() {
    const inv = state.invSession;
    STATS.forEach(s => {
      while (inv.remainingPool[s] > 0) {
        let low = null, lv = 101;
        state.crew.forEach(m => { const v = inv.baseline[m.id][s] + inv.alloc[m.id][s]; if (v < 100 && v < lv) { lv = v; low = m; } });
        if (!low) break;
        const a = Math.min(5, 100 - lv, inv.remainingPool[s]);
        if (a <= 0) break;
        inv.alloc[low.id][s] += a; inv.remainingPool[s] -= a;
      }
    });
    renderInventoryModal();
  }

  function finalizeInventory() {
    const inv = state.invSession;
    const totals = state.crew.map(m => STATS.reduce((a, s) => a + inv.alloc[m.id][s], 0));
    if (totals.some(g => g > 0) && totals.some(g => g === 0)) state.run.socialFrictionCount++;
    state.crew.forEach(m => STATS.forEach(s => { m.stats[s] = Math.min(100, inv.baseline[m.id][s] + inv.alloc[m.id][s]); }));
    state.invSession = null;
    document.getElementById("modal-inventory").classList.add("hidden");
    playSfx("confirm");
    renderCrew(); updateTopHud();
    saveProgress();
    if (state.completedIds.size === state.activeIds.size) { playSfx("victory"); openReportModal(); }
  }

  function computeReport() {
    const tpl = state.tpl, mode = state.mode;
    const bW = { FI:0, FD:0, BI:0, BD:0 }, bU = { FI:0, FD:0, BI:0, BD:0 };
    state.run.btsaAnswers.forEach(a => { bW[a.q] += PHASE_WEIGHTS[a.phase]; bU[a.q]++; });
    const wSum = Object.values(bW).reduce((a,b)=>a+b,0) || 1, uSum = Object.values(bU).reduce((a,b)=>a+b,0) || 1;
    const bPct = Object.fromEntries(Object.keys(bW).map(k => [k, +(bW[k]/wSum*100).toFixed(2)]));
    const bUPct = Object.fromEntries(Object.keys(bU).map(k => [k, +(bU[k]/uSum*100).toFixed(2)]));
    const bOrder = Object.entries(bPct).sort((a,b)=>b[1]-a[1]);
    const bTie = bOrder.filter(x => x[1] === bOrder[0][1] && x[1] > 0).map(x => x[0]);
    const icr = state.run.btsaAnswers.length ? Math.round(Math.abs(bUPct.FI-bUPct.BD)+Math.abs(bUPct.FD-bUPct.BI)) : 0;
    const bA = state.run.btsaAnswers.filter(a=>a.phase<=2), bB = state.run.btsaAnswers.filter(a=>a.phase>=3);
    let thinkingDelta = 0;
    if (bA.length && bB.length) {
      const dist = l => { const c = { FI:0,FD:0,BI:0,BD:0 }; l.forEach(x=>c[x.q]++); return Object.fromEntries(Object.keys(c).map(k=>[k,c[k]/l.length*100])); };
      const pA = dist(bA), pB = dist(bB);
      thinkingDelta = +((Math.abs(pA.FI-pB.FI)+Math.abs(pA.FD-pB.FD)+Math.abs(pA.BI-pB.BI)+Math.abs(pA.BD-pB.BD))/2).toFixed(2);
    }
    const btsaAdj = (a,b) => (a==="FI"||a==="BD") ? (b==="FD"||b==="BI") : (b==="FI"||b==="BD");
    const btsaCompat = bTie.includes(tpl.expectedBtsa)||bOrder[0][0]===tpl.expectedBtsa ? "Direct" : bOrder[1][0]===tpl.expectedBtsa ? "Secondary" : btsaAdj(tpl.expectedBtsa,bOrder[0][0]) ? "Partial" : "Distant";

    const dC = { D:0,I:0,S:0,C:0 }; state.run.discAnswers.forEach(a=>dC[a.t]++);
    const dTot = state.run.discAnswers.length || 1;
    const dPct = Object.fromEntries(Object.keys(dC).map(k=>[k,+(dC[k]/dTot*100).toFixed(2)]));
    const dOrder = Object.entries(dPct).sort((a,b)=>b[1]-a[1]);
    const dTie = dOrder.filter(x => x[1]===dOrder[0][1] && x[1]>0).map(x=>x[0]);
    const avgC = l => l.length ? { x: l.reduce((a,x)=>a+DISC_COORDS[x.t].x,0)/l.length, y: l.reduce((a,x)=>a+DISC_COORDS[x.t].y,0)/l.length } : { x:0, y:0 };
    const gC = avgC(state.run.discAnswers), nC = avgC(state.run.discAnswers.filter(a=>a.phase<=2)), aC = avgC(state.run.discAnswers.filter(a=>a.phase>=3));
    const idDisc = state.run.discAnswers.length ? +Math.sqrt(state.run.discAnswers.reduce((s,a)=>{const p=DISC_COORDS[a.t];return s+(p.x-gC.x)**2+(p.y-gC.y)**2;},0)/state.run.discAnswers.length).toFixed(3) : 0;
    const dAdap = (state.run.discAnswers.some(a=>a.phase<=2)&&state.run.discAnswers.some(a=>a.phase>=3)) ? +Math.sqrt((aC.x-nC.x)**2+(aC.y-nC.y)**2).toFixed(3) : 0;
    const discAdj = (a,b) => (a==="D"||a==="S") ? (b==="I"||b==="C") : (b==="D"||b==="S");
    const discCompat = dTie.includes(tpl.expectedDisc)||dOrder[0][0]===tpl.expectedDisc ? "Direct" : dOrder[1][0]===tpl.expectedDisc ? "Secondary" : discAdj(tpl.expectedDisc,dOrder[0][0]) ? "Partial" : "Distant";

    const barsList = [];
    Object.entries(tpl.competences).forEach(([code, [en, rawReq]]) => {
      if (!en) return;
      const req = rawReq * 25, ans = state.run.barsAnswers.filter(a=>a.comp===code);
      let finalScore=0, pct=0, sd=0;
      if (ans.length) {
        const byEv = {}; ans.forEach(a=>(byEv[a.eventId]=byEv[a.eventId]||[]).push(a.bars));
        const evS = Object.values(byEv).map(arr=>arr.reduce((x,y)=>x+y,0)/arr.length);
        finalScore = evS.reduce((x,y)=>x+y,0)/evS.length; pct = (finalScore-1)*25;
        const mean = ans.reduce((x,a)=>x+a.bars,0)/ans.length;
        sd = Math.sqrt(ans.reduce((x,a)=>x+(a.bars-mean)**2,0)/ans.length);
      }
      const gap = pct - req;
      const level = mode==="ManualSept2026" ? (pct>=75?"Solid":pct>=50?"Functional":pct>=25?"Development":"Review") : (pct>=75?"Solid":pct>=60?"Functional":pct>=45?"Development":"Review");
      barsList.push({ code, req, finalScore:+finalScore.toFixed(2), pct:+pct.toFixed(0), gap:+gap.toFixed(0), sd:+sd.toFixed(2), level, varCat: sd<1?"Baja":sd<=1.6?"Moderada":"Alta", erratic: sd>1.6 });
    });
    const rel = barsList.filter(c=>c.req>0);
    const strengths = rel.filter(c=>mode==="ManualSept2026"?c.gap>-15:c.pct>=75);
    const gaps = rel.filter(c=>c.gap<=-15), erratics = rel.filter(c=>c.erratic);
    const reqSum = rel.reduce((s,c)=>s+c.req,0), deficit = gaps.reduce((s,c)=>s+(-c.gap),0);
    const coverage = reqSum ? Math.max(0, Math.min(1, 1 - deficit/reqSum)) : 0;
    const barsCompat = !rel.length ? "NotConclusive" : coverage>=0.85 ? "Favored" : coverage>=0.65 ? "Partial" : "Limited";
    const deepening = mode==="ManualSept2026" ? (erratics.some(c=>c.req>=100)||(erratics.length>=2&&erratics.length/rel.length>=0.4)) : erratics.length>0;
    const cS = c => c==="Direct"?1:c==="Secondary"?0.75:c==="Partial"?0.5:0;
    const bS = b => b==="Favored"?1:b==="Partial"?0.5:0;
    const finalIdx = +(cS(btsaCompat)*0.25 + cS(discCompat)*0.25 + bS(barsCompat)*0.5).toFixed(2);
    const adj = barsCompat==="NotConclusive"?"NotConclusive":barsCompat==="Limited"?"Limited":finalIdx>=0.75?"Favored":finalIdx>=0.45?"Partial":"Limited";
    const adjLbl = { Favored:"AJUSTE SÓLIDO", Partial:"AJUSTE MODERADO", Limited:"AJUSTE INSUFICIENTE", NotConclusive:"RESULTADO NO CONCLUYENTE" }[adj];
    return {
      mode, template: tpl.name, expectedBtsa: tpl.expectedBtsa, expectedDisc: tpl.expectedDisc,
      btsa: { pct: bPct, primary: bOrder[0][0], tie: bTie, icr, thinkingDelta, compat: btsaCompat },
      disc: { pct: dPct, primary: dOrder[0][0], tie: dTie, idDisc, dAdap, compat: discCompat },
      bars: { list: barsList, strengths, gaps, erratics, coverage, compat: barsCompat },
      finalIdx, adj, synthesis: deepening ? `${adjLbl} CON VALIDACIONES` : adjLbl, deepening,
      completedEvents: state.completedIds.size, totalActive: state.activeIds.size
    };
  }

  function openReportModal() {
    const r = computeReport();
    const avgSec = state.run.decisionLog.length
      ? (state.run.decisionLog.reduce((a, d) => a + d.seconds, 0) / state.run.decisionLog.length).toFixed(1)
      : "0.0";
    document.getElementById("rep-title").textContent = `Análisis Integrado (${r.mode})`;
    document.getElementById("report-body").innerHTML = `
      <div class="rep-synth">Síntesis de ajuste: ${r.synthesis} · Índice: ${r.finalIdx.toFixed(2)}</div>
      <div style="font-size:12px;color:var(--dust)">Participante: <strong>${esc(state.playerInfo.name)}</strong> ${state.playerInfo.role ? "· " + esc(state.playerInfo.role) : ""} · Latencia promedio: <strong>${avgSec} s</strong> · Cambios de respuesta: <strong>${state.run.totalAnswerChanges || 0}</strong> · Fricción reparto: <strong>${state.run.socialFrictionCount || 0}</strong></div>
      <div class="rep-grid">
        <div class="rep-kpi"><small>BTSA (${state.run.btsaAnswers.length} resp.)</small><strong>${BTSA_NAMES[r.btsa.primary]}</strong><div>Compat: ${r.btsa.compat} · ICR: ${r.btsa.icr} · Δ: ${r.btsa.thinkingDelta}</div></div>
        <div class="rep-kpi"><small>DISC (${state.run.discAnswers.length} resp.)</small><strong>${DISC_NAMES[r.disc.primary]}</strong><div>Compat: ${r.disc.compat} · ID: ${r.disc.idDisc} · Δ: ${r.disc.dAdap}</div></div>
        <div class="rep-kpi"><small>Competencias BARS</small><strong>${r.bars.compat}</strong><div>Cobertura: ${(r.bars.coverage*100).toFixed(1)}% · Fort: ${r.bars.strengths.length} · Brechas: ${r.bars.gaps.length}</div></div>
      </div>
      <div class="rep-section"><h3>Competencias BARS</h3>
        <table class="rep-table"><thead><tr><th>Competencia</th><th>Req.</th><th>Score</th><th>Obs.</th><th>Gap</th><th>Nivel</th><th>DE (Var.)</th></tr></thead>
        <tbody>${r.bars.list.map(c=>`<tr><td>${COMP_NAMES[c.code]} (${c.code})</td><td>${c.req}%</td><td>${c.finalScore.toFixed(2)}</td><td>${c.pct}%</td><td>${c.gap>0?'+':''}${c.gap}</td><td>${c.level}</td><td>${c.sd.toFixed(2)} (${c.varCat})</td></tr>`).join("")}</tbody></table>
      </div>`;
    const bytes = new TextEncoder().encode(JSON.stringify({ report: r, rawAnswers: state.run }));
    let bin = ""; for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    document.getElementById("tm26-code").value = "TM26-" + btoa(bin);
    document.getElementById("modal-report").classList.remove("hidden");
  }

  function logEntry(t) {
    state.logs.unshift(t); if (state.logs.length > 40) state.logs.pop();
    document.getElementById("data-log").innerHTML = state.logs.map(l => `<div>${esc(l)}</div>`).join("");
  }
  function showToast(msg) {
    const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(showToast._t); showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function closeModals() {
    ["modal-event", "modal-inventory", "modal-report"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add("hidden");
    });
  }
  function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  window.addEventListener("DOMContentLoaded", () => {
    initThree();
    initGame();
    document.getElementById("btn-speed").onclick = () => { state.speed = state.speed === 1 ? 2 : state.speed === 2 ? 3 : 1; updateTopHud(); };
    document.getElementById("btn-find-path").onclick = () => {
      if (state.moving || state.activeEvent || state.invSession) return;
      const p = findNearestActiveEvent();
      if (!p) { showToast("No quedan eventos activos."); return; }
      if (state.previewPath) {
        const a = state.previewPath[state.previewPath.length - 1], b = p[p.length - 1];
        if (a.col === b.col && a.row === b.row) { moveAlongPath(state.previewPath); return; }
      }
      state.previewPath = p;
      const dest = p[p.length - 1], ev = state.eventsById[state.eventAt[`${dest.col},${dest.row}`]];
      showToast(`Siguiente: #${ev.id} ${ev.title} (${p.length - 1} pasos). Otro clic para subir.`);
      renderPathPreview();
    };
    document.getElementById("btn-reset-cam").onclick = () => {
      camAngle = 0.72;
      camPitch = 0.72;
      camDist = (window.innerWidth / window.innerHeight) < 0.85 ? 44 : 30;
      updateCamera();
    };
    document.getElementById("btn-analytics").onclick = openReportModal;
    document.getElementById("btn-report").onclick = openReportModal;
    document.getElementById("btn-close-report").onclick = () => document.getElementById("modal-report").classList.add("hidden");
    document.getElementById("btn-close-report-2").onclick = () => document.getElementById("modal-report").classList.add("hidden");
    document.getElementById("btn-copy-code").onclick = () => {
      const el = document.getElementById("tm26-code");
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(el.value).then(() => showToast("Código TM26 copiado."), () => { el.select(); showToast("Copia manualmente con Ctrl+C."); });
      else { el.select(); showToast("Copia manualmente con Ctrl+C."); }
    };
    document.getElementById("btn-download-json").onclick = () => {
      const r = computeReport();
      const blob = new Blob([JSON.stringify({ report: r, rawAnswers: state.run }, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "trekky3d_report.json"; a.click(); URL.revokeObjectURL(a.href);
    };
    document.getElementById("btn-inv-auto").onclick = autoDistributeInventory;
    document.getElementById("btn-inv-reset").onclick = () => {
      state.invSession.remainingPool = { ...state.invSession.initialPool };
      state.crew.forEach(m => { state.invSession.alloc[m.id] = { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 }; });
      renderInventoryModal();
    };
    document.getElementById("btn-inv-finish").onclick = finalizeInventory;
    document.getElementById("btn-reset").onclick = () => { clearSavedProgress(); initGame(); showToast("Nueva partida iniciada."); };
    document.getElementById("btn-sound").onclick = () => {
      soundEnabled = !soundEnabled;
      document.getElementById("btn-sound").textContent = soundEnabled ? "Sonido: sí" : "Sonido: no";
      if (soundEnabled) playSfx("click");
    };
    document.getElementById("btn-print-report").onclick = () => window.print();
    document.getElementById("btn-ev-confirm").onclick = () => {
      if (state.activeEvent && pendingSelectedOption) selectOption(pendingSelectedOption);
    };
    document.getElementById("select-mode").onchange = () => { state.mode = document.getElementById("select-mode").value; saveProgress(); showToast("Modo: " + state.mode); };

    // Onboarding wiring
    const saved = loadSavedProgress();
    if (saved && saved.completedIds && saved.completedIds.length > 0) {
      const box = document.getElementById("ob-resume-box");
      const rBtn = document.getElementById("btn-ob-resume");
      if (box && rBtn) {
        box.textContent = `Se encontró una partida guardada (${saved.completedIds.length}/36 eventos completados · ${saved.playerInfo ? saved.playerInfo.name : "Participante"}).`;
        box.classList.remove("hidden");
        rBtn.classList.remove("hidden");
        rBtn.onclick = () => {
          state.mode = saved.mode || state.mode;
          state.playerInfo = saved.playerInfo || state.playerInfo;
          state.pos = saved.pos || state.pos;
          state.speed = saved.speed || 1;
          state.completedIds = new Set(saved.completedIds || []);
          state.run = saved.run || state.run;
          if (saved.crew) {
            saved.crew.forEach(sc => {
              const m = state.crew.find(x => x.id === sc.id);
              if (m && sc.stats) m.stats = sc.stats;
            });
          }
          document.getElementById("modal-onboarding").classList.add("hidden");
          placeCrewAt(state.pos.col, state.pos.row);
          renderCrew(); updateTopHud(); rebuildEventMarkers();
          showToast("Partida guardada restaurada.");
        };
      }
    }

    document.querySelectorAll("#suit-swatches .swatch").forEach(sw => {
      sw.onclick = () => {
        document.querySelectorAll("#suit-swatches .swatch").forEach(x => x.classList.remove("active"));
        sw.classList.add("active");
        chosenSuitColor = sw.dataset.color;
        playSfx("click");
      };
    });
    document.getElementById("btn-ob-decline").onclick = () => showToast("Puedes aceptar cuando desees comenzar la evaluación.");
    document.getElementById("btn-ob-accept").onclick = () => {
      document.getElementById("ob-step-consent").classList.add("hidden");
      document.getElementById("ob-step-register").classList.remove("hidden");
      playSfx("click");
    };
    document.getElementById("btn-ob-to-crew").onclick = () => {
      state.playerInfo = {
        name: (document.getElementById("ob-name").value || "").trim() || "Participante",
        email: (document.getElementById("ob-email").value || "").trim(),
        role: (document.getElementById("ob-role").value || "").trim(),
        suitColor: chosenSuitColor
      };
      document.getElementById("ob-step-register").classList.add("hidden");
      document.getElementById("ob-step-crew").classList.remove("hidden");
      playSfx("click");
    };
    document.getElementById("btn-ob-start").onclick = () => {
      clearSavedProgress();
      document.getElementById("modal-onboarding").classList.add("hidden");
      playSfx("confirm");
      saveProgress();
      showToast(`¡Bienvenido, ${state.playerInfo.name}! Toca el evento #1 para empezar.`);
    };

    window.addEventListener("keydown", e => {
      if (!state || !state.activeEvent) return;
      if (e.key === "Enter" && pendingSelectedOption) {
        selectOption(pendingSelectedOption);
        return;
      }
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 4) {
        const node = state.activeEvent.nodes[state.activeNodeId];
        if (node && node.options[n - 1]) {
          const btns = document.querySelectorAll("#ev-options .ev-opt-btn");
          preselectOption(node.options[n - 1], btns[n - 1]);
        }
      }
    });
  });
})();

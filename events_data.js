/* Catálogo completo y detallado de los 36 eventos de Trekky Mountain.
   Redacción fiel al tono del video TreekyMountain_PRUEBA.mp4 y a los
   manuales de Ingeniería de Eventos (DISC, BTSA y Competencias BARS). */

window.TREKKY_EVENTS = [
  // =========================================================================
  // 7 EVENTOS DISC (Fases: I=3, II=1, III=2, IV=1)
  // Fórmula: [Verbo de Acción] + [Justificación del Perfil] + [Costo Aceptado]
  // =========================================================================
  {
    id: 1, title: "Un alien amistoso", kind: "DISC", phase: 1, structural: false,
    focusLabel: "Primer contacto",
    narrative:
      "Al descender de la cápsula y adentrarse en el sendero bioluminiscente, una criatura bípeda de ojos brillantes se aproxima lentamente extendiendo una palma abierta.\n\nDeby se tensa lista para avanzar, Walter sonríe intentando hacer señas, Lisa pide mantener distancia calmada y Morty revisa el escáner atmosférico esperando una lectura estable.",
    nodes: {
      n1: {
        prompt: "¿Cómo decides gestionar este primer contacto con el entorno desconocido?",
        options: [
          { id: "D", text: "Tomamos la iniciativa y avanzamos para marcar el rumbo y ganar tiempo, aunque asumamos un riesgo si su gesto no es amistoso.", disc: "D" },
          { id: "I", text: "Nos acercamos con entusiasmo y gestos abiertos para generar confianza y crear una alianza, aunque bajemos un poco la guardia.", disc: "I" },
          { id: "S", text: "Mantenemos un ritmo pausado y una postura serena para evitar sobresaltarlo y cuidar al equipo, aunque el avance se retrase.", disc: "S" },
          { id: "C", text: "Verificamos primero las lecturas del escáner y sus movimientos para reducir errores de interpretación, aunque la oportunidad pase rápido.", disc: "C" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 4, title: "Otra cultura", kind: "DISC", phase: 1, structural: false,
    focusLabel: "Normas y avance",
    narrative:
      "La expedición se topa con un enorme altar ritual alienígena que obstruye el único paso seguro de la ruta.\n\nLos pilares emiten un zumbido rítmico y hay ofrendas geométricas ordenadas en el suelo. Ningún miembro del equipo sabe si moverlas despertará un mecanismo defensivo o faltará el respeto a la cultura local.",
    nodes: {
      n1: {
        prompt: "¿Qué decisión tomas respecto al altar para poder continuar la marcha?",
        options: [
          { id: "D", text: "Reorganizamos el paso para despejar el camino y mantener el avance de la expedición, aunque modifiquemos elementos que podrían tener importancia cultural.", disc: "D" },
          { id: "I", text: "Proponemos realizar un gesto simbólico de respeto antes de continuar, aunque destinemos parte de nuestros recursos y tiempo a la interacción.", disc: "I" },
          { id: "S", text: "Buscamos una forma de avanzar sin alterar la estructura ni generar conflicto con el entorno, aunque el recorrido resulte más lento.", disc: "S" },
          { id: "C", text: "Examinamos cuidadosamente la disposición y función del altar antes de intervenir, aunque retrasemos la decisión final mientras reunimos información.", disc: "C" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 9, title: "Un mensajero de la tribu", kind: "DISC", phase: 1, structural: false,
    focusLabel: "Intercambio de información",
    narrative:
      "Un explorador nómada se cruza con el equipo cerca de una hoguera, ofreciendo información vital sobre los senderos de la montaña envuelta en un dialecto críptico y ademanes muy expresivos.\n\nLa luz del horizonte comienza a cambiar y el equipo necesita decidir cómo aprovechar este encuentro antes de que el mensajero retome su ruta.",
    nodes: {
      n1: {
        prompt: "¿De qué manera te comunicas con el mensajero para obtener los datos de la ruta?",
        options: [
          { id: "D", text: "Dirigimos la conversación hacia información concreta sobre la ruta para obtener respuestas útiles rápidamente, aunque la interacción resulte menos cercana.", disc: "D" },
          { id: "I", text: "Compartimos historias y mostramos interés por su experiencia para generar confianza y facilitar el intercambio, aunque la conversación se extienda más de lo previsto.", disc: "I" },
          { id: "S", text: "Escuchamos atentamente todo su relato para comprender su mensaje completo y mantener una interacción respetuosa, aunque demoremos más en llegar al dato clave.", disc: "S" },
          { id: "C", text: "Verificamos el significado de los símbolos y gestos antes de interpretar la información, aunque el proceso requiera más tiempo de confirmación.", disc: "C" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 16, title: "Una criatura extraña", kind: "DISC", phase: 2, structural: false,
    focusLabel: "Incertidumbre en ascenso",
    narrative:
      "Durante el ascenso por un paso estrecho, una criatura translúcida bloquea un puente natural mientras sus antenas pulsan con intensidad creciente.\n\nNo parece hostil, pero cada paso que da el equipo hace que sus pulsaciones se aceleren y reverberen en la roca.",
    nodes: {
      n1: {
        prompt: "¿Cuál es tu enfoque para superar el encuentro?",
        options: [
          { id: "D", text: "Definimos un avance firme por el borde para imponernos al obstáculo y no frenar el ascenso, aunque la criatura reaccione de forma brusca.", disc: "D" },
          { id: "I", text: "Emitimos señales rítmicas y amigables para captar su curiosidad y abrir el paso, aunque nos expongamos a malinterpretar su reacción.", disc: "I" },
          { id: "S", text: "Esperamos con paciencia sin hacer movimientos bruscos para que la situación se estabilice sola, aunque perdamos tiempo valioso de marcha.", disc: "S" },
          { id: "C", text: "Medimos la frecuencia de sus pulsaciones y el eco en la roca para deducir qué la altera, aunque el análisis retenga al equipo en el borde.", disc: "C" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 20, title: "Conociendo a la tribu", kind: "DISC", phase: 3, structural: false,
    focusLabel: "Negociación bajo fatiga",
    narrative:
      "En la ladera alta, el equipo llega a un asentamiento local iluminado por cristales. Los líderes de la tribu observan en silencio mientras la presión del oxígeno y el frío comienzan a hacerse notar.\n\nNecesitan acceso a un refugio cercano, pero los códigos de bienvenida del lugar aún no están claros.",
    nodes: {
      n1: {
        prompt: "¿Cómo orientas la interacción con los líderes de la tribu?",
        options: [
          { id: "D", text: "Planteamos directamente nuestra necesidad de refugio y las condiciones del intercambio para asegurar una respuesta rápida, aunque suene exigente.", disc: "D" },
          { id: "I", text: "Iniciamos una conversación cálida buscando puntos en común y motivándolos a colaborar, aunque la negociación pierda precisión operativa.", disc: "I" },
          { id: "S", text: "Nos adaptamos a sus pausas y observamos cómo se organizan para integrarnos con respeto y estabilidad, aunque el acceso tarde más.", disc: "S" },
          { id: "C", text: "Solicitamos que nos aclaren sus normas y límites paso a paso para cumplirlas sin cometer faltas, aunque el trato resulte más distante.", disc: "C" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 21, title: "Celebrando", kind: "DISC", phase: 3, structural: false,
    focusLabel: "Dinámica grupal",
    narrative:
      "La tribu invita al equipo a una breve ceremonia alrededor del fuego de cristal para celebrar la alianza. El cansancio de la cumbre se mezcla con la euforia del momento.\n\nEl equipo debe decidir cuánto tiempo y energía dedicar a este espacio social antes del tramo final.",
    nodes: {
      n1: {
        prompt: "¿Cómo decides manejar la invitación de la tribu?",
        options: [
          { id: "D", text: "Agradecemos con brevedad y retomamos el mando del horario para asegurar la llegada a tiempo, aunque se pierda el impulso social.", disc: "D" },
          { id: "I", text: "Participamos activamente para fortalecer los lazos y animar al equipo antes del cierre, aunque nos cueste más retomar el foco técnico.", disc: "I" },
          { id: "S", text: "Acompañamos con calma la ceremonia para que todos recuperen estabilidad emocional y unidad, aunque el ritmo general baje.", disc: "S" },
          { id: "C", text: "Definimos un límite exacto de permanencia y revisamos el equipo durante la pausa para evitar imprevistos, aunque parezcamos reservados.", disc: "C" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 30, title: "Una puerta frente a la gema", kind: "DISC", phase: 4, structural: true,
    focusLabel: "Cierre · Umbral final",
    narrative:
      "Tras superar la montaña, el equipo alcanza un portal monumental sellado con glifos antiguos que protege la cámara de La Gema.\n\nEl aire es denso, las reservas están ajustadas y la única forma de cruzar exige comprometer la estrategia final del grupo en este mismo instante.",
    nodes: {
      n1: {
        prompt: "¿Qué postura lideras frente al sello final?",
        options: [
          { id: "D", text: "Activamos la secuencia de apertura más directa para cruzar ahora que tenemos la ventaja, aunque asumamos margen de error.", disc: "D" },
          { id: "I", text: "Reunimos al equipo para alinear el ánimo y activar juntos el umbral con convicción, aunque tome unos minutos adicionales coordinarnos.", disc: "I" },
          { id: "S", text: "Verificamos primero que cada integrante esté firme y protegido antes de cruzar, aunque implique retrasar el ingreso final.", disc: "S" },
          { id: "C", text: "Contrastamos cada glifo con lo observado durante el viaje para minimizar cualquier fallo técnico, aunque aumente la tensión de esperar.", disc: "C" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },

  // =========================================================================
  // 5 EVENTOS BTSA (Fases: I=1, II=1, III=1, IV=2)
  // Fórmula: [Verbo de Procesamiento] + [Foco de Atención] + [Indicador de Confort]
  // =========================================================================
  {
    id: 5, title: "Sylphara la justa", kind: "BTSA", phase: 1, structural: false,
    focusLabel: "Preferencia natural · Dilema",
    narrative:
      "El equipo encuentra un antiguo monumento dedicado a Sylphara la Justa. En su pedestal se presenta un complejo dilema moral sobre cómo repartir recursos escasos entre dos comunidades que invitan a reflexionar antes de continuar el ascenso.\n\nEl entorno es tranquilo y el equipo aún conserva buena energía para pensar con claridad.",
    nodes: {
      n1: {
        prompt: "En este momento sin apuro, ¿qué guía naturalmente tu reflexión?",
        options: [
          { id: "FI", text: "Analizo las reglas y consecuencias lógicas que mejor explican el dilema; me siento cómodo decidiendo con criterios objetivos.", btsa: "FI" },
          { id: "FD", text: "Imagino formas distintas de reinterpretar el dilema y abrir posibilidades nuevas; disfruto explorar escenarios amplios.", btsa: "FD" },
          { id: "BI", text: "Organizo la información disponible paso a paso para evaluar el caso con orden; me da tranquilidad basarme en hechos concretos.", btsa: "BI" },
          { id: "BD", text: "Siento cómo cada alternativa podría afectar a las personas involucradas; me resulta natural priorizar la armonía humana.", btsa: "BD" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_purple", qty: 1 }]
  },
  {
    id: 12, title: "Antes del descanso", kind: "BTSA", phase: 2, structural: false,
    focusLabel: "Procesamiento tras jornada",
    narrative:
      "Tras una jornada de ascenso donde la fatiga comienza a sentirse, el equipo prepara el campamento para pasar la noche.\n\nLas mochilas están abiertas, el fuego crepita y cada integrante procesa a su manera lo vivido durante el día.",
    nodes: {
      n1: {
        prompt: "Al cerrar la jornada, ¿en qué enfocas primero tu atención para sentir que todo está bajo control?",
        options: [
          { id: "FI", text: "Analizo lo aprendido durante la jornada para identificar patrones y criterios útiles para mañana; me despeja entender la lógica del día.", btsa: "FI" },
          { id: "FD", text: "Imagino posibilidades y oportunidades para la siguiente etapa de la expedición; me motiva visualizar lo que viene.", btsa: "FD" },
          { id: "BI", text: "Organizo y reviso los recursos y preparativos del día siguiente detalle a detalle; me deja tranquilo seguir la lista.", btsa: "BI" },
          { id: "BD", text: "Conecto con el estado anímico del equipo para saber qué necesitan antes de dormir; me reconforta sentir al grupo unido.", btsa: "BD" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_purple", qty: 1 }]
  },
  {
    id: 22, title: "Una criatura desconocida", kind: "BTSA", phase: 3, structural: false,
    focusLabel: "Procesamiento bajo ambigüedad",
    narrative:
      "En plena cumbre, una silueta desconocida se mantiene inmóvil entre la neblina de esporas. No hay registros previos en el archivo de la misión ni señales claras de intención.\n\nCon el cansancio acumulado, el equipo se vuelve hacia ti buscando una forma clara de encarar lo inesperado.",
    nodes: {
      n1: {
        prompt: "¿Qué manera de procesar esta situación te resulta más natural ahora mismo?",
        options: [
          { id: "FI", text: "Diagnosticar qué rasgos y riesgos reales presenta comparándola con categorías lógicas; eso me mantiene lúcido.", btsa: "FI" },
          { id: "FD", text: "Visualizar qué podría representar dentro del ecosistema completo e imaginar formas inéditas de interactuar.", btsa: "FD" },
          { id: "BI", text: "Seguir el protocolo de observación a distancia y registrar cada dato observable antes de movernos.", btsa: "BI" },
          { id: "BD", text: "Atender cómo se siente cada tripulante frente a la incertidumbre para sostener la calma emocional del grupo.", btsa: "BD" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_purple", qty: 1 }]
  },
  {
    id: 27, title: "Otra forma de comunicarse", kind: "BTSA", phase: 4, structural: false,
    focusLabel: "Cierre · Alta exigencia",
    narrative:
      "Cerca del tramo final, el traductor automático sufre interferencia por los cristales magnéticos. Una figura nativa intenta transmitir la advertencia sobre el terreno que se aproxima.\n\nLa tensión es alta y el desgaste acumulado obliga a apoyarte en tu modo de procesamiento más espontáneo.",
    nodes: {
      n1: {
        prompt: "Con el equipo fatigado, ¿qué enfoque te ayuda a recuperar claridad y resolver?",
        options: [
          { id: "FI", text: "Descomponer sus señales en variables lógicas para aislar el mensaje central sin distracciones.", btsa: "FI" },
          { id: "FD", text: "Conectar metáforas, tono y contexto global para intuir el sentido general de su advertencia.", btsa: "FD" },
          { id: "BI", text: "Repetir un esquema simple de gestos comprobados paso a paso hasta confirmar que todos entienden lo mismo.", btsa: "BI" },
          { id: "BD", text: "Alinearse emocionalmente con su postura y transmitir serenidad para que el entendimiento fluya desde la confianza.", btsa: "BD" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_purple", qty: 1 }]
  },
  {
    id: 29, title: "Un disgusto", kind: "BTSA", phase: 4, structural: false,
    focusLabel: "Cierre · Conflicto interno",
    narrative:
      "Tras un error de navegación que consumió tiempo y reservas, estalla un desacuerdo fuerte entre dos integrantes del equipo. El cansancio hace que ambos eleven el tono justo antes de la recta final.\n\nNecesitas destrabar la situación sin perder el rumbo de la misión.",
    nodes: {
      n1: {
        prompt: "¿Qué te sale más natural hacer para restablecer el equilibrio?",
        options: [
          { id: "FI", text: "Ordenar los hechos de manera objetiva para determinar qué falló técnicamente y fijar el criterio de corrección.", btsa: "FI" },
          { id: "FD", text: "Proponer una mirada fresca que saque al grupo del bucle y muestre una alternativa nueva para salir adelante.", btsa: "FD" },
          { id: "BI", text: "Retomar de inmediato la rutina de tareas concretas y verificables para devolver estabilidad al campamento.", btsa: "BI" },
          { id: "BD", text: "Escuchar lo que cada uno está sintiendo y facilitar una reconciliación genuina para restaurar la armonía.", btsa: "BD" }
        ]
      }
    },
    rewards: [{ itemId: "syringe_purple", qty: 1 }]
  },

  // =========================================================================
  // 24 EVENTOS BARS (8 competencias × 3 eventos, ≥2 nodos obligatorios c/u)
  // Nodo 1: Anomalía + Ruido (distractor) + Pregunta de acción
  // Nodo 2: Consecuencia / Nuevo dato + Sostenimiento / Ajuste
  // =========================================================================

  // --- CTD: Capacidad de toma de decisiones ---
  {
    id: 2, title: "Una gran tristeza", kind: "BARS", comp: "CTD", phase: 1, structural: false,
    focusLabel: "Toma de decisiones · Incertidumbre",
    narrative:
      "Al avanzar por el bosque, encuentras a tres alienígenas llorando junto a un objeto cubierto por una tela. No entiendes su idioma y desconoces qué ocurrió.\n\n[Distractor] Walter sugiere una explicación rápida sobre una pérdida personal y propone actuar de inmediato para no quedarnos paralizados.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo decides qué hacer frente a esta situación?",
        options: [
          { id: "n1_1", text: "Elegir la primera explicación que parezca más probable y actuar de inmediato para despejar el paso.", bars: 1, next: "n2", consequence: "La respuesta inmediata genera confusión: los seres se apartan desconfiados y el equipo pierde energía intentando calmar el entorno.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Reunir la información disponible en la escena antes de decidir cómo actuar.", bars: 3, next: "n2", consequence: "Al observar con calma, notas que la tela cubre un cristal agrietado que reacciona al calor corporal del grupo.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Definir un curso de acción considerando la información disponible y mantenerse atento a nuevos antecedentes que justifiquen cambiar de decisión.", bars: 5, next: "n2", consequence: "El enfoque prudente mantiene la calma. Descubres que el objeto es un beacon de energía en fase crítica que cambia de color al acercarse.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al aparecer este nuevo antecedente sobre el cristal, ¿cómo ajustas tu decisión final?",
        options: [
          { id: "n2_1", text: "Mantener el plan inicial sin incorporar el nuevo dato para no contradecirte frente al equipo.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Retroceder un paso y redefinir la acción de forma simple evitando tocar el objeto.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Actualizar la decisión explicando el cambio al equipo, estabilizar el cristal con distancia segura y documentar el patrón para el resto del ascenso.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 19, title: "Una situación desfavorable", kind: "BARS", comp: "CTD", phase: 3, structural: false,
    focusLabel: "Toma de decisiones · Riesgo",
    narrative:
      "El viento lateral aumenta y bloquea la visibilidad de dos senderos posibles en la cumbre: uno parece corto pero cruza hielo inestable; el otro es largo y exige más raciones.\n\n[Distractor] Deby advierte que seguir esperando solo empeorará el frío y presiona por tomar el atajo.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo seleccionas la ruta bajo condiciones desfavorables?",
        options: [
          { id: "n1_1", text: "Tomar el atajo corto confiando en que el equipo lo cruzará antes de que ceda el hielo.", bars: 1, next: "n2", consequence: "Una placa se quiebra a mitad de camino y exige una maniobra de rescate que consume energía.", delta: { cordura: -2, hambreSed: 0, temperatura: -1, energia: -3 } },
          { id: "n1_3", text: "Comparar la distancia y el gasto de recursos de ambas rutas antes de decidir una.", bars: 3, next: "n2", consequence: "Identificas que la ruta larga tiene zonas de resguardo contra el viento, pero el tiempo límite se ajusta.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Evaluar probabilidad de fallo, costo metabólico y punto de retorno reversible antes de comprometer la ruta.", bars: 5, next: "n2", consequence: "El análisis permite avanzar por la ruta larga aprovechando los resguardos y manteniendo una salida de contingencia.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — A mitad del trayecto la visibilidad cae aún más. ¿Qué decides?",
        options: [
          { id: "n2_1", text: "Acelerar el paso a ciegas para salir rápido de la zona.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Hacer una pausa breve, reorientar con brújula y retomar el avance seguro.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Establecer un criterio explícito de avance o repliegue, agrupar al equipo y confirmar señales en cada tramo.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 1, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 23, title: "Un objeto valioso", kind: "BARS", comp: "CTD", phase: 3, structural: false,
    focusLabel: "Toma de decisiones · Costo-beneficio",
    narrative:
      "Mientras avanzan por una zona rocosa, descubren un objeto de gran valor atrapado en una grieta profunda. Es posible recuperarlo utilizando una cuerda, pero hacerlo retrasará la expedición y existe riesgo de que quien descienda quede expuesto a una caída.\n\n[Distractor] Nadie quiere dejar atrás una ventaja tan llamativa y todos miran el equipo de rappel esperando luz verde.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo decides si recuperar el objeto?",
        options: [
          { id: "n1_1", text: "Decidir rápidamente recuperar el objeto porque parece una oportunidad que no conviene perder.", bars: 1, next: "n2", consequence: "La roca del borde cede parcialmente durante el descenso y aumenta la tensión sobre el arnés.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Evaluar los riesgos y beneficios antes de decidir si vale la pena intentar recuperarlo.", bars: 3, next: "n2", consequence: "El equipo detecta que el anclaje principal solo soporta un peso limitado y el objeto tiene menor prioridad que llegar a la cumbre.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Definir una prioridad considerando tanto las necesidades inmediatas como las consecuencias para el resto de la expedición.", bars: 5, next: "n2", consequence: "Al evaluar impacto en tiempo, seguridad y reservas, surge una alternativa controlada de extracción sin arriesgar a nadie.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al probar el terreno, una ráfaga mueve la cuerda sobre la grieta. ¿Qué decides hacer?",
        options: [
          { id: "n2_1", text: "Insistir en bajar de inmediato antes de que el objeto se hunda más.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Detener la maniobra, asegurar la cuerda y optar por la decisión más conservadora.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Fijar un umbral de seguridad claro: si las condiciones no se estabilizan en un intento controlado, renunciar al objeto y proteger la misión principal.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },

  // --- APR: Análisis de problemas ---
  {
    id: 6, title: "Decisiones importantes", kind: "BARS", comp: "APR", phase: 1, structural: false,
    focusLabel: "Análisis · Diagnóstico raíz",
    narrative:
      "El sensor de oxígeno del campamento base marca un descenso leve pero constante, aunque la ventilación está al máximo y no hay grietas visibles en la carpa.\n\n[Distractor] Walter comenta que probablemente sea solo un error de calibración por la altura y que no vale la pena preocuparse.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo abordas esta discrepancia?",
        options: [
          { id: "n1_1", text: "Aumentar la potencia del flujo de aire para silenciar la alerta y pedir que vigilen si el número sube.", bars: 1, next: "n2", consequence: "La lectura mejora unos minutos, pero vuelve a caer y el consumo de batería se dispara.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Detenerse a inspeccionar físicamente el tanque, el filtro y las conexiones del sensor antes de continuar.", bars: 3, next: "n2", consequence: "No hay fugas mecánicas, pero el filtro retiene esporas oscuras provenientes del exterior.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Contrastar el registro del sensor con la vegetación densa exterior que consume más O₂ de noche y verificar el filtro.", bars: 5, next: "n2", consequence: "Confirmas la doble causa: la flora local absorbe oxígeno al anochecer y satura los filtros.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Con el hallazgo sobre la mesa, ¿qué solución aplicas?",
        options: [
          { id: "n2_1", text: "Cambiar solo el valor de alarma del panel para descansar sin interrupciones.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Limpiar el filtro obstruido y volver a comprobar la lectura del tanque.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Reubicar la toma de aire hacia terreno más abierto y programar revisiones periódicas del filtro durante el ascenso.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 13, title: "La cueva de los tesoros", kind: "BARS", comp: "APR", phase: 2, structural: false,
    focusLabel: "Análisis · Patrones",
    narrative:
      "Dentro de una caverna repleta de cristales luminosos, la temperatura interior oscila bruscamente cada vez que el equipo se acerca a los arcos del fondo.\n\n[Distractor] Morty sospecha que el frío viene simplemente de la entrada, pero los registros no coinciden con la corriente de aire.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Qué haces para comprender el comportamiento de la cueva?",
        options: [
          { id: "n1_1", text: "Cruzar rápido hacia el fondo para salir cuanto antes de la zona fría.", bars: 1, next: "n2", consequence: "La temperatura cae de golpe y los trajes trabajan al límite.", delta: { cordura: -2, hambreSed: 0, temperatura: -2, energia: -2 } },
          { id: "n1_3", text: "Separar hechos de supuestos midiendo la temperatura en distintos puntos de la caverna.", bars: 3, next: "n2", consequence: "Notas que el descenso coincide con los cristales más grandes y no con el viento de entrada.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Relacionar el ciclo de temperatura con la resonancia lumínica de los cristales y mapear las zonas estables.", bars: 5, next: "n2", consequence: "Descubres el patrón exacto: los cristales absorben calor justo cuando su pulso se intensifica.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Ya identificaste la anomalía. ¿Cómo organizas el paso?",
        options: [
          { id: "n2_1", text: "Avanzar todos juntos sin esperar el cambio del entorno.", bars: 1, next: null, delta: { cordura: -1, hambreSed: 0, temperatura: -2, energia: -1 } },
          { id: "n2_3", text: "Moverse por los bordes donde el frío es menor usando el termómetro.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Cruzar sincronizando cada avance con la fase estable de los cristales y dejar marcada la ruta segura.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 1, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 31, title: "La gema", kind: "BARS", comp: "APR", phase: 4, structural: true,
    focusLabel: "Cierre · Análisis sistémico",
    narrative:
      "Frente al equipo flota La Gema, rodeada por tres conductos de energía con lecturas desincronizadas. Si se extrae mal, el campo colapsará y afectará el regreso.\n\n[Distractor] La presión del cierre empuja a desconectar el conducto más brillante para ahorrar tiempo.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo diagnosticas el sistema que sostiene a La Gema?",
        options: [
          { id: "n1_1", text: "Desconectar el conducto principal y observar si la energía se estabiliza sola.", bars: 1, next: "n2", consequence: "La sobrecarga se redistribuye abruptamente y obliga a estabilizar los trajes.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Comparar la carga de los tres conductos para identificar cuál está generando la desincronización.", bars: 3, next: "n2", consequence: "Compruebas que los tres conductos funcionan en cadena y deben equilibrarse en secuencia.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Modelar la interdependencia entre los conductos y la resonancia de la cámara antes de intervenir.", bars: 5, next: "n2", consequence: "Identificas el origen exacto de la oscilación y el orden seguro de liberación.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al liberar el primer flujo, la cámara vibra. ¿Cómo ejecutas el cierre?",
        options: [
          { id: "n2_1", text: "Forzar la extracción inmediata aprovechando el primer pulso.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Ajustar gradualmente el flujo hasta equilibrar la lectura y extraer La Gema.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Compensar los tres conductos en paralelo verificando cada umbral para extraer La Gema sin daño al entorno.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },

  // --- PYO: Planificación y organización ---
  {
    id: 3, title: "Ruinas abandonadas", kind: "BARS", comp: "PYO", phase: 1, structural: false,
    focusLabel: "Planificación · Recursos",
    narrative:
      "Encuentran unas ruinas antiguas con suministros dispersos y dos salidas parcialmente derrumbadas. La ventana de luz disponible no alcanza para revisarlo todo y preparar el campamento.\n\n[Distractor] Alguien sugiere empezar a recoger lo primero que se vea para no perder tiempo pensando.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo reorganizas el trabajo del equipo?",
        options: [
          { id: "n1_1", text: "Entrar de inmediato a recoger todo lo que parezca útil sobre la marcha.", bars: 1, next: "n2", consequence: "El equipo carga peso innecesario y se queda sin margen para asegurar el paso.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Definir una secuencia simple: primero revisar suministros esenciales y luego despejar la salida.", bars: 3, next: "n2", consequence: "Aprovechan mejor el tiempo, aunque un derrumbe menor obliga a ajustar la ruta de salida.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Priorizar por criticidad, asignar zonas en paralelo y fijar una hora límite de repliegue con plan B.", bars: 5, next: "n2", consequence: "Todo avanza con trazabilidad y el equipo identifica a tiempo el derrumbe secundario.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Queda menos tiempo del previsto para salir. ¿Cuál es tu ajuste?",
        options: [
          { id: "n2_1", text: "Seguir recogiendo objetos hasta el último segundo intentando cumplir todo.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Cortar la búsqueda no esencial y priorizar salir ordenadamente con lo básico.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Activar el repliegue planificado, verificar inventario crítico y dejar marcada la ruta para no repetir esfuerzos.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 35, title: "Es acaso eso un portal", kind: "BARS", comp: "PYO", phase: 4, structural: true,
    focusLabel: "Cierre · Contingencia",
    narrative:
      "Con La Gema asegurada, se activa un portal inestable que conecta directamente hacia el valle de la nave. Su ventana de estabilidad es corta y exige preparar el cruce de los cuatro tripulantes.\n\n[Distractor] El entusiasmo lleva a proponer que todos crucen apenas se abra el primer destello.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo organizas la preparación del cruce?",
        options: [
          { id: "n1_1", text: "Cruzar corriendo uno tras otro apenas se abra sin revisar equipo ni orden.", bars: 1, next: "n2", consequence: "La desorganización retrasa el cierre y separa brevemente al equipo.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Establecer un orden lógico de paso y confirmar que cada uno lleve lo esencial.", bars: 3, next: "n2", consequence: "El inicio es ordenado, pero una fluctuación exige reconfirmar tiempos del último cruce.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Coordinar roles de vanguardia/retaguardia, verificar carga crítica y definir señal de aborto o cruce simultáneo.", bars: 5, next: "n2", consequence: "Todos saben su posición exacta y el equipo mantiene control total frente a la fluctuación.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — El portal parpadea antes del último integrante. ¿Cómo sostienes el plan?",
        options: [
          { id: "n2_1", text: "Improvisar y empujar al último sin comprobar su amarre ni el enlace.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Ajustar el ritmo y asegurar primero el enlace antes de completar el cruce.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Ejecutar el protocolo de contingencia acordado, mantener contacto visual y confirmar llegada de los cuatro.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 36, title: "Llegada a la nave", kind: "BARS", comp: "PYO", phase: 4, structural: true,
    focusLabel: "Cierre final · Secuencia de despegue",
    narrative:
      "El equipo finalmente divisa la nave de regreso. Los sistemas principales requieren verificación final antes de encender propulsores y el tiempo de ventana orbital se agota.\n\n[Distractor] Alivio y prisa se mezclan: varios proponen encender motores primero y revisar reportes en vuelo.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo ordenas el abordaje y cierre de la misión?",
        options: [
          { id: "n1_1", text: "Subir rápido y activar el encendido sin seguir la secuencia de verificación.", bars: 1, next: "n2", consequence: "Una alerta menor en compuerta fuerza una detención tardía que consume reserva.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Seguir la lista básica de chequeo en orden antes de encender los motores.", bars: 3, next: "n2", consequence: "Todo queda funcional y se detecta a tiempo la alerta de sellado.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Dividir la verificación en frentes paralelos (carga, sellado, telemetría) con cierre cruzado y cronograma de despegue.", bars: 5, next: "n2", consequence: "El equipo completa la revisión con anticipación y margen para imprevistos.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Última confirmación antes del despegue: ¿cómo aseguras el cierre?",
        options: [
          { id: "n2_1", text: "Despegar asumiendo que los avisos restantes no son graves.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Resolver el aviso de sellado y confirmar la cabina cerrada antes de despegar.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Confirmar trazabilidad completa de muestras, resguardo de La Gema y estado de los 4 tripulantes antes del encendido.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: []
  },

  // --- COM: Comunicación ---
  {
    id: 18, title: "Un extraño puzle", kind: "BARS", comp: "COM", phase: 3, structural: false,
    focusLabel: "Comunicación · Adaptación",
    narrative:
      "El puzle comienza a rotar sus símbolos rápidamente, requiriendo un intercambio de información constante entre los miembros ubicados en distintos ángulos para evitar errores.\n\n[Distractor] La velocidad del mecanismo empuja a hablar todos a la vez sin confirmar lo que escuchó el resto.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo adaptas tu comunicación ante esta nueva situación?",
        options: [
          { id: "n1_1", text: "Aumentar el volumen y la velocidad de las instrucciones para intentar mantener el ritmo del cambio.", bars: 1, next: "n2", consequence: "Los mensajes se cruzan y un símbolo se activa fuera de orden.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Detener brevemente la operación para explicar el nuevo patrón antes de continuar.", bars: 3, next: "n2", consequence: "El equipo se ordena, pero dos integrantes todavía confunden nombres parecidos de símbolos.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Reformular las instrucciones utilizando referencias fáciles de reconocer para evitar confusiones durante el cambio de patrón.", bars: 5, next: "n2", consequence: "Todos comparten un código claro y preciso que reduce los errores de sincronización.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Un integrante sigue dudando con una señal rápida. ¿Qué haces?",
        options: [
          { id: "n2_1", text: "Repetir la misma orden más fuerte asumiendo que terminará entendiéndola.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Confirmar puntualmente qué símbolo vio antes de indicarle el siguiente paso.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Validar la comprensión en voz alta con confirmación breve de ida y vuelta y mantener el código acordado.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 24, title: "Vexar el sombrío", kind: "BARS", comp: "COM", phase: 3, structural: false,
    focusLabel: "Comunicación · Escucha",
    narrative:
      "Vexar observa el avance desde un peñasco y lanza advertencias ambiguas sobre un peligro en la cumbre. Su tono es frío y distante, lo que incomoda a parte del grupo.\n\n[Distractor] Algunos integrantes piden ignorarlo y seguir caminando porque no les genera confianza.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo conduces el intercambio con Vexar?",
        options: [
          { id: "n1_1", text: "Interrumpir su advertencia y exigirle que sea directo si realmente quiere ayudar.", bars: 1, next: "n2", consequence: "Vexar se cierra y retiene parte de la información clave del terreno.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n1_3", text: "Escuchar su advertencia completa y pedir aclaraciones básicas sobre qué zona evitar.", bars: 3, next: "n2", consequence: "Obtienes el dato principal, aunque aún falta precisión sobre el momento del riesgo.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Validar su intención con tono calmado, hacer preguntas precisas y parafrasear lo entendido para evitar malentendidos.", bars: 5, next: "n2", consequence: "Vexar confirma exactamente la zona y el patrón horario del deslizamiento.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Ahora debes transmitir lo aprendido al equipo agotado. ¿Cómo lo comunicas?",
        options: [
          { id: "n2_1", text: "Resumir solo 'tengan cuidado' para no preocupar a nadie.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n2_3", text: "Informar claramente qué zona evitar y en qué dirección desviarse.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Entregar el mensaje estructurado (qué, dónde, cuándo), confirmar que todos comprendan y ajustar el canal ante dudas.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 25, title: "Peligro en la montaña", kind: "BARS", comp: "COM", phase: 4, structural: false,
    focusLabel: "Comunicación · Crisis",
    narrative:
      "La radio comienza a entrecortarse justo cuando el equipo queda separado por una nube densa de esporas en una ladera empinada.\n\n[Distractor] Varias voces intentan dar indicaciones simultáneas por el mismo canal.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo ordenas la comunicación en la emergencia?",
        options: [
          { id: "n1_1", text: "Hablar continuamente por la radio narrando todo lo que ves para no perder contacto.", bars: 1, next: "n2", consequence: "El canal se satura y nadie escucha la alerta de borde inestable.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Pedir silencio en el canal y turnarse para reportar posición.", bars: 3, next: "n2", consequence: "Logran ubicarse, aunque la transmisión aún tiene cortes.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Fijar mensajes breves y estandarizados (posición + estado + acción) con confirmación de recepción y señal visual de respaldo.", bars: 5, next: "n2", consequence: "El grupo mantiene coordinación limpia pese a la interferencia.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al despejarse parcialmente, debes guiar el reagrupamiento. ¿Cómo lo haces?",
        options: [
          { id: "n2_1", text: "Gritar que se muevan hacia arriba asumiendo que entienden la referencia.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Indicar un punto de referencia visible y esperar que todos reporten llegada.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Guiar usando referencias inequívocas compartidas, confirmar cada llegada por nombre y cerrar con balance de estado.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },

  // --- LID: Liderazgo ---
  {
    id: 11, title: "Zorgonious el niño emperador", kind: "BARS", comp: "LID", phase: 2, structural: false,
    focusLabel: "Liderazgo · Dirección",
    narrative:
      "Zorgonious exige una demostración de coordinación del equipo para permitir el cruce de su territorio. Sin embargo, los roles del grupo se confunden y empiezan a discutir quién debe ir al frente.\n\n[Distractor] Uno de tus compañeros sugiere frustrado que hagas todo tú mismo para ahorrar tiempo.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo diriges al equipo para superar este obstáculo?",
        options: [
          { id: "n1_1", text: "Hacerte cargo tú mismo del desafío principal dejando instrucciones vagas para el resto.", bars: 1, next: "n2", consequence: "El equipo queda pasivo y te sobrecargas rápidamente.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Asignar tareas claras a cada integrante y acompañar el avance paso a paso.", bars: 3, next: "n2", consequence: "El equipo avanza de forma ordenada y recupera ritmo.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Alinear al equipo con la meta común y delegar explicando por qué cada rol potencia la habilidad específica de cada integrante.", bars: 5, next: "n2", consequence: "El grupo gana confianza, se moviliza con compromiso y resuelve el desafío en conjunto.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Durante el reto surge un momento de duda colectiva. ¿Cómo sostienes el liderazgo?",
        options: [
          { id: "n2_1", text: "Retomar el control absoluto y corregir en público cada detalle.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Recordar a cada uno su tarea y dar apoyo donde se traban.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Respaldar la autonomía del equipo, ajustar roles con calma y reconocer el aporte concreto que los acerca al objetivo.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 14, title: "Drakthul el guerrero", kind: "BARS", comp: "LID", phase: 2, structural: false,
    focusLabel: "Liderazgo · Delegación",
    narrative:
      "Drakthul bloquea un cañón rocoso y solo cederá el paso si el equipo supera una prueba que combina fuerza física y precisión técnica al mismo tiempo.\n\n[Distractor] La tensión lleva a discutir si la fuerza o la técnica debería mandar.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Qué rol asignas y cómo movilizas al equipo?",
        options: [
          { id: "n1_1", text: "Ordenar sin explicar el plan para que se muevan rápido y no muestren duda.", bars: 1, next: "n2", consequence: "El equipo cumple sin entender el propósito y descoordinan los tiempos.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Separar el equipo en dos grupos (fuerza y técnica) y supervisar que cada uno avance.", bars: 3, next: "n2", consequence: "Logran avanzar de forma funcional aunque falta sincronía fina.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Delegar en cada integrante según su fortaleza técnica o física explicando cómo se complementan hacia el objetivo común.", bars: 5, next: "n2", consequence: "El equipo responde con cohesión y supera la primera fase con claridad.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al final de la prueba el equipo pierde coordinación por cansancio. ¿Cómo reaccionas?",
        options: [
          { id: "n2_1", text: "Hacer la parte crítica solo para evitar que vuelvan a equivocarse.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Reordenar los turnos y guiar el último movimiento de forma clara.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Reenfocar al equipo con confianza, sincronizar el cierre y sostener el compromiso de todos hasta cruzar.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 17, title: "Lumina la majestuosa", kind: "BARS", comp: "LID", phase: 3, structural: false,
    focusLabel: "Liderazgo · Incertidumbre",
    narrative:
      "Lumina ofrece guiar al equipo solo si demuestran unidad en medio de un entorno cambiante donde las certezas desaparecen.\n\n[Distractor] Cada tripulante empieza a proponer su propio rumbo y se dispersa la dirección.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo reconduces al grupo hacia una dirección común?",
        options: [
          { id: "n1_1", text: "Imponer un rumbo sin escuchar las dudas para zanjar rápido la discusión.", bars: 1, next: "n2", consequence: "El avance es forzado y baja la disposición del grupo.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n1_3", text: "Ordenar las propuestas, escoger una razonable y coordinar los pasos de todos.", bars: 3, next: "n2", consequence: "El equipo se alinea funcionalmente y avanza unido.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Dar sentido compartido a la decisión, integrar el aporte de cada uno y sostener la dirección con serenidad y confianza.", bars: 5, next: "n2", consequence: "El equipo se compromete genuinamente y afronta la incertidumbre unido.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Un nuevo cambio descoloca al grupo. ¿Qué haces?",
        options: [
          { id: "n2_1", text: "Dejar que cada uno decida su paso y luego reunirse al final.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Reagrupar y reforzar las asignaciones actuales.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Adaptar la estrategia en equipo, reforzar la confianza en los roles y acompañar la ejecución hasta el final.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },

  // --- TAP: Tolerancia a la presión ---
  {
    id: 8, title: "Llamas cerca del campamento", kind: "BARS", comp: "TAP", phase: 1, structural: false,
    focusLabel: "Tolerancia a la presión · Crisis múltiple",
    narrative:
      "Un viento seco aviva un foco de combustión cerca de los suministros, al mismo tiempo que cae un aviso de tormenta y un compañero tropieza al retirar la carpa.\n\n[Distractor] Alguien grita desesperado: '¡Haz algo ya, vamos a perder todo, decide cualquier cosa!'",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cuál es tu primer paso ante este escenario de crisis?",
        options: [
          { id: "n1_1", text: "Intentar apagar el fuego, recoger la carpa y ayudar al compañero todo al mismo tiempo.", bars: 1, next: "n2", consequence: "La dispersión genera errores y el humo obliga a retroceder con mayor desgaste.", delta: { cordura: -3, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Mantener la calma, pedir apoyo inmediato para el compañero y asegurar lo básico del campamento.", bars: 3, next: "n2", consequence: "Se contiene la urgencia inmediata, aunque el viento cambia de dirección.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Reordenar prioridades con rapidez (personas → resguardo crítico → equipo), transmitir calma operativa y delegar con claridad.", bars: 5, next: "n2", consequence: "El equipo recupera estabilidad en segundos y protege tanto a la tripulación como a los recursos.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — El humo cambia hacia la salida principal. ¿Cómo manejas la presión?",
        options: [
          { id: "n2_1", text: "Congelarte o improvisar una carrera desordenada hacia la zona despejada.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Regular la respiración, pedir confirmación del estado de todos y salir en orden.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Sostener la claridad bajo estrés, redirigir al grupo por la ruta alterna y cerrar con conteo y estabilización.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 10, title: "Peligro en el camino", kind: "BARS", comp: "TAP", phase: 2, structural: false,
    focusLabel: "Tolerancia a la presión · Urgencia",
    narrative:
      "Un desprendimiento de rocas bloquea el sendero detrás de ustedes mientras el suelo bajo los pies comienza a vibrar.\n\n[Distractor] La adrenalina lleva a un integrante a correr hacia una pendiente suelta sin verificar el apoyo.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo respondes frente a la exigencia repentina?",
        options: [
          { id: "n1_1", text: "Correr detrás de él inmediatamente por impulso para alcanzarlo.", bars: 1, next: "n2", consequence: "El terreno cede aún más y aumenta el agotamiento del grupo.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Mantener el control, pedirle que se detenga y evaluar el apoyo más firme.", bars: 3, next: "n2", consequence: "Logras frenar el pánico y encontrar una repisa relativamente estable.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Estabilizar emocionalmente al grupo con voz serena, priorizar punto seguro y reordenar la salida paso a paso.", bars: 5, next: "n2", consequence: "El grupo responde con foco y evita lesiones pese a la vibración.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Un segundo temblor sacude la repisa. ¿Cómo sostienes el desempeño?",
        options: [
          { id: "n2_1", text: "Ceder a la prisa y cruzar sin verificar a los rezagados.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Aguardar unos segundos, confirmar estabilidad y cruzar con apoyo mutuo.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Reordenar prioridades en frío, proteger la calidad de cada apoyo y transmitir seguridad hasta despejar la zona.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 32, title: "Encuentro con un herido", kind: "BARS", comp: "TAP", phase: 4, structural: false,
    focusLabel: "Tolerancia a la presión · Cierre crítico",
    narrative:
      "Tras la extracción de La Gema, encuentran a un explorador herido cerca del corredor principal mientras los indicadores de temperatura bajan con rapidez.\n\n[Distractor] La presión por llegar al portal impulsa a tomar decisiones apresuradas sin evaluar el cuadro completo.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo manejas simultáneamente la urgencia médica y el cierre?",
        options: [
          { id: "n1_1", text: "Actuar impulsivamente moviendo al herido de inmediato sin inmovilizar ni revisar.", bars: 1, next: "n2", consequence: "La maniobra brusca agrava el desgaste y genera tensión en todo el grupo.", delta: { cordura: -3, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Estabilizar tu ritmo, pedir apoyo a dos compañeros para asistirlo y revisar signos básicos.", bars: 3, next: "n2", consequence: "La situación se controla y el explorador responde estable.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Mantener lucidez operativa: asignar atención directa, resguardo térmico y monitoreo de tiempo sin perder de vista la extracción.", bars: 5, next: "n2", consequence: "El equipo ejecuta un rescate sereno y preciso bajo alta exigencia.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — El frío arrecia durante el traslado. ¿Cómo cierras la maniobra?",
        options: [
          { id: "n2_1", text: "Descuidar el abrigo por avanzar más rápido.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: -2, energia: -1 } },
          { id: "n2_3", text: "Alternar turnos de carga para no colapsar a ningún integrante.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Sostener calma y criterio, equilibrar carga según energía real y asegurar el traslado completo sin comprometer la calidad.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 1, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },

  // --- TEE: Trabajo en equipo ---
  {
    id: 7, title: "Construyendo el campamento", kind: "BARS", comp: "TEE", phase: 1, structural: false,
    focusLabel: "Trabajo en equipo · Interdependencia",
    narrative:
      "Para levantar el campamento base, el éxito depende de integrar la estructura que sostiene Lisa con las herramientas que tiene Morty, pero ambos están tensos por un malentendido previo.\n\n[Distractor] Parece más fácil ignorar la molestia y que cada uno arme su parte por separado.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo gestionas la colaboración con el grupo?",
        options: [
          { id: "n1_1", text: "Concentrarte solo en tu propia parte y entregar información básica únicamente si te la piden.", bars: 1, next: "n2", consequence: "La estructura queda desalineada y obliga a rehacer parte del armado.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Cooperar activamente, compartir lo que sabes a tiempo y cumplir con tu parte del acuerdo.", bars: 3, next: "n2", consequence: "El campamento toma forma aunque persiste algo de frialdad entre Lisa y Morty.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Intervenir para destrabar la tensión entre Lisa y Morty, facilitar un acuerdo práctico y coordinar el montaje conjunto.", bars: 5, next: "n2", consequence: "Ambos colaboran de vuelta y el campamento queda montado con máxima solidez.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al terminar el montaje falta asegurar un anclaje compartido. ¿Qué haces?",
        options: [
          { id: "n2_1", text: "Dar por terminada tu tarea y esperar a que otro note el anclaje pendiente.", bars: 1, next: null, delta: { cordura: -1, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Avisar y colaborar en el cierre del anclaje escuchando las ideas del resto.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Promover una revisión cruzada entre todos para potenciar el resultado colectivo y cerrar la tensión en buen tono.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 15, title: "Un alien atrapado", kind: "BARS", comp: "TEE", phase: 2, structural: false,
    focusLabel: "Trabajo en equipo · Sinergia",
    narrative:
      "Un ser local quedó atrapado bajo un pilar fracturado. Para liberarlo sin derrumbar la roca se necesitan al menos dos personas sosteniendo el contrapeso y una guiando el ángulo.\n\n[Distractor] Cada miembro intenta tirar desde su esquina sin esperar la señal del otro.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo destrabas la acción colectiva?",
        options: [
          { id: "n1_1", text: "Seguir haciendo fuerza desde tu lado esperando que los demás se ajusten solos.", bars: 1, next: "n2", consequence: "El pilar se inclina de lado y el esfuerzo colectivo se desperdicia.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -3 } },
          { id: "n1_3", text: "Escuchar las propuestas del resto y sumarte a la coordinación básica del levantamiento.", bars: 3, next: "n2", consequence: "Logran estabilizar el pilar lo suficiente para empezar la extracción.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Facilitar el acuerdo entre las tres posiciones, compartir referencias a tiempo y sincronizar la fuerza de todos.", bars: 5, next: "n2", consequence: "El pilar sube parejo al primer intento y el esfuerzo se reparte equitativamente.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al liberarlo, el equipo queda agotado pero debe bajar la roca sin soltarla de golpe. ¿Qué haces?",
        options: [
          { id: "n2_1", text: "Soltar tu parte apenas salga la criatura para descansar.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Mantener el apoyo hasta confirmar que todos terminen el descenso.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Sostener la coordinación hasta el cierre, apoyar a quien esté más cansado y asegurar el éxito colectivo.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 26, title: "Necesitamos un puente", kind: "BARS", comp: "TEE", phase: 3, structural: false,
    focusLabel: "Trabajo en equipo · Acuerdos",
    narrative:
      "Una grieta profunda corta el sendero de la cumbre. Dos integrantes discuten si usar cuerdas o troncos cristalinos, deteniendo por completo al resto del equipo.\n\n[Distractor] Parece más rápido no involucrarse en la discusión y esperar a ver quién cede.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo reactivas la colaboración?",
        options: [
          { id: "n1_1", text: "Apartarte de la discusión y avanzar preparando solo tu equipo personal.", bars: 1, next: "n2", consequence: "El equipo pierde cohesión y el cruce se retrasa.", delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n1_3", text: "Escuchar ambos puntos de vista y apoyar activamente la opción más práctica.", bars: 3, next: "n2", consequence: "Inician la construcción del puente con cooperación funcional.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Reconciliar ambas propuestas combinando base rígida y cuerda de seguridad para que ambos aporten al rendimiento colectivo.", bars: 5, next: "n2", consequence: "La discusión se transforma en sinergia y el puente resulta más resistente.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al probar el puente surge un leve desnivel. ¿Cómo aportas?",
        options: [
          { id: "n2_1", text: "Dejar que lo corrija quien propuso el diseño.", bars: 1, next: null, delta: { cordura: -1, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Cooperar ajustando la tensión de las amarras junto al grupo.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Ofrecer ayuda más allá de tu rol, validar el cruce de todos y asegurar que el equipo siga cohesionado.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },

  // --- TFR: Tolerancia a la frustración ---
  {
    id: 28, title: "El paso imposible", kind: "BARS", comp: "TFR", phase: 4, structural: false,
    focusLabel: "Tolerancia a la frustración · Obstáculo",
    narrative:
      "Después de un ascenso largo, descubres que el puente previsto se derrumbó hace horas y no hay forma de cruzar por ese punto. Habrá que desandar parte del camino.\n\n[Distractor] La frustración se siente en el grupo y dan ganas de culpar a quien eligió la ruta.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo reaccionas frente al revés inesperado?",
        options: [
          { id: "n1_1", text: "Expresar molestia por el tiempo perdido y reprochar la planificación previa antes de buscar salida.", bars: 1, next: "n2", consequence: "El ánimo cae y el equipo tarda más en volver a moverse.", delta: { cordura: -3, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n1_3", text: "Aceptar el contratiempo, tomar un respiro y comenzar a revisar rutas alternativas.", bars: 3, next: "n2", consequence: "El equipo se recompone y ubica un desvío viable.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Regular la frustración del equipo, rescatar lo aprendido del intento y redirigir la energía hacia una alternativa viable sin buscar culpables.", bars: 5, next: "n2", consequence: "El grupo transforma el revés en determinación y encuentra un acceso seguro.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — El desvío también exige un esfuerzo extra inesperado. ¿Cómo lo sostienes?",
        options: [
          { id: "n2_1", text: "Quejarte durante el tramo y bajar el esfuerzo al mínimo.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Sostener la constancia paso a paso hasta superar la pendiente.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Mantener actitud constructiva, ajustar el ritmo de apoyo y reforzar el ánimo hasta dejar atrás el obstáculo.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  },
  {
    id: 33, title: "Una esperanza olvidada", kind: "BARS", comp: "TFR", phase: 4, structural: false,
    focusLabel: "Tolerancia a la frustración · Resiliencia",
    narrative:
      "Un antiguo contenedor de suministros que el equipo buscaba como salvavidas resulta estar vacío y dañado por la humedad.\n\n[Distractor] El desánimo general hace que varios consideren imposible sostener el ritmo hasta la nave.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo procesas y gestionas esta decepción?",
        options: [
          { id: "n1_1", text: "Desanimarte visiblemente y dejar que el pesimismo marque la pausa.", bars: 1, next: "n2", consequence: "La moral cae y se prolonga la inacción.", delta: { cordura: -3, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n1_3", text: "Asimilar el golpe con calma y revisar qué reservas reales aún quedan en las mochilas.", bars: 3, next: "n2", consequence: "Con datos reales, la situación resulta menos crítica de lo que parecía.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Reconocer la frustración sin quedarse atrapado en ella, reencuadrar las opciones disponibles y reactivar la motivación práctica.", bars: 5, next: "n2", consequence: "El equipo recupera enfoque y redistribuye mejor sus recursos reales.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — Al retomar la marcha, aparece una pendiente empinada. ¿Qué haces?",
        options: [
          { id: "n2_1", text: "Insistir en que sin aquel contenedor el esfuerzo ya no vale la pena.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Dividir la pendiente en metas cortas y avanzar con constancia.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Sostener una perspectiva realista y perseverante, celebrar pequeños avances y cuidar la energía del grupo.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "syringe_green", qty: 1 }]
  },
  {
    id: 34, title: "Una audiencia inesperada", kind: "BARS", comp: "TFR", phase: 4, structural: false,
    focusLabel: "Tolerancia a la frustración · Rechazo",
    narrative:
      "Tras exponer con esfuerzo los motivos de la misión ante un consejo local, la respuesta inicial es un rechazo seco sin dar mayores explicaciones.\n\n[Distractor] La sensación de injusticia invita a abandonar el diálogo con molestia.",
    nodes: {
      n1: {
        prompt: "Decisión 1/2 — ¿Cómo reaccionas frente al rechazo?",
        options: [
          { id: "n1_1", text: "Reaccionar con irritación o dar por perdida la conversación de inmediato.", bars: 1, next: "n2", consequence: "El consejo cierra definitivamente el canal.", delta: { cordura: -3, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n1_3", text: "Controlar la molestia inicial y solicitar con respeto qué punto genera duda.", bars: 3, next: "n2", consequence: "Descubres que temen una interferencia con sus cristales sagrados.", delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: -1 } },
          { id: "n1_5", text: "Mantener templanza y apertura, transformar el rechazo en aprendizaje y reformular la propuesta atendiendo su preocupación central.", bars: 5, next: "n2", consequence: "El consejo reconsidera su postura y abre una segunda instancia de acuerdo.", delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 0 } }
        ]
      },
      n2: {
        prompt: "Decisión 2/2 — El consejo aún impone condiciones estrictas. ¿Cómo respondes?",
        options: [
          { id: "n2_1", text: "Abandonar el trato sintiendo que nunca cederán lo suficiente.", bars: 1, next: null, delta: { cordura: -2, hambreSed: 0, temperatura: 0, energia: -2 } },
          { id: "n2_3", text: "Aceptar las condiciones viables y continuar con serenidad.", bars: 3, next: null, delta: { cordura: 0, hambreSed: 0, temperatura: 0, energia: 0 } },
          { id: "n2_5", text: "Negociar con persistencia tranquila buscando un punto que proteja tanto la misión como las normas locales.", bars: 5, next: null, delta: { cordura: 2, hambreSed: 0, temperatura: 0, energia: 1 } }
        ]
      }
    },
    rewards: [{ itemId: "berries_purple", qty: 3 }]
  }
];

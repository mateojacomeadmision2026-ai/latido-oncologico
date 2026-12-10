import type { ClinicalCase } from '../types/content'

export const ANDRES_CASE: ClinicalCase = {
  id: 'andres',
  patientName: 'Andrés Salazar',
  age: 22,
  tagline: 'Necesito saber qué viene ahora',
  everydayContext:
    'Estudiante de sexto semestre de Ingeniería en Cuenca y asistente de medio tiempo en una librería universitaria. Es analítico, quiere muchos detalles y busca artículos médicos de madrugada.',
  outsideHospitalAnchor:
    'Está a mitad de exámenes parciales y teme perder su beca y su turno de tarde en la librería mientras espera que el equipo ponga apellido a una sospecha.',
  clinicalTheme:
    'Cómo el equipo interpreta datos en conjunto, por qué una sospecha de linfoma exige biopsia ganglionar escisional e inmunofenotipo, y cómo acompañar la espera.',
  communicationChallenge:
    'Responder a un paciente joven que pide muchos detalles técnicos sin adelantar conclusiones no confirmadas ni dejarlo solo frente a la incertidumbre.',
  illustrationKey: 'andres',
  illustrationAlt:
    'Ilustración editorial de Andrés sentado junto a una ventana al atardecer con su mochila y un cuaderno cerrado sobre la mesa.',
  estimatedTotalMinutes: 14,
  findings: [
    {
      id: 'andres-consulta-inicial',
      caseId: 'andres',
      code: 'HEM-AND-01',
      title: 'Valoración inicial en Hematología y contexto académico-laboral',
      category: 'consulta',
      evidenceStatus: 'sospecha-en-estudio',
      narrativeDate: 'Lunes 3 de junio · 09:15',
      fictionalAuthor: {
        name: 'Dr. Mateo Villacís',
        role: 'Hematología Oncológica',
        service: 'Unidad Docente de Onco-Hematología (expediente ficticio)',
      },
      summary:
        'Joven de 22 años derivado desde medicina general por adenopatía supraclavicular izquierda indolora de cuatro semanas y sudoración nocturna profusa.',
      blocks: [
        {
          label: 'Historia clínica y contexto personal',
          content:
            'Estudia y trabaja. Refiere aumento de volumen progresivo sobre la clavícula izquierda, sin dolor ni infección respiratoria reciente, acompañado en las últimas dos semanas de sudoración nocturna que obliga a cambiar camiseta. Solicita explicaciones detalladas de cada paso.',
        },
        {
          label: 'Datos analíticos y ecográficos iniciales',
          content:
            'Hemograma con leve leucocitosis y velocidad de sedimentación elevada. Ecografía cervical muestra ganglio supraclavicular redondeado de 2,6 cm con pérdida de su hilio graso habitual. Impresión clínica: sospecha de síndrome linfoproliferativo que requiere confirmación histológica.',
        },
      ],
      termIds: ['linfadenopatia', 'sintomas_b'],
      whatItConfirms: [
        'Presencia de una adenopatía persistente con características ecográficas atípicas y síntomas sistémicos asociados.',
        'Indicación formal de obtener tejido ganglionar completo para diagnóstico.',
      ],
      whatRemainsOpen: [
        'Todavía no hay diagnóstico de linfoma confirmado: múltiples entidades hematológicas o inflamatorias pueden parecerse en imagen y sangre.',
      ],
    },
    {
      id: 'andres-protocolo-biopsia',
      caseId: 'andres',
      code: 'CIR-AND-02',
      title: 'Solicitud fundamentada de biopsia ganglionar escisional',
      category: 'laboratorio',
      evidenceStatus: 'sospecha-en-estudio',
      narrativeDate: 'Miércoles 5 de junio · 11:00',
      fictionalAuthor: {
        name: 'Dr. Mateo Villacís / Dr. Esteban Roldán',
        role: 'Hematología y Cirugía',
        service: 'Unidad Docente (expediente ficticio)',
      },
      summary:
        'Programación ambulatoria para extirpación completa de un ganglio accesible para estudio arquitectural e inmunofenotipo.',
      blocks: [
        {
          label: 'Por qué no basta una punción con aguja fina',
          content:
            'En sospecha de linfoma, las células diagnósticas pueden representar una fracción mínima rodeada de linfocitos reactivos normales. Se requiere biopsia escisional para evaluar la arquitectura completa del ganglio y aplicar panel de inmunohistoquímica.',
        },
      ],
      termIds: ['biopsia_escisional', 'inmunofenotipo'],
      whatItConfirms: [
        'Ruta diagnóstica segura y tiempos estimados de laboratorio (7 a 10 días para corte en parafina e inmunofenotipo).',
      ],
      whatRemainsOpen: [
        'Identidad celular definitiva y, en caso de confirmarse linfoma, estudio de extensión por imagen.',
      ],
    },
    {
      id: 'andres-biopsia-ganglio',
      caseId: 'andres',
      code: 'PAT-AND-03',
      title: 'Informe anatomopatológico e inmunofenotipo ganglionar',
      category: 'patologia',
      evidenceStatus: 'hallazgo-confirmado',
      narrativeDate: 'Viernes 14 de junio · 10:30',
      fictionalAuthor: {
        name: 'Dr. Martín Paredes',
        role: 'Anatomía Patológica',
        service: 'Servicio de Patología · Unidad Docente (expediente ficticio)',
      },
      summary:
        'Confirmación tisular sobre biopsia escisional de ganglio supraclavicular izquierdo.',
      blocks: [
        {
          label: 'Arquitectura e inmunohistoquímica',
          content:
            'Arquitectura ganglionar dividida por bandas colágenas con fondo inflamatorio mixto y presencia de células grandes binucleadas (tipo Reed-Sternberg) con inmunofenotipo CD30 positivo y CD15 positivo. Diagnóstico confirmado: linfoma de Hodgkin clásico (subtipo esclerosis nodular).',
        },
        {
          label: 'Siguiente paso coordinado',
          content:
            'Con el diagnóstico histológico confirmado, se programa estudio de imagen de extensión (PET-TC) y consulta conjunta con Hematología, Enfermería y Trabajo Social para organizar inicio terapéutico y certificados académicos.',
        },
      ],
      termIds: ['biopsia_escisional', 'inmunofenotipo'],
      whatItConfirms: [
        'Diagnóstico confirmado de linfoma de Hodgkin clásico.',
      ],
      whatRemainsOpen: [
        'Completar estadificación por imagen (qué territorios ganglionares están implicados) para definir la duración y esquema exacto del plan sistémico.',
      ],
      linkedMicroscopeSlideId: 'andres-ganglio-linfatico',
    },
  ],
  chapters: [
    {
      id: 'sospecha-y-espera',
      number: 1,
      title: '1. La espera con mapa',
      subtitle: 'Por qué una sospecha requiere confirmación antes de poner nombre al plan',
      explorationFocus: 'Integración de datos, incertidumbre y línea de tiempo diagnóstica',
      estimatedMinutes: 8,
      initialFindingIds: ['andres-consulta-inicial', 'andres-protocolo-biopsia'],
      steps: [
        {
          type: 'narrative',
          id: 'andres-c1-s1',
          heading: '«Leí veinte páginas anoche y necesito datos exactos»',
          sceneContext: 'Consulta de Hematología · Lunes 09:15 · Cuenca (escenario ficticio)',
          unlockFindingIds: ['andres-consulta-inicial', 'andres-protocolo-biopsia'],
          highlightFindingId: 'andres-consulta-inicial',
          exchanges: [
            {
              speaker: 'Andrés Salazar',
              role: 'Paciente · 22 años, estudiante y trabajador',
              kind: 'patient',
              text: 'Doctor, traje anotados mis análisis y lo que dice la ecografía del cuello. En internet todo apunta a linfoma. Si ya vieron el ganglio grande y tengo sudores de noche, ¿por qué no empezamos tratamiento esta misma semana en vez de hacerme esperar diez días por una biopsia?',
            },
            {
              speaker: 'Dr. Mateo Villacís',
              role: 'Hematología Oncológica',
              kind: 'clinician',
              text: 'Valoro mucho que traigas tus preguntas ordenadas, Andrés. Cuando alguien quiere detalles claros, nuestro deber es explicarte exactamente cómo razonamos: hoy tenemos una sospecha clínica fundada, pero tratar sin saber el apellido celular exacto sería caminar a ciegas.',
            },
          ],
        },
        {
          type: 'dialogue',
          id: 'andres-c1-s2',
          situationTitle: 'Comunicar lo que falta por saber a quien pide todos los detalles',
          contextHint:
            'Andrés no busca frases vagas; quiere comprender la lógica científica de la espera y qué hacer mientras tanto con sus exámenes universitarios.',
          patientPrompt: {
            speaker: 'Andrés Salazar',
            role: 'Paciente',
            text: 'Pero si un ganglio mide más de dos centímetros y sudo de noche, ¿acaso una punción rápida con aguja hoy mismo no basta para salir de dudas mañana?',
          },
          choices: [
            {
              id: 'andres-c1-ch-1',
              approachTag: 'Explicar la razón biológica de la biopsia completa y acotar la espera con fechas',
              responseText:
                '«Es una gran pregunta técnica, Andrés. En algunos linfomas las células diagnósticas son una pequeña minoría del ganglio y están rodeadas de muchas células defensivas normales; una aguja fina puede aspirar solo ese entorno inflamatorio y darnos un resultado incompleto. Con la biopsia escisional del miércoles veremos toda la arquitectura y sus proteínas (inmunofenotipo), y ya dejamos agendada tu cita de resultados para el viernes siguiente.»',
              impact: 'abre-conversacion',
              patientReply:
                '«Eso sí tiene toda la lógica: si esas células son una pequeña minoría, una aguja podría fallar. Saber que el miércoles es el procedimiento y que ya tengo día fijo para resultados me ayuda a organizar mis parciales de esta semana.»',
              mentorFeedback:
                'Diste en el clavo: con una persona que necesita comprender en detalle, explicar el mecanismo real (arquitectura + inmunofenotipo) y darle hitos temporales concretos transforma la espera abstracta en un recorrido con estructura.',
              clinicalPrinciple:
                'La incertidumbre pesa menos cuando el paciente entiende qué pregunta responde cada prueba y cuándo volverá a ver al equipo.',
            },
            {
              id: 'andres-c1-ch-2',
              approachTag: 'Pedirle que deje de leer en internet y confíe sin darle detalles técnicos',
              responseText:
                '«Lo peor que puedes hacer es buscar en internet, Andrés. Confía en nosotros, hazte la biopsia que pedimos y trata de no pensar en nada médico hasta la otra semana.»',
              impact: 'cierra-conversacion',
              patientReply:
                '«Justamente cuando no me explican el porqué es cuando más busco por mi cuenta a las dos de la mañana…»',
              mentorFeedback:
                'A un paciente analítico que maneja su ansiedad buscando comprensión, negarle explicaciones aumenta su sensación de pérdida de control.',
              clinicalPrinciple:
                'Adaptar la comunicación significa reconocer cuánta información necesita cada persona para sentirse acompañada.',
            },
            {
              id: 'andres-c1-ch-3',
              approachTag: 'Dar por seguro un subtipo de linfoma antes de tener la biopsia',
              responseText:
                '«Por tu edad y la ubicación supraclavicular casi seguro es un linfoma de Hodgkin clásico; la biopsia es básicamente un trámite formal antes de empezar quimioterapia.»',
              impact: 'parcial-tecnico',
              patientReply:
                '«¿Entonces ya es seguro que tengo cáncer y quimioterapia? Espera, ¿y si resulta otra cosa?»',
              mentorFeedback:
                'Convertir una sospecha estadística en diagnóstico verbal antes de la patología vulnera el rigor clínico: otros tipos de linfoma o procesos granulomatosos/infecciosos pueden imitar ese cuadro y requieren tratamientos radicalmente distintos.',
              clinicalPrinciple:
                'Nunca confundas sospecha clínica con hallazgo confirmado: nombra las posibilidades con honestidad y respeta el papel confirmatorio de la patología.',
            },
          ],
        },
        {
          type: 'timeline',
          id: 'andres-c1-s3',
          title: 'Línea de tiempo interactiva · Pruebas, preguntas y próximos encuentros',
          instructions:
            'Ayuda a Andrés a construir un mapa claro de evaluación. En cada etapa de la línea de tiempo, relaciona la prueba con la pregunta clínica que responde y lo que se comunicará en el siguiente encuentro. Puedes repetir la actividad cuantas veces quieras.',
          milestones: [
            {
              id: 'ms-1',
              timeLabel: 'Etapa 1 · Hoy (Día 1)',
              milestoneTitle: 'Historia clínica, analítica sanguínea y ecografía de cuello',
              evidenceBadge: 'hallazgo-inicial',
              clinicalContext:
                'Se integran síntomas B (sudoración nocturna), examen físico y forma ecográfica del ganglio.',
              options: [
                {
                  id: 'ms1-ok',
                  clinicalQuestion:
                    '¿Este ganglio parece reactivo pasajero o justifica estudiar tejido para descartar un proceso linfoproliferativo?',
                  nextCommunication:
                    'Explicar por qué existe una sospecha fundada que amerita biopsia, sin poner todavía etiqueta definitiva.',
                  isCorrect: true,
                  feedback:
                    'Exacto. Los datos iniciales en conjunto despiertan y orientan la sospecha, pero no reemplazan al microscopio.',
                },
                {
                  id: 'ms1-no',
                  clinicalQuestion: '¿Qué esquema exacto de medicamentos debemos iniciar mañana?',
                  nextCommunication: 'Entregar receta oncológica definitiva basada solo en la ecografía.',
                  isCorrect: false,
                  feedback:
                    'La ecografía ve forma y tamaño, no linaje celular ni marcadores moleculares. Nunca se inicia tratamiento antineoplásico solo con ecografía.',
                },
              ],
            },
            {
              id: 'ms-2',
              timeLabel: 'Etapa 2 · Día 3 a Día 11',
              milestoneTitle: 'Biopsia ganglionar escisional e inmunofenotipo en Patología',
              evidenceBadge: 'confirmacion-tisular',
              clinicalContext:
                'Se extrae el ganglio completo, se fija en parafina y se tiñen proteínas específicas (como CD30, CD15, CD20).',
              options: [
                {
                  id: 'ms2-ok',
                  clinicalQuestion:
                    '¿Hay realmente un linfoma y, de ser así, cuál es su identidad celular y molecular exacta?',
                  nextCommunication:
                    'Cita programada de resultados para traducir el informe patológico confirmado y abrir o descartar la siguiente fase.',
                  isCorrect: true,
                  feedback:
                    'Muy bien: aquí una sospecha pasa (o no) a ser diagnóstico confirmado con nombre y apellido biológico.',
                },
                {
                  id: 'ms2-no',
                  clinicalQuestion:
                    '¿En qué otros órganos distantes del tórax o abdomen hay ganglios aumentados?',
                  nextCommunication: 'Informar el estadio corporal completo mirando únicamente el ganglio extirpado.',
                  isCorrect: false,
                  feedback:
                    'La biopsia confirma qué es la lesión en ese ganglio, pero para saber qué otros grupos ganglionares del cuerpo participan necesitaremos estudios de imagen de extensión.',
                },
              ],
            },
            {
              id: 'ms-3',
              timeLabel: 'Etapa 3 · Tras confirmar biopsia',
              milestoneTitle: 'Estudio de extensión por imagen (PET-TC / TC) y valoración basal',
              evidenceBadge: 'sospecha-clinica',
              clinicalContext:
                'Una vez confirmado el tipo de linfoma, se mapean los territorios ganglionares por encima y debajo del diafragma.',
              options: [
                {
                  id: 'ms3-ok',
                  clinicalQuestion:
                    '¿Cuál es la extensión anatómica (estadio) y cómo están la función cardiopulmonar y sanguínea antes de tratar?',
                  nextCommunication:
                    'Llevar la foto completa al comité hematológico para ajustar la intensidad y duración del plan.',
                  isCorrect: true,
                  feedback:
                    'Correcto: primero confirmamos qué enfermedad es (patología) y enseguida medimos dónde está (estadificación).',
                },
                {
                  id: 'ms3-no',
                  clinicalQuestion: '¿Podemos sustituir la biopsia haciendo primero el PET-TC?',
                  nextCommunication: 'Diagnosticar el subtipo exacto de linfoma solo por el brillo de la imagen.',
                  isCorrect: false,
                  feedback:
                    'Una infección o inflamación intensa también capta glucosa en un PET-TC. La imagen mide extensión y actividad metabólica, pero no sustituye al tejido.',
                },
              ],
            },
            {
              id: 'ms-4',
              timeLabel: 'Etapa 4 · Consulta de síntesis',
              milestoneTitle: 'Encuentro con Hematología, Enfermería y Apoyo Psicosocial',
              evidenceBadge: 'plan-compartido',
              clinicalContext:
                'Con diagnóstico e imágenes integrados, el equipo se reúne con Andrés.',
              options: [
                {
                  id: 'ms4-ok',
                  clinicalQuestion:
                    '¿Cuál es el propósito del tratamiento propuesto y cómo adaptamos calendario académico, trabajo y red de apoyo?',
                  nextCommunication:
                    'Acordar cronograma realista, señales de alarma claras y certificados para su universidad.',
                  isCorrect: true,
                  feedback:
                    'Excelente cierre de la línea de tiempo: los datos completos regresan a la vida concreta del estudiante.',
                },
                {
                  id: 'ms4-no',
                  clinicalQuestion: '¿Cómo obligar a Andrés a abandonar definitivamente su carrera universitaria?',
                  nextCommunication: 'Indicar aislamiento total sin explorar opciones de flexibilidad académica.',
                  isCorrect: false,
                  feedback:
                    'El equipo busca proteger el proyecto vital del adulto joven coordinando ajustes razonables según cada fase del tratamiento.',
                },
              ],
            },
          ],
        },
        {
          type: 'closing',
          id: 'andres-c1-close',
          summaryTitle: 'Cierre del Encuentro 1 · Ordenar la incertidumbre',
          whatWeLearned: [
            'Ningún dato aislado diagnostica un linfoma: síntomas, sangre e imagen construyen una sospecha; la biopsia con inmunofenotipo la confirma.',
            'En sospecha de linfoma se prefiere biopsia escisional porque la arquitectura del ganglio es clave.',
            'Para quien necesita muchos detalles, una línea de tiempo con fechas y preguntas concretas disminuye la angustia de la espera.',
          ],
          humanTakeaway:
            'Andrés sale con su hoja de ruta escrita: sabe qué ocurrirá el miércoles, por qué vale la pena esperar el inmunofenotipo y qué viernes volverá a consulta.',
          relatedLessonIds: ['sospecha-confirmacion-linfoma', 'biopsia-informe-patologia'],
          reflectionPrompt:
            '¿Por qué decir con honestidad «esto todavía falta confirmarlo» genera más confianza que improvisar una certeza rápida?',
        },
      ],
    },

    {
      id: 'confirmacion-y-mapa',
      number: 2,
      title: '2. Cuando el hallazgo ya tiene nombre',
      subtitle: 'Del inmunofenotipo CD30+ a organizar las próximas semanas de vida',
      explorationFocus: 'Lectura de confirmación hematológica y apoyo al adulto joven',
      estimatedMinutes: 6,
      initialFindingIds: [
        'andres-consulta-inicial',
        'andres-protocolo-biopsia',
        'andres-biopsia-ganglio',
      ],
      steps: [
        {
          type: 'narrative',
          id: 'andres-c2-s1',
          heading: 'Viernes de resultados: mirar juntos el informe confirmado',
          sceneContext: 'Consulta de Onco-Hematología · Viernes 10:30 · Con Enfermería y Psicooncología',
          unlockFindingIds: ['andres-biopsia-ganglio'],
          highlightFindingId: 'andres-biopsia-ganglio',
          exchanges: [
            {
              speaker: 'Dr. Mateo Villacís',
              role: 'Hematología Oncológica',
              kind: 'clinician',
              text: 'Andrés, tal como acordamos, ya está validado el informe PAT-AND-03. La biopsia confirma un linfoma de Hodgkin clásico. Las células grandes expresan el marcador CD30, un dato que nos permite elegir un esquema sistémico muy bien estudiado una vez completemos el PET-TC del martes.',
            },
            {
              speaker: 'Nota para ti (estudiante observador)',
              role: 'Conexión con el Laboratorio',
              kind: 'mentor-note',
              text: 'Desde el documento «PAT-AND-03» del expediente (o en la sección Laboratorio) puedes abrir la Lámina 02 del microscopio para ver las células binucleadas y el marcador CD30+.',
            },
          ],
        },
        {
          type: 'dialogue',
          id: 'andres-c2-s2',
          situationTitle: 'Sostener el impacto del diagnóstico confirmado y aterrizar el presente',
          contextHint:
            'Aunque Andrés pedía datos exactos, escuchar la confirmación despierta temor por sus estudios, su trabajo y su familia.',
          patientPrompt: {
            speaker: 'Andrés Salazar',
            role: 'Paciente',
            text: 'Por fin tiene nombre… y paradójicamente ahora que ya lo sé me quedé en blanco. Si la semana que viene hago el PET-TC y empezamos tratamiento sistémico, ¿tengo que renunciar hoy a la librería y congelar toda la universidad?',
          },
          choices: [
            {
              id: 'andres-c2-ch-1',
              approachTag: 'Validar el impacto emocional y dividir las decisiones prácticas por semanas junto al equipo',
              responseText:
                '«Es completamente normal quedarse en blanco al escuchar la confirmación, Andrés, incluso cuando uno venía preparándose. No tomes hoy decisiones irreversibles sobre el semestre o tu trabajo: primero completemos el PET-TC del martes, veamos el calendario real de sesiones ambulatorias y con Enfermería y Trabajo Social preparamos la solicitud de flexibilidad académica para tu facultad.»',
              impact: 'abre-conversacion',
              patientReply:
                '«Gracias… estaba a punto de mandar un correo renunciando a todo por pánico. Ir primero al martes y pedir flexibilidad en la facultad con un informe médico suena mucho más sensato.»',
              mentorFeedback:
                'Excelente acompañamiento integral: normalizaste el bloqueo emocional tras una mala noticia, evitaste decisiones precipitadas y activaste la red multidisciplinaria (Enfermería, Psicooncología y apoyo social/académico).',
              clinicalPrinciple:
                'Tras confirmar un diagnóstico oncológico, fraccionar las decisiones en horizontes cortos protege la autonomía del paciente.',
            },
            {
              id: 'andres-c2-ch-2',
              approachTag: 'Abrumar con estadísticas y tecnicismos farmacológicos en el minuto uno',
              responseText:
                '«No te bloquees: en linfoma de Hodgkin clásico esclerosis nodular CD30+/CD15+ los ciclos sistémicos actúan sobre la síntesis de ADN y microtúbulos cada catorce días según el índice pronóstico.»',
              impact: 'parcial-tecnico',
              patientReply:
                '«Doctor, normalmente anoto todo, pero ahora mismo mi cabeza no retiene ni la mitad de esas palabras…»',
              mentorFeedback:
                'Incluso una persona muy analítica necesita una pausa humana en el instante en que recibe un diagnóstico confirmado. Saturar de datos en ese minuto impide procesar lo esencial.',
              clinicalPrinciple:
                'Dosificar la información y verificar qué puede asimilar la persona hoy es una habilidad central en oncología.',
            },
          ],
        },
        {
          type: 'closing',
          id: 'andres-c2-close',
          summaryTitle: 'Arco de Andrés completado · Rigor para diagnosticar, humanidad para acompañar',
          whatWeLearned: [
            'Comprendiste la cadena completa en hematología: hallazgo → sospecha integrada → confirmación por biopsia ganglionar escisional e inmunofenotipo → estadificación para el plan.',
            'Aprendiste que incluso los pacientes que buscan muchos datos necesitan pausa y apoyo práctico en el momento de la confirmación.',
          ],
          humanTakeaway:
            'Andrés sale acompañado por Psicooncología y Enfermería con dos pasos concretos: su estudio de imagen del martes y una guía para gestionar flexibilidad en su facultad.',
          relatedLessonIds: [
            'sospecha-confirmacion-linfoma',
            'estadificacion-preguntas',
            'comunicacion-centrada-persona',
          ],
          reflectionPrompt:
            '¿Cómo cambia nuestra forma de comunicar cuando pasamos de una sospecha en estudio a un diagnóstico recién confirmado?',
        },
      ],
    },
  ],
}

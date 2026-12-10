import type { ClinicalCase } from '../types/content'

export const ELENA_CASE: ClinicalCase = {
  id: 'elena',
  patientName: 'Elena Morales',
  age: 42,
  tagline: 'Quiero volver a mi aula',
  everydayContext:
    'Profesora de Lengua y Literatura de tercero de bachillerato en Quito. Vive con su hija adolescente, Camila (15 años), y coordina el taller anual de lectura oral de su colegio.',
  outsideHospitalAnchor:
    'Tiene sobre su escritorio las carpetas del proyecto final de lectura de sus treinta y dos estudiantes y teme tener que abandonar su curso de un día para otro.',
  clinicalTheme:
    'Cómo leer un informe de biopsia, distinguir invasión local de diseminación a distancia, integrar biomarcadores en comité y explicar el propósito de cada etapa.',
  communicationChallenge:
    'Acompañar a una persona que busca comprender con claridad para organizar su trabajo y hablar con su hija, sin abrumarla con jerga ni ofrecer falsas promesas.',
  illustrationKey: 'elena',
  illustrationAlt:
    'Ilustración editorial de Elena, profesora de secundaria, sosteniendo una carpeta en su aula iluminada por la luz de la mañana.',
  estimatedTotalMinutes: 22,
  isFeaturedFirstSession: true,
  findings: [
    {
      id: 'elena-nota-ingreso',
      caseId: 'elena',
      code: 'CONS-ELN-01',
      title: 'Nota de primera consulta y contexto personal',
      category: 'consulta',
      evidenceStatus: 'prioridad-humana',
      narrativeDate: 'Martes 12 de mayo · 08:30',
      fictionalAuthor: {
        name: 'Dra. Valeria Cárdenas / Enf. Carmen Loja',
        role: 'Oncología Médica y Enfermería Oncológica',
        service: 'Unidad Docente de Oncología Integral (expediente ficticio)',
      },
      summary:
        'Mujer de 42 años que acude para lectura de biopsia mamaria izquierda tras hallazgo en mamografía y ecografía por nódulo palpable de tres semanas.',
      blocks: [
        {
          label: 'Motivo y contexto fuera del hospital',
          content:
            'Docente de literatura en bachillerato. Vive con su hija Camila (15 años). Expresa que su prioridad inmediata es entender qué decisiones son urgentes esta semana y si podrá cerrar el trimestre escolar con sus estudiantes.',
        },
        {
          label: 'Exploración física inicial',
          content:
            'Buen estado general. En cuadrante superoexterno de mama izquierda se palpa nódulo firme de aproximadamente 1,8 cm, móvil, sin cambios cutáneos. En axila izquierda no se palpan adenopatías aumentadas de tamaño en el examen físico.',
        },
      ],
      termIds: ['linfadenopatia', 'objetivos_cuidado'],
      whatItConfirms: [
        'Buen estado funcional general y lesión clínica localizada al examen físico inicial.',
        'Prioridad vital clara: previsibilidad sobre tiempos laborales y comunicación con su hija adolescente.',
      ],
      whatRemainsOpen: [
        'La palpación axilar normal orienta, pero no sustituye a la ecografía axilar ni al estudio microscópico.',
      ],
    },
    {
      id: 'elena-biopsia-aguja',
      caseId: 'elena',
      code: 'PAT-ELN-02',
      title: 'Informe anatomopatológico · Biopsia por aguja gruesa',
      category: 'patologia',
      evidenceStatus: 'hallazgo-confirmado',
      narrativeDate: 'Viernes 8 de mayo · Recibido en consulta',
      fictionalAuthor: {
        name: 'Dr. Martín Paredes',
        role: 'Médico especialista en Anatomía Patológica',
        service: 'Servicio de Patología · Unidad Docente (expediente ficticio)',
      },
      summary:
        'Estudio microscópico de cuatro cilindros de tejido obtenidos por biopsia por aguja gruesa guiada por ecografía de mama izquierda.',
      blocks: [
        {
          label: 'Descripción microscópica',
          content:
            'En tres de los cuatro cilindros de tejido se identifica proliferación epitelial maligna organizada en nidos y cordones que atraviesan la membrana basal hacia el estroma fibroso, compatible con carcinoma ductal infiltrante.',
        },
        {
          label: 'Graduación en la muestra',
          content:
            'Grado histológico 2 (moderadamente diferenciado). No se observa invasión linfovascular evidente en los cilindros evaluados. Estudio de inmunohistoquímica para receptores hormonales y HER2 en procesamiento al momento de emitir el corte preliminar.',
        },
      ],
      termIds: [
        'biopsia_aguja_gruesa',
        'carcinoma_ductal_infiltrante',
        'grado_histologico',
      ],
      whatItConfirms: [
        'Diagnóstico confirmado de carcinoma ductal infiltrante en la lesión mamaria estudiada.',
        'Grado histológico 2 en los cilindros analizados.',
      ],
      whatRemainsOpen: [
        'Resultado de biomarcadores (receptores de estrógeno, progesterona y HER2).',
        'Extensión completa de la lesión y estado de los ganglios axilares (estadificación).',
      ],
      linkedMicroscopeSlideId: 'elena-biopsia-mama',
    },
    {
      id: 'elena-adenda-biomarcadores',
      caseId: 'elena',
      code: 'PAT-ELN-02B',
      title: 'Adenda de inmunohistoquímica · Biomarcadores tumorales',
      category: 'patologia',
      evidenceStatus: 'hallazgo-confirmado',
      narrativeDate: 'Martes 12 de mayo · 14:15',
      fictionalAuthor: {
        name: 'Dr. Martín Paredes',
        role: 'Anatomía Patológica',
        service: 'Laboratorio de Inmunohistoquímica (expediente ficticio)',
      },
      summary:
        'Caracterización de proteínas receptoras sobre los bloques de parafina de la biopsia mamaria de Elena.',
      blocks: [
        {
          label: 'Panel de biomarcadores',
          content:
            'Receptores de estrógeno (RE): positivo intenso en el 90 % de los núcleos tumorales. Receptores de progesterona (RP): positivo en el 75 % de los núcleos tumorales. Proteína HER2: negativo (puntuación 1+, sin sobreexpresión).',
        },
        {
          label: 'Interpretación biológica para el equipo',
          content:
            'Las células tumorales expresan receptores hormonales que responden a señales endocrinas, sin sobreexpresión de la vía HER2.',
        },
      ],
      termIds: ['inmunofenotipo', 'receptores_hormonales', 'her2'],
      whatItConfirms: [
        'Subtipo biológico con receptores hormonales positivos (RE+/RP+) y HER2 negativo.',
        'Existencia de una diana biológica clara para terapias hormonales dentro del plan integral.',
      ],
      whatRemainsOpen: [
        'Definir junto con cirugía, radioterapia y la propia Elena la secuencia óptima de tratamiento local y sistémico.',
      ],
      linkedMicroscopeSlideId: 'elena-biopsia-mama',
    },
    {
      id: 'elena-ecografia-estadificacion',
      caseId: 'elena',
      code: 'IMG-ELN-03',
      title: 'Ecografía mamaria bilateral y axilar de estadificación clínica',
      category: 'imagen',
      evidenceStatus: 'sospecha-en-estudio',
      narrativeDate: 'Jueves 14 de mayo · 10:00',
      fictionalAuthor: {
        name: 'Dra. Lucía Zambrano',
        role: 'Radiología e Imagen Mamaria',
        service: 'Unidad de Diagnóstico por Imagen (expediente ficticio)',
      },
      summary:
        'Evaluación anatómica local y regional previa a la reunión del comité multidisciplinario.',
      blocks: [
        {
          label: 'Hallazgos en mama y axila',
          content:
            'Lesión única hipoecoica de 18 mm en hora 2 de mama izquierda, sin lesiones adicionales en mama ipsilateral ni contralateral. En región axilar izquierda se observan ganglios axilares de morfología ovalada y cortical fina conservada, sin signos ecográficos sospechosos.',
        },
        {
          label: 'Alcance y límite de la prueba',
          content:
            'Estadio clínico inicial localizado. Nota técnica: la ausencia de sospecha ecográfica en axila reduce la probabilidad de afectación ganglionar macroscópica, pero la confirmación microscópica requiere biopsia de ganglio linfático centinela durante el acto quirúrgico.',
        },
      ],
      termIds: ['ganglio_centinela', 'linfadenopatia'],
      whatItConfirms: [
        'Lesión mamaria única de 18 mm sin otras lesiones visibles en ambas mamas.',
        'Ausencia de adenopatías axilares sospechosas en estudios de imagen.',
      ],
      whatRemainsOpen: [
        'Confirmación patológica microscópica del ganglio linfático centinela y de los márgenes quirúrgicos.',
      ],
    },
    {
      id: 'elena-resumen-comite',
      caseId: 'elena',
      code: 'COM-ELN-04',
      title: 'Síntesis del Comité de Tumores para conversación compartida',
      category: 'comite',
      evidenceStatus: 'hallazgo-confirmado',
      narrativeDate: 'Viernes 15 de mayo · 11:30',
      fictionalAuthor: {
        name: 'Comité Multidisciplinario de Mama',
        role: 'Cirugía, Oncología Médica, Radioterapia, Patología y Enfermería',
        service: 'Unidad Docente de Oncología Integral (expediente ficticio)',
      },
      summary:
        'Propuesta terapéutica coordinada para presentar y acordar con Elena en consulta de seguimiento.',
      blocks: [
        {
          label: 'Propósito de cada componente propuesto',
          content:
            '1) Control local quirúrgico: cirugía conservadora de mama con estudio de márgenes y biopsia de ganglio linfático centinela. 2) Control local complementario: radioterapia externa tras la recuperación quirúrgica para disminuir el riesgo de recaída en el tejido mamario conservado. 3) Control sistémico: terapia hormonal adyuvante orientada por sus receptores hormonales positivos, ajustando cualquier decisión adicional al informe patológico definitivo.',
        },
        {
          label: 'Coordinación con objetivos personales',
          content:
            'Enfermería oncológica coordinará calendario prequirúrgico y horarios posteriores para facilitar que Elena organice con anticipación el cierre de su taller escolar y una conversación acompañada con su hija.',
        },
      ],
      termIds: ['ganglio_centinela', 'receptores_hormonales', 'objetivos_cuidado'],
      whatItConfirms: [
        'Coherencia entre biología tumoral, extensión clínica inicial y propósito de combinar terapias locales y sistémicas.',
      ],
      whatRemainsOpen: [
        'Escuchar las preguntas de Elena, validar sus prioridades familiares y laborales, y revisar la patología quirúrgica definitiva.',
      ],
    },
  ],
  chapters: [
    {
      id: 'consulta',
      number: 1,
      title: '1. Consulta',
      subtitle: 'Escuchar qué está en juego antes de traducir el papel',
      explorationFocus: 'Escucha clínica, lectura inicial de biopsia y preguntas abiertas',
      estimatedMinutes: 6,
      initialFindingIds: ['elena-nota-ingreso', 'elena-biopsia-aguja'],
      steps: [
        {
          type: 'narrative',
          id: 'elena-c1-s1',
          heading: 'Una carpeta de literatura y un sobre doblado',
          sceneContext: 'Consulta externa · Martes 08:30 · Quito (escenario educativo ficticio)',
          unlockFindingIds: ['elena-nota-ingreso', 'elena-biopsia-aguja'],
          highlightFindingId: 'elena-biopsia-aguja',
          exchanges: [
            {
              speaker: 'Nota para ti (estudiante observador)',
              role: 'Acompañas hoy a la Dra. Valeria Cárdenas y a la enfermera Carmen Loja',
              kind: 'mentor-note',
              text: 'Elena tiene 42 años y enseña Lengua y Literatura. Antes de mirar cifras o términos técnicos, observa qué trae consigo a la silla de consulta.',
            },
            {
              speaker: 'Elena Morales',
              role: 'Paciente · Profesora de bachillerato',
              kind: 'patient',
              text: 'Buenos días. Traje el resultado de la biopsia como me pidieron, pero antes de abrirlo necesito preguntarles algo muy concreto. El lunes mis estudiantes de tercero empiezan las exposiciones finales de lectura y en el rectorado me piden firmar hoy el cronograma. ¿Tengo que dejar mi aula mañana mismo?',
            },
            {
              speaker: 'Dra. Valeria Cárdenas',
              role: 'Oncología Médica',
              kind: 'clinician',
              text: 'Gracias por decírnoslo desde el principio, Elena. Saber qué tiene entre manos esta semana nos ayuda a no hablar en el aire. No tiene que abandonar su aula mañana por la mañana: revisemos paso a paso qué dice ya este informe y qué decisiones sí tomaremos en los próximos días.',
            },
          ],
          observerPrompt:
            'Abre el expediente (a la derecha en iPad horizontal, o en el botón «Expediente» arriba en pantallas compactas) para leer el informe de biopsia y tocar cualquier término subrayado.',
        },
        {
          type: 'dialogue',
          id: 'elena-c1-s2',
          situationTitle: 'La palabra que no la dejó dormir',
          contextHint:
            'Elena señala una línea subrayada con lápiz en su copia del informe. Elige cómo intervenir como parte de la conversación educativa y observa el efecto de cada enfoque.',
          patientPrompt: {
            speaker: 'Elena Morales',
            role: 'Paciente',
            text: 'Anoche abrí el sobre cuando mi hija Camila ya se había dormido. Leí «carcinoma ductal infiltrante» y sentí un frío horrible. Si dice infiltrante… ¿significa que ya se regó por todo el cuerpo y cómo le explico algo así a mi hija de quince años?',
          },
          choices: [
            {
              id: 'elena-c1-choice-empatica',
              approachTag: 'Traducir con precisión y dar lugar a su preocupación por Camila y el aula',
              responseText:
                '«Es muy comprensible que esa palabra asuste al leerla a solas, Elena. En patología, “infiltrante” significa que las células salieron del conducto hacia el tejido cercano dentro de la propia mama; no significa por sí solo que esté en otros órganos. Y no tiene que hablar hoy con Camila sin tener antes un mapa claro.»',
              impact: 'abre-conversacion',
              patientReply:
                '«Respiro un poco al entender esa diferencia… Yo pensaba que infiltrante era lo mismo que metástasis. Con Camila somos las dos solas en casa y no quiero ocultarle las cosas, pero tampoco asustarla sin saber cuál es el plan.»',
              mentorFeedback:
                'Excelente intervención: validaste la emoción nocturna, aclaraste una confusión médica frecuentísima («infiltrante» local frente a metástasis a distancia) y recogiste su preocupación maternal sin apresurarla.',
              clinicalPrinciple:
                'Traducir un término anatomopatológico con exactitud reduce el miedo imaginario sin ocultar el diagnóstico confirmado.',
              setsMemory: {
                key: 'elena_foco_visita1',
                value: 'camila_y_aula',
                summary:
                  'En la primera consulta, Elena expresó su deseo de hablar con honestidad pero con calma con su hija Camila (15 años) y proteger el cierre del taller de lectura de sus alumnos.',
              },
            },
            {
              id: 'elena-c1-choice-minimizadora',
              approachTag: 'Tranquilizar rápido prometiendo que todo saldrá bien',
              responseText:
                '«No se angustie por palabras médicas ni le diga nada todavía a su hija; hoy en día estos casos salen muy bien y en poco tiempo todo volverá a ser exactamente igual en su colegio.»',
              impact: 'cierra-conversacion',
              patientReply:
                '«Ya… entiendo que intenta animarme, doctora. Mejor guardo entonces mis otras preguntas para cuando tengan todo decidido.»',
              mentorFeedback:
                'Aunque nace de una buena intención, prometer que «todo saldrá igual» antes de completar el estudio invalida su preocupación real y hace que la paciente guarde silencio sobre sus dudas cotidianas.',
              clinicalPrinciple:
                'El consuelo prematuro suele cerrar la conversación; la calma clínica nace de explicar con honestidad qué sabemos hoy y cuál es el siguiente paso seguro.',
              setsMemory: {
                key: 'elena_foco_visita1',
                value: 'aula_cronograma',
                summary:
                  'En la primera consulta, Elena necesitaba certezas realistas para organizar su aula y hablar en casa sin sentirse minimizada.',
              },
            },
            {
              id: 'elena-c1-choice-tecnica',
              approachTag: 'Responder solo con definiciones histológicas formales',
              responseText:
                '«Significa ruptura de la membrana basal epitelial con invasión del estroma mamario, grado histológico 2. Aún falta la inmunohistoquímica de receptores y la estadificación ganglionar TNM.»',
              impact: 'parcial-tecnico',
              patientReply:
                '«Membrana basal, estroma, TNM… Disculpe, tomo nota, pero sigo sin saber si esto ya pasó a otros órganos o qué le digo esta noche a mi hija.»',
              mentorFeedback:
                'Los datos son técnicamente ciertos, pero sin lenguaje llano ni escucha emocional dejan intacta la pregunta humana que Elena acaba de hacer.',
              clinicalPrinciple:
                'El rigor científico en consulta solo cumple su función cuando se traduce a lo que la persona necesita comprender.',
              setsMemory: {
                key: 'elena_foco_visita1',
                value: 'traduccion_clara',
                summary:
                  'En la primera consulta vimos cuánto valora Elena que cada término técnico se traduzca a consecuencias claras para su vida con Camila y sus alumnos.',
              },
            },
          ],
        },
        {
          type: 'evidence-sorting',
          id: 'elena-c1-s3',
          title: 'Separar lo confirmado de las preguntas pendientes',
          instructions:
            'Consulta el informe «PAT-ELN-02» en el expediente y clasifica cada punto antes de cerrar esta primera visita. Distinguir evidencia actual de preguntas abiertas evita tanto alarmas infundadas como decisiones precipitadas.',
          requiredFindingId: 'elena-biopsia-aguja',
          buckets: [
            {
              id: 'confirmado-hoy',
              label: 'Ya lo confirma el informe hoy',
              description: 'Datos demostrados en los cilindros de biopsia y examen inicial.',
            },
            {
              id: 'pendiente-estudio',
              label: 'Pregunta pendiente por confirmar',
              description: 'Requiere pruebas adicionales o conversación posterior en equipo.',
            },
          ],
          items: [
            {
              id: 'sort-1',
              statement:
                'Las células estudiadas corresponden a un carcinoma ductal infiltrante (atraviesan la pared del conducto mamario).',
              correctBucketId: 'confirmado-hoy',
              explanation:
                'Correcto: la biopsia por aguja gruesa conserva la arquitectura del tejido y confirma infiltración del estroma local.',
            },
            {
              id: 'sort-2',
              statement:
                'Si las células tumorales expresan receptores hormonales (RE/RP) o proteína HER2 para orientar terapias específicas.',
              correctBucketId: 'pendiente-estudio',
              explanation:
                'Exacto: en este primer corte la inmunohistoquímica sigue en procesamiento en el laboratorio de patología.',
            },
            {
              id: 'sort-3',
              statement:
                'El grado histológico observado en los cilindros analizados es intermedio (grado 2).',
              correctBucketId: 'confirmado-hoy',
              explanation:
                'Así es: el patólogo ya evaluó la diferenciación celular en la muestra disponible.',
            },
            {
              id: 'sort-4',
              statement:
                'El estado microscópico definitivo de los ganglios linfáticos axilares y los márgenes completos de la lesión.',
              correctBucketId: 'pendiente-estudio',
              explanation:
                'Muy bien: aunque no se palpan ganglios aumentados, hace falta ecografía axilar y valoración quirúrgica del ganglio centinela.',
            },
          ],
        },
        {
          type: 'closing',
          id: 'elena-c1-close',
          summaryTitle: 'Cierre del Encuentro 1 · Lo que aprendimos en consulta',
          whatWeLearned: [
            'Toda historia clínica empieza fuera del hospital: para Elena, proteger el cierre de trimestre de sus estudiantes y cuidar cómo hablar con su hija Camila.',
            '«Infiltrante» describe que las células cruzaron la frontera microscópica del conducto dentro de la mama; no equivale por sí mismo a metástasis a distancia.',
            'Una buena primera consulta distingue con honestidad qué confirma ya la biopsia y qué datos siguen abiertos antes de proponer el plan completo.',
          ],
          humanTakeaway:
            'Elena sale de la consulta sabiendo que esta semana puede asistir a las presentaciones de sus alumnos mientras completamos los biomarcadores y la ecografía axilar.',
          relatedLessonIds: ['biopsia-informe-patologia', 'comunicacion-centrada-persona'],
          reflectionPrompt:
            '¿Qué diferencia notaste entre dar ánimo rápido y ofrecer claridad honesta cuando Elena preguntó por la palabra «infiltrante»?',
        },
      ],
    },

    {
      id: 'patologia',
      number: 2,
      title: '2. Patología',
      subtitle: 'Mirar el tejido para entender por qué esperamos cada dato',
      explorationFocus: 'Microscopio interactivo, arquitectura tisular y receptores hormonales',
      estimatedMinutes: 6,
      initialFindingIds: [
        'elena-nota-ingreso',
        'elena-biopsia-aguja',
        'elena-adenda-biomarcadores',
      ],
      steps: [
        {
          type: 'narrative',
          id: 'elena-c2-s1',
          heading: 'En la sala de microscopía con Anatomía Patológica',
          sceneContext: 'Servicio de Patología · Martes 14:15 · Lectura docente del caso',
          unlockFindingIds: ['elena-adenda-biomarcadores'],
          highlightFindingId: 'elena-adenda-biomarcadores',
          exchanges: [
            {
              speaker: 'Dr. Martín Paredes',
              role: 'Anatomía Patológica',
              kind: 'clinician',
              text: 'Bienvenido al laboratorio. Acabamos de validar la adenda de inmunohistoquímica de Elena (PAT-ELN-02B). Muchos estudiantes creen que el patólogo solo responde «sí o no hay cáncer», pero en realidad leemos la arquitectura del barrio celular y las señales que mueven a esas células.',
            },
            {
              speaker: 'Nota para ti (estudiante observador)',
              role: 'Conexión entre persona y laboratorio',
              kind: 'mentor-note',
              text: 'Elena esperó varios días este resultado. Explora ahora la lámina didáctica: desplázate, cambia el aumento, revisa al menos tres estructuras anotadas y activa la capa de inmunohistoquímica (RE).',
            },
          ],
        },
        {
          type: 'microscope-mission',
          id: 'elena-c2-s2',
          title: 'Exploración al microscopio · Lámina didáctica de biopsia mamaria',
          instructions:
            'Usa el zoom, arrastra la lámina (o utiliza los botones accesibles de dirección y salto rápido) e inspecciona al menos 3 anotaciones. No olvides alternar entre H&E e Inmunohistoquímica (RE) para ver los receptores hormonales.',
          slideId: 'elena-biopsia-mama',
          minAnnotationsToInspect: 3,
          synthesisQuestion: {
            prompt:
              'Tras explorar la lámina y leer la adenda PAT-ELN-02B, ¿qué aporta esta biopsia al equipo y qué pregunta sigue abierta fuera del microscopio?',
            options: [
              {
                id: 'pat-opt-correct',
                text: 'Confirma carcinoma ductal infiltrante con receptores hormonales positivos (RE+/RP+) y HER2 negativo, pero aún requiere imagen axilar y cirugía para conocer la extensión ganglionar y márgenes completos.',
                isCorrect: true,
                feedback:
                  'Exacto. La biopsia nos da la identidad biológica y confirma invasión local del estroma, pero proviene de pequeños cilindros: la extensión anatómica regional se completa integrando imagen y cirugía (ganglio centinela).',
              },
              {
                id: 'pat-opt-wrong-1',
                text: 'Al ver receptores de estrógeno positivos en los cilindros, ya sabemos el estadio completo en todo el cuerpo sin necesitar imágenes ni revisar ganglios.',
                isCorrect: false,
                feedback:
                  'Revisa la diferencia entre biomarcador y estadificación: los receptores hormonales revelan a qué señales responde la célula, pero no informan cuánto mide toda la lesión ni cómo están los ganglios axilares.',
              },
              {
                id: 'pat-opt-wrong-2',
                text: 'Como el conducto sano de la izquierda conserva su membrana basal, la lesión entera es benigna y no requiere reunión del comité.',
                isCorrect: false,
                feedback:
                  'En una biopsia suelen coexistir estructuras normales vecinas y zonas tumorales. Los nidos del centro-derecha ya atravesaron la membrana basal, lo que confirma infiltración.',
              },
            ],
          },
        },
        {
          type: 'closing',
          id: 'elena-c2-close',
          summaryTitle: 'Cierre del Encuentro 2 · Lo que aporta mirar el tejido',
          whatWeLearned: [
            'La tinción H&E muestra la arquitectura: distingue células contenidas por una membrana basal de nidos que infiltran el estroma.',
            'La inmunohistoquímica identifica proteínas específicas: en Elena, receptores de estrógeno y progesterona positivos (RE+/RP+) sin sobreexpresión HER2.',
            'Ninguna lámina habla sola: confirma el tipo y la biología celular, pero deja abiertas preguntas anatómicas y personales para el comité.',
          ],
          humanTakeaway:
            'Detrás de los días de espera que angustiaron a Elena había un proceso técnico cuidadoso para no decidir a ciegas.',
          relatedLessonIds: ['celula-tejido-invasion', 'biomarcadores-terapias-dirigidas'],
          reflectionPrompt:
            '¿Cómo le explicarías con palabras sencillas a un estudiante de colegio por qué ver tejido completo dice más que mirar células aisladas?',
        },
      ],
    },

    {
      id: 'comite',
      number: 3,
      title: '3. Comité de tumores',
      subtitle: 'Varias especialidades ante la misma historia',
      explorationFocus: 'Razonamiento multidisciplinario y relación entre evidencia y conclusión',
      estimatedMinutes: 5,
      initialFindingIds: [
        'elena-nota-ingreso',
        'elena-biopsia-aguja',
        'elena-adenda-biomarcadores',
        'elena-ecografia-estadificacion',
      ],
      steps: [
        {
          type: 'narrative',
          id: 'elena-c3-s1',
          heading: 'Jueves por la mañana: la mesa multidisciplinaria',
          sceneContext: 'Sala de Comité de Mama · Jueves 11:00 · Cinco especialidades reunidas',
          unlockFindingIds: ['elena-ecografia-estadificacion'],
          highlightFindingId: 'elena-ecografia-estadificacion',
          exchanges: [
            {
              speaker: 'Dr. Esteban Roldán',
              role: 'Cirugía Oncológica',
              kind: 'clinician',
              text: 'La ecografía (IMG-ELN-03) muestra una lesión única de 18 mm y axila sin ganglios sospechosos por imagen. Desde cirugía podemos plantear cirugía conservadora de mama junto con biopsia de ganglio linfático centinela.',
            },
            {
              speaker: 'Dra. Sofía Noboa',
              role: 'Oncología Radioterápica',
              kind: 'clinician',
              text: 'Si realizamos cirugía conservadora, la radioterapia posterior sobre la mama conservada cumple un propósito local claro: reducir el riesgo de que queden células microscópicas y vuelva a aparecer allí.',
            },
            {
              speaker: 'Enf. Carmen Loja',
              role: 'Enfermería Oncológica',
              kind: 'clinician',
              text: 'Y recordemos lo que Elena nos pidió el martes: quiere cerrar la próxima semana las presentaciones de su curso y preparar con calma la conversación con su hija Camila.',
            },
          ],
        },
        {
          type: 'committee',
          id: 'elena-c3-s2',
          title: 'Mesa del Comité · Clasifica y justifica con el expediente',
          instructions:
            'Para cada afirmación del debate, elige primero si corresponde a «Sabemos», «Falta confirmar» o «Debemos conversar con Elena», y selecciona después qué documento del expediente justifica tu conclusión.',
          availableFindingIds: [
            'elena-nota-ingreso',
            'elena-biopsia-aguja',
            'elena-adenda-biomarcadores',
            'elena-ecografia-estadificacion',
          ],
          specialtiesVoices: [
            {
              specialty: 'Patología',
              clinician: 'Dr. Martín Paredes',
              observation: 'CDI grado 2 en cilindros; RE 90 %, RP 75 %, HER2 negativo.',
            },
            {
              specialty: 'Imagen y Cirugía',
              clinician: 'Dra. Zambrano / Dr. Roldán',
              observation: 'Lesión única de 18 mm; axila ecográficamente normal, pendiente ganglio centinela.',
            },
            {
              specialty: 'Oncología Médica y Enfermería',
              clinician: 'Dra. Cárdenas / Enf. Loja',
              observation: 'Candidata a enfoque conservador + terapia endocrina adyuvante, cuidando tiempos escolares y familiares.',
            },
          ],
          statements: [
            {
              id: 'com-st-1',
              statement:
                'El tumor expresa receptores de estrógeno y progesterona sin sobreexpresión de HER2, lo que respalda considerar terapia hormonal dentro del tratamiento sistémico.',
              correctStatus: 'sabemos',
              correctFindingId: 'elena-adenda-biomarcadores',
              feedbackCorrect:
                'Relación exacta: la adenda de inmunohistoquímica (PAT-ELN-02B) demuestra RE 90 %, RP 75 % y HER2 negativo, vinculando directamente el biomarcador con la utilidad de bloquear esa vía hormonal.',
              feedbackWrongStatus: {
                sabemos: '',
                'falta-confirmar':
                  'Este dato ya no está pendiente: el laboratorio de patología ya emitió la adenda de inmunohistoquímica.',
                'conversar-con-elena':
                  'Conversaremos con Elena sobre cómo llevar el tratamiento, pero la presencia biológica de receptores hormonales ya es un hecho confirmado en tejido.',
              },
              feedbackWrongFinding:
                'La clasificación es adecuada, pero fíjate en la evidencia: el documento que demuestra el estado de RE, RP y HER2 es la Adenda de inmunohistoquímica (PAT-ELN-02B), no la nota inicial ni la ecografía.',
            },
            {
              id: 'com-st-2',
              statement:
                'Si existe o no afectación microscópica en el primer ganglio de drenaje axilar y si los bordes quirúrgicos quedan completamente libres.',
              correctStatus: 'falta-confirmar',
              correctFindingId: 'elena-ecografia-estadificacion',
              feedbackCorrect:
                'Muy bien razonado: la ecografía axilar (IMG-ELN-03) es tranquilizadora al no mostrar adenopatías sospechosas, pero explica explícitamente que solo la biopsia del ganglio centinela y el estudio de la pieza quirúrgica confirman ese punto al microscopio.',
              feedbackWrongStatus: {
                sabemos:
                  'Cuidado con dar por confirmado lo que solo sugiere la imagen: una ecografía axilar normal descarta masas visibles, pero no reemplaza el estudio microscópico del ganglio centinela.',
                'falta-confirmar': '',
                'conversar-con-elena':
                  'Se explicará el procedimiento a Elena, pero determinar si hay células microscópicas en el ganglio centinela es un dato biológico pendiente de confirmación patológica.',
              },
              feedbackWrongFinding:
                'Acertaste que falta confirmar, pero el documento del expediente que delimita qué muestra la imagen axilar y por qué aún se requiere ganglio centinela es la Ecografía mamaria y axilar (IMG-ELN-03).',
            },
            {
              id: 'com-st-3',
              statement:
                'Cómo programar la fecha prequirúrgica y qué información necesita Elena para cerrar la semana de presentaciones en su aula y hablar con su hija Camila.',
              correctStatus: 'conversar-con-elena',
              correctFindingId: 'elena-nota-ingreso',
              feedbackCorrect:
                'Excelente criterio clínico y humano: como recoge la Nota de primera consulta (CONS-ELN-01), ningún comité decide a espaldas de la vida real de la paciente cuando no hay una urgencia vital de horas.',
              feedbackWrongStatus: {
                sabemos:
                  'El equipo conoce su contexto por la primera visita, pero no puede decidir unilateralmente cómo organizará Elena su conversación familiar y su cierre escolar.',
                'falta-confirmar':
                  'Más que una prueba de laboratorio pendiente, se trata de una decisión compartida que debemos construir dialogando directamente con Elena.',
                'conversar-con-elena': '',
              },
              feedbackWrongFinding:
                'Exacto, debemos conversarlo con Elena; el documento donde están registradas sus prioridades familiares y docentes es la Nota de primera consulta (CONS-ELN-01).',
            },
            {
              id: 'com-st-4',
              statement:
                'La lesión estudiada atraviesa la membrana basal ductal hacia el estroma mamario y presenta grado histológico 2 en los cilindros analizados.',
              correctStatus: 'sabemos',
              correctFindingId: 'elena-biopsia-aguja',
              feedbackCorrect:
                'Precisión total: ese diagnóstico tisular proviene directamente del Informe anatomopatológico de biopsia por aguja gruesa (PAT-ELN-02).',
              feedbackWrongStatus: {
                sabemos: '',
                'falta-confirmar':
                  'La infiltración del estroma y el grado 2 en los cilindros ya están demostrados en el primer informe anatomopatológico.',
                'conversar-con-elena':
                  'Ya se tradujo en la primera consulta; dentro del comité constituye un hallazgo anatomopatológico confirmado.',
              },
              feedbackWrongFinding:
                'Es un dato que ya sabemos, pero su fuente primaria en el expediente es el Informe de biopsia por aguja gruesa (PAT-ELN-02).',
            },
          ],
        },
        {
          type: 'closing',
          id: 'elena-c3-close',
          summaryTitle: 'Cierre del Encuentro 3 · La fuerza de pensar en equipo',
          whatWeLearned: [
            'Un comité de tumores reúne miradas complementarias para no confundir hallazgo confirmado con suposición.',
            'Una imagen axilar normal disminuye sospecha, pero la estadificación patológica ganglionar requiere estudiar el ganglio centinela.',
            'Las prioridades vitales registradas por consulta y enfermería pesan en la mesa tanto como los milímetros de la ecografía.',
          ],
          humanTakeaway:
            'El equipo sale del comité con una propuesta coherente; ahora empieza el paso decisivo: volver a sentarse frente a Elena.',
          relatedLessonIds: ['estadificacion-preguntas', 'proposito-tratamientos'],
          reflectionPrompt:
            '¿Qué especialidad del comité te llamó más la atención por el tipo de pregunta que aportó a la mesa?',
        },
      ],
    },

    {
      id: 'seguimiento',
      number: 4,
      title: '4. Seguimiento',
      subtitle: 'De vuelta con Elena: trabajo, familia y propósito del plan',
      explorationFocus: 'Memoria de la relación clínica, propósito terapéutico y empatía',
      estimatedMinutes: 5,
      initialFindingIds: [
        'elena-nota-ingreso',
        'elena-biopsia-aguja',
        'elena-adenda-biomarcadores',
        'elena-ecografia-estadificacion',
        'elena-resumen-comite',
      ],
      steps: [
        {
          type: 'narrative',
          id: 'elena-c4-s1',
          heading: 'Viernes por la tarde: la libreta de preguntas de Elena',
          sceneContext: 'Consulta de seguimiento · Viernes 16:00 · Con Dra. Cárdenas y Enf. Loja',
          unlockFindingIds: ['elena-resumen-comite'],
          highlightFindingId: 'elena-resumen-comite',
          exchanges: [
            {
              speaker: 'Enf. Carmen Loja',
              role: 'Enfermería Oncológica',
              kind: 'clinician',
              text: 'Adelante, Elena. ¿Cómo fueron los primeros ensayos con sus estudiantes de tercero?',
            },
            {
              speaker: 'Elena Morales',
              role: 'Paciente',
              kind: 'patient',
              text: 'Hoy los escuché defender sus textos y me hizo mucho bien estar ahí. Traje una libreta pequeña, como cuando preparo mis clases, porque después de pensar toda la semana tengo dos preguntas que me pesan de verdad.',
            },
          ],
        },
        {
          type: 'dialogue',
          id: 'elena-c4-s2',
          situationTitle: 'Explicar por qué se combinan etapas sin abrumar',
          callbackMemoryKey: 'elena_foco_visita1',
          callbackVariants: {
            camila_y_aula:
              'Recordamos lo que nos compartió el martes sobre hablar con honestidad y calma con Camila (15 años) y cerrar las exposiciones de su curso.',
            aula_cronograma:
              'Recordamos su necesidad del martes de contar con fechas realistas para organizar el cronograma de su aula y conversar en casa.',
            traduccion_clara:
              'Recordamos cuánto agradeció el martes traducir cada término médico a consecuencias concretas para su vida diaria con Camila y su colegio.',
          },
          contextHint:
            'Revisa la Síntesis del Comité (COM-ELN-04). Elena pregunta por el sentido del plan y por su vida cotidiana.',
          patientPrompt: {
            speaker: 'Elena Morales',
            role: 'Paciente',
            text: 'Si el cirujano puede retirar el tumor conservando la mama… ¿por qué además me hablan de analizar un ganglio centinela, hacer radioterapia después y tomar tratamiento hormonal? ¿Quiere decir que el caso es más grave de lo que pensaban o que ya no voy a poder volver a dar clases?',
          },
          choices: [
            {
              id: 'elena-c4-choice-proposito',
              approachTag: 'Explicar el propósito de cada pieza y conectar con su aula y Camila',
              responseText:
                '«No significa que haya empeorado, Elena; al contrario, es un plan pensado por capas porque la lesión está localizada. La cirugía retira el tumor visible y revisa el ganglio centinela para confirmar la axila; la radioterapia protege el tejido mamario cercano; y la terapia hormonal bloquea la señal de estrógenos que vimos en su biopsia. Podemos programar los estudios prequirúrgicos tras sus exposiciones del lunes y darle pautas claras para conversar este fin de semana con Camila.»',
              impact: 'abre-conversacion',
              patientReply:
                '«Cuando lo explican por la función de cada paso cobra sentido: retirar lo visible, cuidar la zona y frenar la señal hormonal. Y saber que puedo cerrar las exposiciones el lunes y sentarme tranquila con Camila me devuelve el aire.»',
              mentorFeedback:
                'Magnífico cierre comunicativo: explicaste el tratamiento por su propósito (control local + control regional + control sistémico guiado por biomarcadores), mantuviste espacio honesto para lo que confirmará la cirugía y recuperaste su vínculo con el aula y su hija.',
              clinicalPrinciple:
                'Las personas comprenden mejor un plan multimodal cuando cada etapa se explica por la pregunta biológica que responde y se articula con sus tiempos reales de vida.',
            },
            {
              id: 'elena-c4-choice-protocolo',
              approachTag: 'Apelar a «así es el protocolo estándar» sin explicar el porqué',
              responseText:
                '«Es el protocolo internacional estándar para tumores RE positivos: cirugía conservadora, ganglio centinela, radioterapia adyuvante y hormonoterapia. Es mejor ir paso a paso y pedir licencia larga desde el lunes por si acaso.»',
              impact: 'parcial-tecnico',
              patientReply:
                '«Entiendo que sea un protocolo… pero si pido licencia el lunes sin necesidad dejo a mis alumnos a mitad de evaluación, y todavía no entiendo por qué hacen falta tantas cosas si el tumor mide menos de dos centímetros.»',
              mentorFeedback:
                'Invocar «el protocolo» sin explicar la lógica local frente a sistémica deja viva la sospecha de que le ocultan gravedad, e impone una restricción laboral innecesaria antes siquiera de los estudios prequirúrgicos.',
              clinicalPrinciple:
                'Explicar el propósito detrás de una recomendación convierte la adherencia pasiva en decisión compartida.',
            },
            {
              id: 'elena-c4-choice-garantia',
              approachTag: 'Prometer curación garantizada al 100 % y cero efectos en su rutina',
              responseText:
                '«Se combinan para garantizarle al cien por ciento que nunca volverá y le aseguro que podrá dar todas sus clases sin sentir absolutamente ningún cansancio.»',
              impact: 'cierra-conversacion',
              patientReply:
                '«¿De verdad ningún cansancio? Tengo una colega que recibió radioterapia y sí necesitó organizar sus tardes… Prefiero que me digan con sinceridad qué puedo esperar.»',
              mentorFeedback:
                'En oncología nunca prometemos garantías individuales absolutas ni ausencia total de efectos secundarios. La confianza se quiebra cuando la paciente percibe que endulzamos la realidad.',
              clinicalPrinciple:
                'La empatía rigurosa acompaña con realismo: explica beneficios esperados, reconoce incertidumbres pendientes y anticipa apoyos prácticos para el cansancio.',
            },
          ],
        },
        {
          type: 'closing',
          id: 'elena-c4-close',
          summaryTitle: 'Arco de Elena completado · De la consulta al tejido y de vuelta a la persona',
          whatWeLearned: [
            'Acompañaste el recorrido completo: consulta inicial → microscopio e inmunohistoquímica → comité multidisciplinario → conversación compartida de seguimiento.',
            'Comprendiste cómo cirugía, radioterapia y terapia hormonal cumplen propósitos distintos y complementarios.',
            'Experimentaste cómo recordar lo que importa fuera del hospital (su aula y su hija Camila) transforma una explicación técnica en acompañamiento humano.',
          ],
          humanTakeaway:
            'Elena guarda su libreta con un esquema claro para conversar con Camila el domingo y acompañar a sus alumnos el lunes antes de sus exámenes preoperatorios.',
          relatedLessonIds: [
            'proposito-tratamientos',
            'comunicacion-centrada-persona',
            'seguimiento-supervivencia',
          ],
          reflectionPrompt:
            'Al recorrer los cuatro encuentros de Elena, ¿en qué momento sentiste con más claridad cómo la ciencia sirve para cuidar la vida cotidiana de una persona?',
        },
      ],
    },
  ],
}

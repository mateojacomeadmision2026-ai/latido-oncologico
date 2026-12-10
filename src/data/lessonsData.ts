import type { LearningRouteMeta, Lesson } from '../types/content'

export const LEARNING_ROUTES: LearningRouteMeta[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos del cáncer',
    subtitle: 'De la célula sana al tejido, la invasión local y el entorno tumoral',
    order: 1,
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico y estadificación',
    subtitle: 'Cómo pasamos de un hallazgo o una sospecha a una evidencia confirmada',
    order: 2,
  },
  {
    id: 'tratamiento',
    title: 'Tipos de tratamiento',
    subtitle: 'Entender cada modalidad por su propósito y por las preguntas que guían su uso',
    order: 3,
  },
  {
    id: 'prevencion',
    title: 'Prevención y detección',
    subtitle: 'Factores evitables, vacunación y diferencia entre tamizaje y diagnóstico',
    order: 4,
  },
  {
    id: 'comunicacion',
    title: 'Comunicación y seguimiento',
    subtitle: 'Escucha clínica, cuidados paliativos integrados y vida después del tratamiento',
    order: 5,
  },
]

export const LESSONS: Lesson[] = [
  {
    id: 'celula-tejido-invasion',
    routeId: 'fundamentos',
    title: 'Más de cien enfermedades: célula, frontera tisular y metástasis',
    readingMinutes: 4,
    centralIdea:
      '«Cáncer» no nombra una enfermedad única, sino un amplio conjunto de enfermedades en las que células con alteraciones genéticas se dividen sin responder a los frenos normales y pueden traspasar los límites de su tejido.',
    initialLayer: [
      'En un tejido sano, las células crecen, cumplen su función, reparan daños y mueren de forma ordenada cuando envejecen o acumulan errores.',
      'Cuando se acumulan cambios en los genes que regulan la división y reparación celular, una población de células empieza a multiplicarse fuera de tiempo.',
      'Mientras esas células anormales permanecen encerradas dentro de la capa donde nacieron se habla de lesión «in situ». Si cruzan la membrana basal hacia el tejido vecino hablamos de cáncer «infiltrante» o «invasivo» local; solo cuando viajan por vasos linfáticos o sanguíneos y forman focos en otros órganos hablamos de «metástasis».',
    ],
    deepLayer: {
      heading: 'Profundización · Hiperplasia, displasia, invasión local y tumor primario',
      paragraphs: [
        'Antes de que aparezca un cáncer invasivo, algunos tejidos muestran cambios no cancerosos como hiperplasia (aumento del número de células de aspecto normal) o displasia (alteración en la forma y organización celular), que a veces —no siempre— progresan y por ello requieren vigilancia o tratamiento local.',
        'Un principio fundamental verificado por el NCI es que un tumor metastásico conserva la identidad celular del órgano donde se originó: por ejemplo, si células de un cáncer de mama llegan al hueso, siguen siendo células mamarias y se tratan como cáncer de mama metastásico, no como cáncer primario de hueso.',
      ],
      keyDistinction:
        'Distinción clave: «infiltrante» en una biopsia indica que cruzó la frontera microscópica local (como el conducto en Elena), no que exista metástasis en órganos lejanos.',
    },
    caseExample: {
      caseId: 'elena',
      chapterId: 'consulta',
      title: 'El alivio de Elena al traducir «infiltrante»',
      narrativeBridge:
        'En su primera noche con el sobre abierto, Elena pensó que «carcinoma ductal infiltrante» significaba cáncer extendido por todo el cuerpo. Ver la diferencia entre invasión del estroma local y metástasis a distancia cambió toda la conversación.',
    },
    crossLinkedLessonIds: ['microambiente-ecosistema', 'biopsia-informe-patologia'],
    comprehensionQuestion: {
      prompt:
        'Si un informe anatomopatológico describe un carcinoma que atravesó la membrana basal del conducto hacia el estroma cercano, ¿qué podemos afirmar con precisión?',
      options: [
        {
          id: 'l1-ok',
          text: 'Que existe invasión local del tejido vecino (carácter infiltrante), mientras que saber si hay diseminación regional o a distancia requiere evaluación adicional.',
          isCorrect: true,
          feedback:
            'Exacto: describes exactamente lo que demuestra la lámina sin extrapolar lo que corresponde a la estadificación.',
        },
        {
          id: 'l1-no1',
          text: 'Que ya se han formado metástasis en órganos lejanos a través de la sangre.',
          isCorrect: false,
          feedback:
            'No: atravesar la membrana basal define infiltración local, no metástasis a distancia.',
        },
        {
          id: 'l1-no2',
          text: 'Que se trata únicamente de una hiperplasia benigna sin células cancerosas.',
          isCorrect: false,
          feedback:
            'En la hiperplasia las células conservan aspecto normal y respetan la arquitectura; en un carcinoma infiltrante ya hay malignidad e invasión estromal.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-que-es',
        title: '¿Qué es el cáncer?',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/naturaleza/que-es',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda la definición genética del cáncer, diferencias entre hiperplasia, displasia, lesión in situ, invasión y conservación de identidad del tumor primario en metástasis.',
      },
      {
        id: 'src-who-cancer',
        title: 'Cáncer · Nota descriptiva',
        institution: 'Organización Mundial de la Salud (OMS)',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/cancer',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda la definición general de neoplasias malignas, crecimiento más allá de límites habituales, invasión y metástasis.',
      },
    ],
  },

  {
    id: 'microambiente-ecosistema',
    routeId: 'fundamentos',
    title: 'El tumor y su vecindario: estroma, vasos y sistema inmunitario',
    readingMinutes: 4,
    centralIdea:
      'Un tumor sólido o hematológico no vive aislado: interactúa en tres dimensiones con fibras de sostén, vasos sanguíneos y linfáticos, y células del sistema inmunitario.',
    initialLayer: [
      'Al mirar un tejido bajo el microscopio o en el visor 3D del Laboratorio, alrededor de las células tumorales aparecen fibroblastos, colágeno, pequeños capilares y linfocitos.',
      'Los vasos sanguíneos llevan oxígeno al tejido, pero también permiten que los medicamentos sistémicos lleguen hasta la lesión.',
      'El sistema inmunitario patrulla constantemente los tejidos buscando proteínas alteradas; parte de los tratamientos modernos buscan desbloquear esa vigilancia.',
    ],
    deepLayer: {
      heading: 'Profundización · Por qué el entorno celular cambia el diagnóstico y la terapia',
      paragraphs: [
        'En algunos tumores como el linfoma de Hodgkin clásico, las células malignas (células de Reed-Sternberg) constituyen una pequeña minoría rodeada por un denso infiltrado inflamatorio reactivo atraído por señales químicas.',
        'En tumores sólidos, la reacción fibrosa del estroma modifica la consistencia física de la lesión y la proximidad a vasos linfáticos explica por qué el equipo estudia el primer ganglio de drenaje (ganglio centinela).',
      ],
      keyDistinction:
        'Mirar solo células sueltas pierde las relaciones espaciales con la membrana basal, el estroma y el infiltrado inmune.',
    },
    caseExample: {
      caseId: 'andres',
      chapterId: 'sospecha-y-espera',
      title: 'El ganglio de Andrés: una pequeña minoría de células tumorales en un entorno reactivo',
      narrativeBridge:
        'Andrés comprendió por qué debía esperar una biopsia escisional cuando supo que una aguja fina podía aspirar únicamente linfocitos reactivos del entorno y pasar por alto las células diagnósticas.',
    },
    crossLinkedLessonIds: ['celula-tejido-invasion', 'biomarcadores-terapias-dirigidas'],
    comprehensionQuestion: {
      prompt:
        '¿Por qué estudiar el entorno tisular completo aporta información que no se obtiene mirando células aisladas?',
      options: [
        {
          id: 'l2-ok',
          text: 'Porque permite observar si se respetan las fronteras anatómicas, cómo se organiza la arquitectura del órgano y cómo interactúan vasos e infiltrado inmunitario.',
          isCorrect: true,
          feedback:
            'Muy bien: la arquitectura espacial es decisiva tanto en tumores sólidos como en linfomas.',
        },
        {
          id: 'l2-no1',
          text: 'Porque el estroma siempre está formado exclusivamente por células cancerosas.',
          isCorrect: false,
          feedback:
            'El estroma está compuesto por tejido conectivo, vasos y células no tumorales del propio organismo que reaccionan alrededor de la lesión.',
        },
        {
          id: 'l2-no2',
          text: 'Porque reemplaza por completo la necesidad de hablar con el paciente o hacer estudios de imagen.',
          isCorrect: false,
          feedback:
            'El tejido explica la biología local, pero siempre se integra con la clínica, la imagen y la situación de la persona.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-microambiente',
        title: 'Definición de microambiente tumoral · Diccionario de cáncer del NCI',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/publicaciones/diccionarios/diccionario-cancer/def/microambiente-tumoral',
        consultedAt: '2026-12-10',
        supportsSummary:
          'Respalda la definición del microambiente tumoral como las células normales, moléculas y vasos sanguíneos que rodean al tumor e influyen en su crecimiento y diseminación.',
      },
      {
        id: 'src-nci-inmunoterapia-tme',
        title: 'Inmunoterapia para tratar el cáncer',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/tratamiento/tipos/inmunoterapia',
        consultedAt: '2026-12-10',
        supportsSummary:
          'Respalda la vigilancia inmunitaria, la presencia de linfocitos infiltrantes de tumores (TIL), los mecanismos de evasión tumoral y el principio de los inhibidores de puntos de control inmunitario.',
      },
      {
        id: 'src-nci-ganglio-centinela',
        title: 'Biopsia de ganglio linfático centinela',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/estadificacion/hoja-informativa-ganglio-centinela',
        consultedAt: '2026-12-10',
        supportsSummary:
          'Respalda el drenaje linfático hacia el primer ganglio (ganglio centinela) y su papel en la estadificación.',
      },
    ],
  },

  {
    id: 'biopsia-informe-patologia',
    routeId: 'diagnostico',
    title: 'Qué confirma un informe anatomopatológico y por qué toma días',
    readingMinutes: 5,
    centralIdea:
      'En la gran mayoría de los cánceres, el diagnóstico definitivo no lo da un síntoma ni una sombra en imagen, sino el estudio microscópico y molecular del tejido realizado por Anatomía Patológica.',
    initialLayer: [
      'Un síntoma o una ecografía pueden levantar una sospecha clínica muy valiosa, pero varias enfermedades benignas o infecciosas pueden verse parecidas por fuera.',
      'Cuando se toma una biopsia, el tejido suele fijarse e incluirse en bloques de parafina, cortarse en láminas finísimas y teñirse para conservar cada detalle celular; ese proceso cuidadoso suele tardar varios días.',
      'El informe anatomopatológico reúne descripción macroscópica, descripción microscópica, diagnóstico histológico y, cada vez con mayor frecuencia, pruebas de inmunohistoquímica o biomarcadores.',
    ],
    deepLayer: {
      heading: 'Profundización · Grado tumoral, márgenes y bloques conservados',
      paragraphs: [
        'Según la guía de informes anatomopatológicos del NCI, los bloques en parafina no solo ofrecen mayor nitidez diagnóstica que los cortes rápidos por congelación intraoperatoria, sino que además permiten conservar la muestra para realizar pruebas moleculares adicionales en el futuro.',
        'Cuando se analiza una pieza quirúrgica completa, el patólogo examina también el «margen» (el borde de tejido sano alrededor del tumor extirpado) para verificar si quedó libre de células tumorales.',
      ],
      keyDistinction:
        'Un hallazgo en imagen es una observación anatómica; una sospecha es una hipótesis clínica; el informe anatomopatológico aporta la confirmación tisular.',
    },
    caseExample: {
      caseId: 'elena',
      chapterId: 'patologia',
      title: 'Los dos pasos del informe de Elena (PAT-ELN-02 y 02B)',
      narrativeBridge:
        'Primero los cilindros en H&E confirmaron carcinoma ductal infiltrante grado 2; enseguida la adenda de inmunohistoquímica sobre el mismo bloque reveló receptores hormonales positivos.',
    },
    crossLinkedLessonIds: ['sospecha-confirmacion-linfoma', 'biomarcadores-terapias-dirigidas'],
    comprehensionQuestion: {
      prompt:
        '¿Por qué la preparación habitual de una biopsia definitiva suele tardar varios días antes de entregar el informe completo?',
      options: [
        {
          id: 'l3-ok',
          text: 'Porque fijar el tejido en parafina, cortarlo con precisión y aplicar tinciones e inmunohistoquímica preserva los detalles celulares y moleculares necesarios para un diagnóstico seguro.',
          isCorrect: true,
          feedback:
            'Exacto. Entender esta razón técnica nos ayuda también a explicarle al paciente por qué esperar esos días protege la precisión de su plan.',
        },
        {
          id: 'l3-no1',
          text: 'Porque hay que esperar a que las células se multipliquen dentro del frasco durante una semana.',
          isCorrect: false,
          feedback:
            'Al contrario: el tejido de biopsia se fija inmediatamente para detener cambios y conservar intacta su estructura.',
        },
        {
          id: 'l3-no2',
          text: 'Porque cualquier ecografía ya confirma el diagnóstico definitivo y la biopsia es opcional.',
          isCorrect: false,
          feedback:
            'Como subraya el NCI, el diagnóstico definitivo del cáncer se presenta en el informe anatomopatológico.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-patologia',
        title: 'Informes anatomopatológicos (Hoja informativa)',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/diagnostico/hoja-informativa-informes-de-patologia',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda las secciones del informe anatomopatológico, tiempos de inclusión en parafina frente a congelación, evaluación de márgenes y diagnóstico definitivo.',
      },
    ],
  },

  {
    id: 'estadificacion-preguntas',
    routeId: 'diagnostico',
    title: 'Estadificación: medir la extensión sin confundir grado con estadio',
    readingMinutes: 4,
    centralIdea:
      'Estadificar significa responder con pruebas ordenadas cuánto cáncer hay en el cuerpo y dónde se encuentra, para planificar un tratamiento proporcionado y hablar con honestidad.',
    initialLayer: [
      'Una vez confirmado qué tipo de cáncer es, el equipo necesita saber su extensión anatómica: tamaño o alcance del tumor primario, estado de los ganglios linfáticos regionales y presencia o ausencia de metástasis en otros órganos.',
      'En muchos tumores sólidos se utiliza el sistema TNM (Tumor, Ganglios/Nodes, Metástasis), que suele agruparse en estadios I a IV.',
      'No todos los tipos de cáncer se estadifican igual: los linfomas o tumores cerebrales emplean sistemas propios adaptados a su biología.',
    ],
    deepLayer: {
      heading: 'Profundización · Estadio clínico frente a patológico y permanencia del estadio inicial',
      paragraphs: [
        'En cáncer de mama, por ejemplo, el NCI distingue el estadio clínico pronóstico (basado en examen físico, imagen, biopsia inicial, grado y biomarcadores RE, RP, HER2) del estadio patológico pronóstico (que incorpora el estudio completo del tejido y ganglios extirpados en cirugía).',
        'Un detalle conceptual importante en registros médicos: el cáncer conserva el estadio asignado al diagnóstico inicial como referencia histórica; si cambia con el tiempo, se documenta la nueva evolución sobre esa base.',
      ],
      keyDistinction:
        'El «grado» mira cuánto se parecen las células al tejido normal bajo el microscopio; el «estadio» describe hasta dónde llega la enfermedad en la anatomía.',
    },
    caseExample: {
      caseId: 'elena',
      chapterId: 'comite',
      title: 'La axila de Elena en el Comité de Tumores',
      narrativeBridge:
        'En el comité vimos que una ecografía axilar sin ganglios sospechosos orienta el estadio clínico, pero confirmar microscópicamente la axila requiere estudiar el ganglio centinela.',
    },
    crossLinkedLessonIds: ['biopsia-informe-patologia', 'proposito-tratamientos'],
    comprehensionQuestion: {
      prompt: '¿Cuál es la diferencia correcta entre «grado histológico» y «estadio»?',
      options: [
        {
          id: 'l4-ok',
          text: 'El grado describe el aspecto y diferenciación celular al microscopio; el estadio describe el tamaño y extensión anatómica de la enfermedad en el cuerpo.',
          isCorrect: true,
          feedback:
            'Distinción impecable. Confundir ambos términos es una duda muy común que un buen estudiante ayuda a aclarar.',
        },
        {
          id: 'l4-no1',
          text: 'Son sinónimos exactos: grado 2 significa automáticamente estadio II.',
          isCorrect: false,
          feedback:
            'Un tumor pequeño localizado puede ser grado 2 o 3 y seguir estando en estadio I; miden dimensiones distintas.',
        },
        {
          id: 'l4-no2',
          text: 'El estadio se decide únicamente preguntando cuántos días llevan los síntomas.',
          isCorrect: false,
          feedback:
            'La estadificación integra exploración, imágenes, biopsias y, cuando procede, hallazgos quirúrgicos.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-estadificacion',
        title: 'Estadificación del cáncer',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/estadificacion',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda el propósito de la estadificación, el sistema TNM y cómo se documenta el estadio desde el diagnóstico.',
      },
      {
        id: 'src-nci-mama-estadios',
        title: '¿Qué es el cáncer de mama (seno)? · Estadificación clínica y patológica',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/tipos/seno/que-es-el-cancer-de-mama',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda la integración de TNM, grado, biomarcadores (ER, PR, HER2) y biopsia de ganglio linfático centinela.',
      },
    ],
  },

  {
    id: 'sospecha-confirmacion-linfoma',
    routeId: 'diagnostico',
    title: 'Interpretar datos en conjunto: de un ganglio aumentado al diagnóstico hematológico',
    readingMinutes: 4,
    centralIdea:
      'En hematología oncológica, síntomas, sangre e imágenes se leen como piezas de un mismo rompecabezas para decidir cuándo obtener una biopsia ganglionar capaz de confirmar o descartar un linfoma.',
    initialLayer: [
      'Los ganglios linfáticos forman parte del sistema inmunitario y aumentan de tamaño con mucha frecuencia ante infecciones comunes.',
      'Cuando una adenopatía persiste sin causa infecciosa clara, crece o se acompaña de síntomas generales (como fiebre sin foco o sudoración nocturna intensa), el equipo plantea un estudio ordenado.',
      'Confirmar o descartar un linfoma exige estudiar tejido ganglionar (idealmente mediante biopsia escisional o muestra amplia) junto con inmunofenotipo.',
    ],
    deepLayer: {
      heading: 'Profundización · Linfoma de Hodgkin frente a linfomas no Hodgkin',
      paragraphs: [
        'Los linfomas nacen en linfocitos B o T. El NCI distingue dos grandes familias: el linfoma de Hodgkin (caracterizado por células anormales llamadas de Reed-Sternberg) y un amplio abanico de linfomas no Hodgkin de crecimiento lento o rápido.',
        'Como cada subtipo responde a esquemas terapéuticos diferentes —y muchos tienen altas probabilidades de respuesta incluso cuando afectan varios territorios ganglionares—, nunca se sacrifica la exactitud diagnóstica por la prisa.',
      ],
      keyDistinction:
        'Comunicar bien durante la espera consiste en nombrar la sospecha sin convertirla en sentencia antes del informe patológico.',
    },
    caseExample: {
      caseId: 'andres',
      chapterId: 'sospecha-y-espera',
      title: 'La línea de tiempo de Andrés',
      narrativeBridge:
        'Ordenar en cuatro hitos por qué la ecografía abre la pregunta, la biopsia escisional pone nombre y el PET-TC mide extensión permitió a Andrés sostener diez días difíciles de espera.',
    },
    crossLinkedLessonIds: ['biopsia-informe-patologia', 'comunicacion-centrada-persona'],
    comprehensionQuestion: {
      prompt:
        'Ante un joven con adenopatía supraclavicular persistente y sospecha ecográfica, ¿cuál es la conducta clínica y comunicativa rigurosa?',
      options: [
        {
          id: 'l5-ok',
          text: 'Explicar que existe una sospecha que requiere biopsia ganglionar con inmunofenotipo antes de confirmar diagnóstico o definir tratamiento, acordando fechas claras de seguimiento.',
          isCorrect: true,
          feedback:
            'Exacto: une rigor diagnóstico con respeto por la incertidumbre que vive el paciente.',
        },
        {
          id: 'l5-no1',
          text: 'Iniciar quimioterapia esa misma tarde para ganar días sin esperar la biopsia.',
          isCorrect: false,
          feedback:
            'Iniciar tratamiento sin tejido confirmado puede dañar al paciente y borrar las pistas necesarias para saber qué enfermedad tiene realmente.',
        },
        {
          id: 'l5-no2',
          text: 'Asegurarle que ya tiene confirmado un subtipo específico de linfoma mirando solo el análisis de sangre.',
          isCorrect: false,
          feedback:
            'El hemograma aporta contexto, pero el diagnóstico de linfoma es histológico e inmunofenotípico.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-lnh',
        title: 'Tratamiento del linfoma no Hodgkin (PDQ®) – Versión para pacientes',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/tipos/linfoma/paciente/tratamiento-lnh-adultos-pdq',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda el papel de la biopsia de ganglio linfático (extracción total o parcial) y estudios de estadificación en linfomas.',
      },
      {
        id: 'src-nci-linfoma-def',
        title: '¿Qué es el cáncer? · Sección Linfoma',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/naturaleza/que-es',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda el origen en linfocitos B o T y la distinción entre linfoma de Hodgkin (células de Reed-Sternberg) y linfoma no Hodgkin.',
      },
    ],
  },

  {
    id: 'proposito-tratamientos',
    routeId: 'tratamiento',
    title: 'Tratamientos locales y sistémicos: entenderlos por su propósito',
    readingMinutes: 5,
    centralIdea:
      'En oncología no se elige «un tratamiento fuerte o suave», sino herramientas con propósitos complementarios —controlar una zona precisa, alcanzar células en todo el organismo o aliviar síntomas— guiadas por la biología del tumor y la persona.',
    initialLayer: [
      'Los tratamientos locales, como la cirugía y la radioterapia, actúan directamente sobre una región concreta del cuerpo para extirpar o destruir tejido tumoral localizado o aliviar un síntoma focal.',
      'Los tratamientos sistémicos —quimioterapia, terapia hormonal, terapias dirigidas e inmunoterapia— viajan por el torrente sanguíneo para actuar sobre células cancerosas dondequiera que puedan encontrarse.',
      'A menudo se combinan: por ejemplo, un tratamiento sistémico o radioterapia «adyuvante» después de la cirugía busca reducir el riesgo de que células microscópicas invisibles provoquen una recaída.',
    ],
    deepLayer: {
      heading: 'Profundización · Las preguntas que guían la elección terapéutica',
      paragraphs: [
        'Como señalan la OMS y el NCI, antes de elegir una pauta el equipo define junto con la persona el objetivo principal del tratamiento: buscar la curación, prolongar la vida manteniendo buena función o priorizar el alivio sintomático y el bienestar cotidiano.',
        'La elección considera siempre dos mitades inseparables: las características del tumor (tipo histológico, estadio, biomarcadores) y las características de la persona (estado general de salud, otras enfermedades, red de apoyo y preferencias).',
      ],
      keyDistinction:
        'Combinar cirugía con radioterapia o terapia sistémica no significa que la cirugía «haya fallado»; significa sumar control local y protección sistémica.',
    },
    caseExample: {
      caseId: 'elena',
      chapterId: 'seguimiento',
      title: 'Las tres piezas del plan de Elena',
      narrativeBridge:
        'Elena respiró al comprender que cirugía conservadora (retirar lo visible), radioterapia (proteger la mama conservada) y terapia hormonal (bloquear la señal RE+) cumplían funciones distintas y coherentes.',
    },
    crossLinkedLessonIds: ['biomarcadores-terapias-dirigidas', 'cuidados-paliativos-objetivos'],
    comprehensionQuestion: {
      prompt:
        '¿Qué distingue fundamentalmente a una terapia local (como radioterapia o cirugía) de una terapia sistémica (como quimioterapia, hormonoterapia o inmunoterapia)?',
      options: [
        {
          id: 'l6-ok',
          text: 'La terapia local actúa sobre un área anatómica definida, mientras que la terapia sistémica circula por el organismo para alcanzar células tumorales dentro y fuera del foco inicial.',
          isCorrect: true,
          feedback:
            'Muy claro. Entender esta diferencia geográfica permite explicar con sencillez por qué muchas veces trabajan en equipo.',
        },
        {
          id: 'l6-no1',
          text: 'Las terapias locales solo se usan al inicio y nunca pueden aliviar síntomas.',
          isCorrect: false,
          feedback:
            'Tanto la radioterapia como ciertas cirugías también cumplen con frecuencia un valioso papel paliativo local (por ejemplo, aliviar dolor óseo focal).',
        },
        {
          id: 'l6-no2',
          text: 'Todos los cánceres se tratan exactamente con la misma combinación sin importar el órgano ni la persona.',
          isCorrect: false,
          feedback:
            'Cada tipo y subtipo tumoral requiere un enfoque específico adaptado además a la salud y objetivos del paciente.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-tipos-tratamiento',
        title: 'Tipos de tratamiento del cáncer',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/tratamiento/tipos',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda las categorías terapéuticas (cirugía, radioterapia, quimioterapia, terapia hormonal, terapia dirigida, inmunoterapia) y su finalidad.',
      },
      {
        id: 'src-who-tratamiento',
        title: 'Cáncer · Sección Tratamiento',
        institution: 'Organización Mundial de la Salud (OMS)',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/cancer',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda la definición previa de objetivos terapéuticos y la consideración conjunta del tipo de tumor y de la persona.',
      },
    ],
  },

  {
    id: 'biomarcadores-terapias-dirigidas',
    routeId: 'tratamiento',
    title: 'Biomarcadores tumorales: por qué dos tumores del mismo órgano se tratan distinto',
    readingMinutes: 4,
    centralIdea:
      'Las pruebas de biomarcadores buscan genes, proteínas u otras moléculas del tumor que ayudan a elegir tratamientos capaces de actuar sobre dianas específicas.',
    initialLayer: [
      'Dos personas con cáncer en el mismo órgano pueden tener tumores con motores moleculares muy diferentes.',
      'Medir receptores hormonales (RE, RP), proteínas como HER2 en cáncer de mama o marcadores como CD30 en linfomas permite saber si existe una «cerradura» biológica contra la cual dirigir un tratamiento.',
      'Cuando un biomarcador no está presente, saberlo también protege al paciente: evita administrarle un fármaco que no le aportaría beneficio y sí posibles efectos adversos.',
    ],
    deepLayer: {
      heading: 'Profundización · Biomarcadores del tumor frente a genética hereditaria',
      paragraphs: [
        'El NCI aclara una distinción esencial: las pruebas de biomarcadores para elegir tratamiento estudian cambios adquiridos en las células del propio tumor (mutaciones somáticas o expresión proteica tumoral).',
        'Son distintas de las pruebas genéticas germinales (como estudiar mutaciones heredadas en BRCA1 o BRCA2 en sangre o saliva), cuyo objetivo es conocer si una persona nació con una predisposición hereditaria que también pueda orientar prevención familiar.',
      ],
      keyDistinction:
        'Un biomarcador tumoral describe las características del tumor actual; una prueba genética hereditaria evalúa mutaciones transmitidas de padres a hijos.',
    },
    caseExample: {
      caseId: 'elena',
      chapterId: 'patologia',
      title: 'La capa marrón RE+ en el microscopio de Elena',
      narrativeBridge:
        'Al activar la vista de inmunohistoquímica en la biopsia de Elena, el 90 % de los núcleos tumorales mostraron receptores de estrógeno, mientras HER2 resultó negativo: dos respuestas concretas que guiaron al comité.',
    },
    crossLinkedLessonIds: ['biopsia-informe-patologia', 'proposito-tratamientos'],
    comprehensionQuestion: {
      prompt:
        '¿En qué se diferencia una prueba de biomarcadores del tumor de una prueba genética de riesgo hereditario?',
      options: [
        {
          id: 'l7-ok',
          text: 'La prueba de biomarcadores busca cambios moleculares en el tumor para orientar el tratamiento, mientras que la prueba genética hereditaria busca mutaciones presentes desde el nacimiento que pueden transmitirse en la familia.',
          isCorrect: true,
          feedback:
            'Exacto: es una aclaración oficial clave del NCI que evita muchas confusiones en consulta.',
        },
        {
          id: 'l7-no1',
          text: 'Todo biomarcador positivo significa que los hijos del paciente heredaron el mismo cáncer.',
          isCorrect: false,
          feedback:
            'La mayoría de las alteraciones detectadas en biomarcadores tumorales ocurrieron solo en esas células a lo largo de la vida y no se heredan.',
        },
        {
          id: 'l7-no2',
          text: 'Si un biomarcador como HER2 da negativo, significa que no existe ningún tratamiento posible.',
          isCorrect: false,
          feedback:
            'En absoluto: indica simplemente que no hace falta bloquear HER2 y orienta hacia las vías que sí están activas (como los receptores hormonales en Elena).',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-biomarcadores',
        title: 'Pruebas de biomarcadores para el tratamiento de cáncer',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/tratamiento/tipos/pruebas-de-biomarcadores-tratamiento-cancer',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda el uso de biomarcadores para seleccionar terapias dirigidas o inmunoterapias y la diferencia con pruebas genéticas hereditarias.',
      },
    ],
  },

  {
    id: 'prevencion-tamizaje-diagnostico',
    routeId: 'prevencion',
    title: 'Prevención, tamizaje y diagnóstico temprano: tres eslabones distintos',
    readingMinutes: 5,
    centralIdea:
      'Reducir el impacto del cáncer combina evitar factores de riesgo conocidos, buscar lesiones a tiempo en personas sin síntomas cuando existe evidencia (tamizaje) y evaluar sin demoras a quien ya presenta un signo de alerta.',
    initialLayer: [
      'Según la OMS y el Código Latinoamericano y Caribeño Contra el Cáncer (IARC/OPS), una proporción importante de cánceres puede prevenirse evitando el tabaco y cigarrillos electrónicos, moderando o evitando el alcohol, manteniendo actividad física y alimentación saludable, protegiéndose de la radiación solar intensa y del humo intradomiciliario, y vacunándose contra VPH y hepatitis B.',
      'El «tamizaje» (o cribado) consiste en aplicar pruebas —como detección de VPH en cuello uterino, mamografía o pruebas colorrectales en edades recomendadas— a personas asintomáticas para detectar lesiones precancerosas o tumores iniciales.',
      'El «diagnóstico temprano», en cambio, ocurre cuando alguien ya nota un síntoma (un bulto persistente, sangrado inusual, ganglio que no cede) y accede sin barreras a valoración clínica.',
    ],
    deepLayer: {
      heading: 'Profundización · Por qué no se hace tamizaje de todos los cánceres a toda la población',
      paragraphs: [
        'El NCI y la OMS explican que un programa de tamizaje poblacional solo se recomienda cuando demuestra reducir mortalidad o prevenir cáncer con un balance favorable frente a riesgos como falsos positivos, sobrediagnóstico y procedimientos innecesarios.',
        'Por eso el tamizaje se dirige a grupos definidos por edad y riesgo, mientras que la educación sobre signos de alarma y el acceso oportuno al diagnóstico temprano siguen siendo indispensables a cualquier edad (como ocurrió en Elena, de 42 años, o en Andrés, de 22).',
      ],
      keyDistinction:
        'Tamizaje = buscar en personas sanas sin síntomas dentro de grupos recomendados. Diagnóstico temprano = estudiar con prontitud a quien ya tiene un síntoma.',
    },
    caseExample: {
      caseId: 'elena',
      chapterId: 'consulta',
      title: 'Elena consultó al notar un nódulo nuevo',
      narrativeBridge:
        'Elena no acudió a un tamizaje rutinario asintomático, sino a evaluación diagnóstica temprana tras palpar un nódulo de tres semanas. Distinguir ambos caminos aclara cómo funciona la red sanitaria.',
    },
    crossLinkedLessonIds: ['celula-tejido-invasion', 'biopsia-informe-patologia'],
    comprehensionQuestion: {
      prompt: '¿Cuál de los siguientes ejemplos describe correctamente una prueba de «tamizaje» (cribado)?',
      options: [
        {
          id: 'l8-ok',
          text: 'Realizar una prueba de detección de VPH o una mamografía preventiva en una persona sin síntomas dentro del grupo de edad recomendado.',
          isCorrect: true,
          feedback:
            'Exacto: el tamizaje se dirige a personas asintomáticas en programas con beneficio demostrado, y si aparece una anomalía se pasa a pruebas de confirmación.',
        },
        {
          id: 'l8-no1',
          text: 'Hacer una biopsia de un ganglio de tres centímetros en alguien con sudores nocturnos.',
          isCorrect: false,
          feedback:
            'Cuando ya hay signos y síntomas, hablamos de evaluación diagnóstica, no de tamizaje.',
        },
        {
          id: 'l8-no2',
          text: 'Solicitar tomografías de cuerpo entero cada seis meses a todos los adolescentes sanos.',
          isCorrect: false,
          feedback:
            'Exponer a personas sanas sin indicación genera radiación innecesaria y falsos positivos sin beneficio.',
        },
      ],
    },
    sources: [
      {
        id: 'src-iarc-codigo-lac',
        title: 'Código Latinoamericano y Caribeño Contra el Cáncer (1.ª edición)',
        institution: 'IARC / OMS / Organización Panamericana de la Salud (OPS)',
        url: 'https://cancer-code-lac.iarc.who.int/es/',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda las medidas preventivas basadas en evidencia para América Latina y el Caribe (tabaco, vacunación VPH/VHB, humo en interiores, radiación solar, actividad física y tamizajes recomendados).',
      },
      {
        id: 'src-nci-deteccion-pdq',
        title: 'Aspectos generales de los exámenes de detección del cáncer (PDQ®)',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/deteccion/aspectos-generales-deteccion-paciente-pdq',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda los criterios de utilidad del tamizaje y sus posibles riesgos (falsos positivos y sobrediagnóstico).',
      },
    ],
  },

  {
    id: 'comunicacion-centrada-persona',
    routeId: 'comunicacion',
    title: 'Comunicación en oncología: escuchar cuánto, cómo y qué preocupa hoy',
    readingMinutes: 4,
    centralIdea:
      'Comunicar bien en oncología no es recitar un monólogo impecable, sino explorar qué sabe y qué teme la persona, adaptar el ritmo de la información y decidir juntos.',
    initialLayer: [
      'Cada paciente se acerca a la información de manera distinta: algunas personas necesitan datos detallados y cronogramas (como Andrés), otras buscan traducir palabras clave para cuidar su hogar y trabajo (como Elena), y otras prefieren avanzar paso a paso sin perder su autonomía (como Rosa).',
      'Una frase bienintencionada que promete certezas irreales («no pasa nada, todo seguirá igual») suele cerrar la conversación porque deja sola a la persona con su miedo.',
      'Preguntar primero qué es lo que más preocupa hoy abre espacio para alinear la ciencia con la vida real.',
    ],
    deepLayer: {
      heading: 'Profundización · Incertidumbre honesta y participación familiar',
      paragraphs: [
        'Los resúmenes PDQ® de comunicación del NCI destacan que la mayoría de los pacientes desean información veraz sobre los temas que les conciernen, entregada con sensibilidad y verificando la comprensión.',
        'Cuando participa la familia, el equipo escucha y sostiene a los cuidadores, pero evita «conspiraciones de silencio» que excluyan al paciente capaz de participar en las decisiones sobre su propio cuidado.',
      ],
      keyDistinction:
        'La esperanza clínica sólida no se construye ocultando incertidumbre, sino ofreciendo presencia, claridad y próximos pasos concretos.',
    },
    caseExample: {
      caseId: 'rosa',
      chapterId: 'seguimiento-compartido',
      title: 'Rosa quiere ir poco a poco, pero con su propia voz',
      narrativeBridge:
        'Preferir explicaciones sencillas y graduales no significa ceder las decisiones a otros: Rosa pidió que su hijo escuchara al equipo con ella presente.',
    },
    crossLinkedLessonIds: ['cuidados-paliativos-objetivos', 'seguimiento-supervivencia'],
    comprehensionQuestion: {
      prompt:
        '¿Por qué una frase consoladora rápida como «no se preocupe por nada, seguro todo será fácil» puede perjudicar una consulta oncológica?',
      options: [
        {
          id: 'l9-ok',
          text: 'Porque promete lo que aún no puede garantizarse y transmite involuntariamente que no hay espacio para expresar temores o dudas prácticas reales.',
          isCorrect: true,
          feedback:
            'Exacto. La escucha empática valida la emoción y ofrece claridad honesta en lugar de tapar la preocupación.',
        },
        {
          id: 'l9-no1',
          text: 'Porque en oncología está prohibido hablar con amabilidad.',
          isCorrect: false,
          feedback:
            'La calidez y la amabilidad son esenciales; lo que evitamos son las falsas garantías que silencian al paciente.',
        },
        {
          id: 'l9-no2',
          text: 'Porque siempre debemos entregar toda la bibliografía estadística completa en los primeros cinco minutos.',
          isCorrect: false,
          feedback:
            'Saturar de cifras sin explorar antes qué necesita saber la persona también bloquea la comunicación.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-comunicacion',
        title: 'Comunicación en la atención del cáncer (PDQ®)',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/sobrellevar/adaptacion-al-cancer/comunicacion-pdq',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda los principios de comunicación centrada en el paciente, adaptación a preferencias informativas, toma de decisiones e inclusión familiar.',
      },
    ],
  },

  {
    id: 'cuidados-paliativos-objetivos',
    routeId: 'comunicacion',
    title: 'Cuidados paliativos tempranos y seguimiento a largo plazo',
    readingMinutes: 5,
    centralIdea:
      'Acompañar en oncología abarca todo el continuo vital: integrar cuidados paliativos temprano para aliviar el sufrimiento y organizar planes de seguimiento para quienes finalizan un tratamiento.',
    initialLayer: [
      'La OMS y el NCI subrayan que los cuidados paliativos mejoran la calidad de vida de pacientes y familias afrontando síntomas físicos (como dolor o falta de aire), emocionales, sociales y espirituales desde etapas tempranas, no solo al final de la vida.',
      'Integrar atención paliativa temprano incluso reduce hospitalizaciones innecesarias y ayuda a que el plan respete las prioridades de la persona.',
      'Por otro lado, cuando una persona concluye un tratamiento con intención curativa, la atención no termina: empieza el seguimiento estructurado de supervivencia.',
    ],
    deepLayer: {
      heading: 'Profundización · Del control sintomático al plan de atención del sobreviviente',
      paragraphs: [
        'En enfermedad avanzada (como en Rosa), el trabajo coordinado entre medicina paliativa, oncología, enfermería, psicología y atención comunitaria permite prevenir el dolor con analgesia adecuada y sostener a los cuidadores familiares.',
        'En quienes completan su tratamiento inicial, el NCI recomienda contar con un resumen del tratamiento recibido y un plan de seguimiento periódico para vigilar la recuperación, atender posibles efectos tardíos físicos o emocionales y retomar gradualmente los proyectos de vida.',
      ],
      keyDistinction:
        'Cuidados paliativos ≠ «rendirse». Seguimiento postratamiento ≠ «olvido médico»: ambos son formas activas de cuidado centrado en la persona.',
    },
    caseExample: {
      caseId: 'rosa',
      chapterId: 'escuchar-prioridades',
      title: 'Un domingo sin dolor en la mesa de Rosa',
      narrativeBridge:
        'Ajustar la analgesia matutina, agrupar citas para evitar viajes extenuantes de tres horas y apoyar a su hija Lucía demostró en la práctica qué logran los cuidados paliativos integrados.',
    },
    crossLinkedLessonIds: ['comunicacion-centrada-persona', 'proposito-tratamientos'],
    comprehensionQuestion: {
      prompt:
        'De acuerdo con la OMS y el Instituto Nacional del Cáncer (NCI), ¿cuándo alcanzan mayor eficacia los cuidados paliativos?',
      options: [
        {
          id: 'l10-ok',
          text: 'Cuando se integran en una etapa temprana del curso de la enfermedad, en equipo con el tratamiento oncológico y la atención a la familia.',
          isCorrect: true,
          feedback:
            'Exacto. La evidencia respaldada por la OMS muestra que la atención paliativa temprana mejora la calidad de vida y reduce hospitalizaciones innecesarias.',
        },
        {
          id: 'l10-no1',
          text: 'Únicamente en las últimas cuarenta y ocho horas de vida cuando se suspende toda atención médica.',
          isCorrect: false,
          feedback:
            'Ese es uno de los mitos más extendidos que obstaculiza el alivio oportuno del dolor y otros síntomas.',
        },
        {
          id: 'l10-no2',
          text: 'Solo para síntomas emocionales, ya que no intervienen en el manejo del dolor físico.',
          isCorrect: false,
          feedback:
            'La evaluación y tratamiento experto del dolor físico y otros síntomas corporales es uno de los pilares centrales de los cuidados paliativos.',
        },
      ],
    },
    sources: [
      {
        id: 'src-who-paliativos',
        title: 'Cuidados paliativos · Nota descriptiva',
        institution: 'Organización Mundial de la Salud (OMS)',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/palliative-care',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda la definición integral de cuidados paliativos, beneficio de su integración temprana, apoyo a cuidadores y alivio del dolor como deber ético.',
      },
      {
        id: 'src-nci-paliativos',
        title: 'Cuidados paliativos para la persona con cáncer',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/cancer-avanzado/opciones-de-cuidado/hoja-informativa-cuidados-paliativos',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda que los cuidados paliativos pueden ofrecerse desde el diagnóstico junto a otros tratamientos oncológicos.',
      },
    ],
  },

  {
    id: 'seguimiento-supervivencia',
    routeId: 'comunicacion',
    title: 'Seguimiento y supervivencia: volver a la vida cotidiana con un plan',
    readingMinutes: 4,
    centralIdea:
      'Terminar un tratamiento activo no cierra la relación clínica: un plan de atención de seguimiento orienta las revisiones periódicas, vigila efectos tardíos y acompaña el regreso al trabajo, el estudio y la familia.',
    initialLayer: [
      'Muchas personas sienten a la vez alivio e incertidumbre cuando finalizan cirugía, quimioterapia o radioterapia.',
      'El plan de atención de seguimiento reúne un resumen claro de los tratamientos recibidos, el calendario de controles futuros y los síntomas ante los cuales consultar entre citas.',
      'También abre conversación sobre fatiga residual, bienestar emocional, actividad física segura y reincorporación progresiva a la vida laboral o académica.',
    ],
    deepLayer: {
      heading: 'Profundización · Qué vigila el equipo meses o años después',
      paragraphs: [
        'De acuerdo con el NCI, la frecuencia y tipo de controles dependen del tipo de cáncer, del tratamiento administrado y del estado general de salud de cada persona (no de realizar pruebas indiscriminadas sin indicación).',
        'El seguimiento atiende tanto la detección oportuna de una posible recidiva como el manejo de efectos físicos o emocionales que pueden aparecer meses o años después, trabajando en red con enfermería, atención primaria, rehabilitación y psicooncología.',
      ],
      keyDistinction:
        'Un buen seguimiento da herramientas para retomar autonomía sin vivir atrapado entre exámenes innecesarios.',
    },
    caseExample: {
      caseId: 'elena',
      chapterId: 'seguimiento',
      title: 'Elena vuelve a pensar en su futuro docente',
      narrativeBridge:
        'Comprender que el plan tiene etapas definidas y seguimiento estructurado permitió a Elena visualizar su retorno gradual al aula sin falsas promesas ni abandono.',
    },
    crossLinkedLessonIds: ['comunicacion-centrada-persona', 'cuidados-paliativos-objetivos'],
    comprehensionQuestion: {
      prompt:
        'Según las recomendaciones del NCI, ¿qué dos elementos principales integran el plan de atención para quien termina un tratamiento oncológico?',
      options: [
        {
          id: 'l11-ok',
          text: 'Un resumen escrito del tratamiento recibido y un plan personalizado de revisiones periódicas y cuidado de posibles efectos físicos o emocionales.',
          isCorrect: true,
          feedback:
            'Exacto. Contar con ambos documentos ayuda a la persona y a todos sus médicos a coordinar el cuidado futuro.',
        },
        {
          id: 'l11-no1',
          text: 'El alta definitiva inmediata sin necesidad de ningún control posterior.',
          isCorrect: false,
          feedback:
            'Todas las personas que completan tratamiento contra el cáncer se benefician de un seguimiento periódico adaptado a su caso.',
        },
        {
          id: 'l11-no2',
          text: 'Repetir exactamente las mismas tomografías cada quince días en todos los tipos de cáncer por igual.',
          isCorrect: false,
          feedback:
            'El calendario y las pruebas se adaptan al tipo específico de cáncer, tratamiento recibido y síntomas.',
        },
      ],
    },
    sources: [
      {
        id: 'src-nci-seguimiento',
        title: 'Atención médica de seguimiento después del tratamiento del cáncer',
        institution: 'Instituto Nacional del Cáncer (NCI)',
        url: 'https://www.cancer.gov/espanol/cancer/sobrellevar/supervivencia/cuidados-de-seguimiento',
        consultedAt: '2026-12-09',
        supportsSummary:
          'Respalda el contenido del resumen del tratamiento, el plan de atención del sobreviviente, la vigilancia de efectos tardíos y las preguntas clave en seguimiento.',
      },
    ],
  },
]

export const LESSONS_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((l) => [l.id, l])
)

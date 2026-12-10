import type { VocationScenario, VocationSpecialty } from '../types/content'

export const VOCATION_SPECIALTIES: VocationSpecialty[] = [
  {
    id: 'oncologia-medica',
    name: 'Oncología médica',
    pathwayCategory: 'medicina',
    baseProfessionLabel: 'Carrera de Medicina + especialidad en Oncología Médica',
    teamRoleSummary:
      'Coordina con frecuencia el hilo longitudinal de los tumores sólidos y planifica terapias sistémicas (quimioterapia, hormonoterapia, terapias dirigidas, inmunoterapia).',
    everydayWork:
      'Consultas de diagnóstico y seguimiento, comités de tumores, ajuste de tratamientos sistémicos y diálogo continuo sobre objetivos vitales.',
    whoMightLoveIt:
      'Quienes disfrutan unir biología molecular cambiante con relaciones humanas largas y conversaciones profundas.',
  },
  {
    id: 'radioterapia',
    name: 'Oncología radioterápica (Radioterapia)',
    pathwayCategory: 'medicina',
    baseProfessionLabel:
      'Carrera de Medicina + especialidad en Oncología Radioterápica (en trabajo directo con Física Médica y Tecnólogos en Radioterapia)',
    teamRoleSummary:
      'Diseña tratamientos locales de alta precisión espacial con radiación ionizante para curar, reducir riesgo de recaída local o aliviar síntomas focales como el dolor.',
    everydayWork:
      'Delimitación anatómica en imágenes 3D (TC/RM), cálculo dosimétrico junto a físicos médicos y seguimiento clínico durante las sesiones.',
    whoMightLoveIt:
      'Quienes sienten fascinación por la anatomía tridimensional, la imagen médica, la tecnología física y el trato clínico directo.',
  },
  {
    id: 'cirugia-oncologica',
    name: 'Cirugía oncológica',
    pathwayCategory: 'medicina',
    baseProfessionLabel:
      'Carrera de Medicina + Cirugía General / Ginecología / especialidades quirúrgicas con formación oncológica',
    teamRoleSummary:
      'Obtiene biopsias clave, extirpa tumores primarios buscando márgenes seguros y preservar función, y evalúa ganglios regionales como el ganglio centinela.',
    everydayWork:
      'Quirófano, planificación anatómica preoperatoria, comité multidisciplinario y acompañamiento de la recuperación quirúrgica.',
    whoMightLoveIt:
      'Quienes combinan destreza espacial y toma de decisiones prácticas con el deseo de conservar función y calidad de vida.',
  },
  {
    id: 'hematologia-oncologica',
    name: 'Hematología oncológica',
    pathwayCategory: 'medicina',
    baseProfessionLabel: 'Carrera de Medicina + especialidad en Hematología y Hemoterapia',
    teamRoleSummary:
      'Diagnostica y trata cánceres de la sangre, médula ósea y sistema linfático (linfomas, leucemias, mieloma múltiple), integrando clínica y laboratorio.',
    everydayWork:
      'Consulta hematológica, lectura conjunta de frotis, médula ósea, inmunofenotipo y manejo integral de terapias sistémicas o trasplante.',
    whoMightLoveIt:
      'Quienes aman el razonamiento diagnóstico fino donde el laboratorio y la cama del paciente están unidos.',
  },
  {
    id: 'patologia',
    name: 'Anatomía patológica (Patología)',
    pathwayCategory: 'medicina',
    baseProfessionLabel:
      'Carrera de Medicina + especialidad en Anatomía Patológica (junto a profesionales de Laboratorio Clínico / Histotecnología)',
    teamRoleSummary:
      'Establece el diagnóstico definitivo examinando tejidos y células al microscopio e interpretando biomarcadores e inmunohistoquímica.',
    everydayWork:
      'Microscopía óptica y digital, correlación morfológica-molecular y voz central en todos los comités de tumores.',
    whoMightLoveIt:
      'Mentes observadoras y rigurosas que disfrutan descubrir en la arquitectura celular la respuesta que guía a todo el equipo.',
  },
  {
    id: 'enfermeria-oncologica',
    name: 'Enfermería oncológica',
    pathwayCategory: 'otra-profesion-salud',
    baseProfessionLabel:
      'Otra profesión de ciencias de la salud: Licenciatura en Enfermería + posgrado/especialidad en Enfermería Oncológica',
    teamRoleSummary:
      'Pilar clínico y humano desde la profesión de Enfermería: educa al paciente y su familia, administra y vigila terapias de forma segura, detecta síntomas temprano y coordina continuidad del cuidado.',
    everydayWork:
      'Hospital de día, consulta de educación terapéutica, navegación de pacientes, seguimiento telefónico y cuidado directo.',
    whoMightLoveIt:
      'Quienes buscan cercanía cotidiana con las personas, autonomía clínica en el cuidado, educación para la salud y coordinación real.',
  },
  {
    id: 'psicooncologia',
    name: 'Psicooncología',
    pathwayCategory: 'otra-profesion-salud',
    baseProfessionLabel:
      'Otra profesión de ciencias de la salud: Psicología Clínica / de la Salud + especialización en Psicooncología',
    teamRoleSummary:
      'Integrante del equipo desde la Psicología: acompaña el impacto emocional del diagnóstico, la incertidumbre, la comunicación familiar (como hablar con hijos) y previene el agotamiento del cuidador.',
    everydayWork:
      'Intervención individual y familiar en consulta o sala, apoyo en malas noticias y formación comunicativa del propio equipo.',
    whoMightLoveIt:
      'Quienes desean dedicarse a la oncología desde la psicología, la escucha clínica estructurada y el cuidado de los vínculos.',
  },
  {
    id: 'cuidados-paliativos',
    name: 'Cuidados paliativos',
    pathwayCategory: 'interdisciplinaria',
    baseProfessionLabel:
      'Campo interdisciplinario: Medicina Paliativa, Enfermería Paliativa, Psicología y Trabajo Social Sanitario',
    teamRoleSummary:
      'Previene y alivia el dolor y el sufrimiento físico, psicosocial y espiritual desde etapas tempranas, alineando la atención con lo que más importa a la persona y su familia.',
    everydayWork:
      'Consultas conjuntas, control experto de síntomas, reuniones familiares de objetivos del cuidado y coordinación con atención domiciliaria.',
    whoMightLoveIt:
      'Quienes entienden la ciencia médica como servicio directo a la dignidad, el alivio del dolor y la biografía de cada persona.',
  },
]

export const VOCATION_SCENARIOS: VocationScenario[] = [
  {
    id: 'escenario-elena',
    title: 'Situación 1 · Elena (42 años): lesión mamaria localizada y un trimestre por cerrar',
    relatedCaseId: 'elena',
    contextSummary:
      'Profesora de bachillerato con carcinoma ductal infiltrante de 18 mm, receptores hormonales positivos (RE+/RP+), HER2 negativo y axila sin ganglios sospechosos en ecografía.',
    patientVoice:
      '«Quiero entender por qué me proponen varios pasos y cómo organizarme con mi hija Camila y mis estudiantes.»',
    perspectives: [
      {
        specialtyId: 'patologia',
        keyQuestion:
          '¿Las células atraviesan la membrana basal, cuál es su grado y qué receptores expresan (RE, RP, HER2)?',
        keyDecisionOrContribution:
          'Confirmar invasión estromal y documentar RE 90 % / RP 75 % / HER2 negativo para que el equipo no trate a ciegas.',
        coordinatesWith: 'Cirugía (posterior estudio de márgenes y ganglio centinela) y Oncología Médica.',
      },
      {
        specialtyId: 'cirugia-oncologica',
        keyQuestion:
          '¿Podemos retirar la lesión con márgenes limpios conservando la mama y verificar el primer ganglio de drenaje?',
        keyDecisionOrContribution:
          'Proponer cirugía conservadora más biopsia de ganglio linfático centinela para evitar vaciamiento axilar innecesario.',
        coordinatesWith: 'Radioterapia, Patología y Enfermería prequirúrgica.',
      },
      {
        specialtyId: 'radioterapia',
        keyQuestion:
          '¿Cómo proteger el tejido mamario conservado tras la cirugía sin dañar corazón ni pulmón subyacentes?',
        keyDecisionOrContribution:
          'Planificar radioterapia adyuvante local una vez cicatrizada la cirugía para reducir riesgo de recaída en la mama.',
        coordinatesWith: 'Cirugía Oncológica, Física Médica y Oncología Médica.',
      },
      {
        specialtyId: 'oncologia-medica',
        keyQuestion:
          '¿Qué tratamiento sistémico reduce el riesgo de recaída aprovechando que el tumor depende de estrógenos?',
        keyDecisionOrContribution:
          'Integrar terapia hormonal adyuvante y valorar el informe quirúrgico final antes de indicar cualquier otro fármaco.',
        coordinatesWith: 'Todo el comité de mama y seguimiento longitudinal con Elena.',
      },
      {
        specialtyId: 'enfermeria-oncologica',
        keyQuestion:
          '¿Qué dudas prácticas tiene hoy Elena sobre cuidados del brazo, calendario escolar y efectos esperables?',
        keyDecisionOrContribution:
          'Educación preoperatoria clara, ordenamiento de citas tras sus exposiciones del lunes y canal directo de contacto.',
        coordinatesWith: 'Cirugía, Oncología Médica y la propia Elena.',
      },
      {
        specialtyId: 'psicooncologia',
        keyQuestion:
          '¿Cómo apoyar a Elena para conversar con su hija adolescente Camila con honestidad y sin desbordarse?',
        keyDecisionOrContribution:
          'Brindar pautas concretas de comunicación materno-filial adaptadas a una joven de 15 años.',
        coordinatesWith: 'Enfermería y Oncología Médica.',
      },
      {
        specialtyId: 'hematologia-oncologica',
        keyQuestion:
          '¿Existe alguna alteración hematológica basal en sus análisis preoperatorios que requiera estudio específico?',
        keyDecisionOrContribution:
          'En un tumor sólido mamario sin alteraciones sanguíneas no interviene de rutina, salvo interconsulta por citopenias o trombosis.',
        coordinatesWith: 'Oncología Médica cuando aparece una consulta hematológica.',
      },
      {
        specialtyId: 'cuidados-paliativos',
        keyQuestion:
          '¿Hay dolor mal controlado o sufrimiento complejo que requiera soporte especializado temprano?',
        keyDecisionOrContribution:
          'En enfermedad temprana localizada con síntomas leves el soporte inicial lo lleva el equipo tratante, manteniendo puertas abiertas si surge dolor persistente.',
        coordinatesWith: 'Oncología Médica y Enfermería.',
      },
    ],
  },
  {
    id: 'escenario-andres',
    title: 'Situación 2 · Andrés (22 años): adenopatía supraclavicular, incertidumbre y confirmación',
    relatedCaseId: 'andres',
    contextSummary:
      'Estudiante universitario que trabaja medio tiempo, evaluado por ganglio supraclavicular y sudores nocturnos hasta confirmar linfoma de Hodgkin clásico CD30+.',
    patientVoice:
      '«Necesito entender la lógica de cada prueba y saber qué hago con mi semestre y mi trabajo.»',
    perspectives: [
      {
        specialtyId: 'hematologia-oncologica',
        keyQuestion:
          '¿Qué subtipo exacto de linfoma explica el cuadro y cuál es su extensión ganglionar para diseñar el esquema sistémico?',
        keyDecisionOrContribution:
          'Liderar el proceso diagnóstico sin apresurar tratamientos antes del tejido, solicitar PET-TC y coordinar el plan hematológico.',
        coordinatesWith: 'Patología, Cirugía, Radioterapia y Enfermería.',
      },
      {
        specialtyId: 'cirugia-oncologica',
        keyQuestion:
          '¿Cuál es el ganglio más accesible y representativo para extraer íntegro con mínima molestia ambulatoria?',
        keyDecisionOrContribution:
          'Realizar biopsia ganglionar escisional en lugar de punción fina para entregar arquitectura completa a Patología.',
        coordinatesWith: 'Hematología y Anatomía Patológica.',
      },
      {
        specialtyId: 'patologia',
        keyQuestion:
          '¿Se trata de hiperplasia reactiva, infección o linfoma, y qué inmunofenotipo presentan las células atípicas?',
        keyDecisionOrContribution:
          'Identificar células tipo Reed-Sternberg CD30+/CD15+ sobre fondo reactivo y confirmar linfoma de Hodgkin clásico.',
        coordinatesWith: 'Hematología Oncológica.',
      },
      {
        specialtyId: 'psicooncologia',
        keyQuestion:
          '¿Cómo transformar la hipervigilancia nocturna de Andrés en herramientas de afrontamiento durante la espera y el inicio del plan?',
        keyDecisionOrContribution:
          'Acompañar el impacto del diagnóstico en un adulto joven y prevenir decisiones impulsivas como abandonar sus estudios por pánico.',
        coordinatesWith: 'Hematología, Enfermería y Trabajo Social.',
      },
      {
        specialtyId: 'enfermeria-oncologica',
        keyQuestion:
          '¿Comprende Andrés cómo será su día en hospital de día, qué síntomas vigilar en casa y cómo cuidar su acceso venoso?',
        keyDecisionOrContribution:
          'Guía práctica de autocuidado, prevención de infecciones y coordinación de horarios compatibles con su vida.',
        coordinatesWith: 'Hematología y Farmacia Oncológica.',
      },
      {
        specialtyId: 'radioterapia',
        keyQuestion:
          'Según el estadio y la respuesta en PET-TC, ¿aportará beneficio consolidar localmente algún territorio ganglionar?',
        keyDecisionOrContribution:
          'Valorar en comité hematológico si se requiere o puede omitirse radioterapia sobre campo implicado.',
        coordinatesWith: 'Hematología Oncológica.',
      },
      {
        specialtyId: 'oncologia-medica',
        keyQuestion:
          '¿Corresponde a un tumor sólido epitelial/mesenquimal o a una neoplasia linfoide?',
        keyDecisionOrContribution:
          'Al confirmarse estirpe linfoide, el liderazgo terapéutico corresponde a Hematología Oncológica (en algunos centros trabajan en unidades integradas).',
        coordinatesWith: 'Hematología y Patología si inicialmente entró por consulta de diagnóstico rápido.',
      },
      {
        specialtyId: 'cuidados-paliativos',
        keyQuestion:
          '¿Existen síntomas sistémicos intensos (prurito, dolor, insomnio) que requieran alivio paralelo mientras inicia su tratamiento?',
        keyDecisionOrContribution:
          'Apoyar el control sintomático cuando los síntomas generales comprometen el descanso.',
        coordinatesWith: 'Hematología y Enfermería.',
      },
    ],
  },
  {
    id: 'escenario-rosa',
    title: 'Situación 3 · Rosa (67 años): cáncer avanzado, viajes difíciles y voz propia en casa',
    relatedCaseId: 'rosa',
    contextSummary:
      'Vive a noventa minutos del hospital con su hija Lucía. Presenta dolor lumbar matutino, fatiga por traslados frecuentes y deseo firme de priorizar días tranquilos en su hogar.',
    patientVoice:
      '«Quiero ir poquito a poco, despertar sin dolor y seguir decidiendo yo cómo vivir mis días en casa.»',
    perspectives: [
      {
        specialtyId: 'cuidados-paliativos',
        keyQuestion:
          '¿Qué síntomas impiden hoy a Rosa vivir sus mañanas como desea y qué carga soporta su hija cuidadora?',
        keyDecisionOrContribution:
          'Ajustar analgesia oral preventiva, clarificar objetivos del cuidado y coordinar soporte comunitario/domiciliario.',
        coordinatesWith: 'Oncología Médica, Enfermería, Psicooncología y Atención Primaria.',
      },
      {
        specialtyId: 'oncologia-medica',
        keyQuestion:
          '¿El esquema sistémico actual aporta más control y bienestar que fatiga y visitas hospitalarias para Rosa?',
        keyDecisionOrContribution:
          'Adecuar intensidad y calendario terapéutico a los objetivos de calidad de vida acordados con Rosa.',
        coordinatesWith: 'Cuidados Paliativos y Enfermería.',
      },
      {
        specialtyId: 'enfermeria-oncologica',
        keyQuestion:
          '¿Cómo simplificar la toma de medicamentos en casa y ahorrarle viajes de tres horas que la dejan agotada?',
        keyDecisionOrContribution:
          'Diseñar tabla horaria legible, unificar extracciones y realizar seguimiento telefónico semanal.',
        coordinatesWith: 'Cuidados Paliativos, Lucía y centro de salud del valle.',
      },
      {
        specialtyId: 'psicooncologia',
        keyQuestion:
          '¿Cómo aliviar la culpa y agotamiento de Lucía y facilitar una conversación serena con el hermano que vive lejos?',
        keyDecisionOrContribution:
          'Sostener emocionalmente a la cuidadora y cofacilitar la reunión familiar manteniendo la voz de Rosa en el centro.',
        coordinatesWith: 'Cuidados Paliativos y Trabajo Social.',
      },
      {
        specialtyId: 'radioterapia',
        keyQuestion:
          'Si el dolor lumbar proviene de un foco localizado que molesta al moverse, ¿podría la radioterapia paliativa contribuir a aliviarlo?',
        keyDecisionOrContribution:
          'Valorar radioterapia paliativa dirigida (en pocas sesiones cuando resulte apropiado) para aliviar focos locales de dolor y proteger la comodidad en casa.',
        coordinatesWith: 'Cuidados Paliativos y Oncología Médica.',
      },
      {
        specialtyId: 'cirugia-oncologica',
        keyQuestion:
          '¿Existe alguna complicación mecánica aguda (como obstrucción) donde un procedimiento mínimo alivie síntomas, o conviene evitar cirugías gravosas?',
        keyDecisionOrContribution:
          'Intervenir solo si un procedimiento puntual alivia sufrimiento real y está alineado con las prioridades de Rosa.',
        coordinatesWith: 'Oncología Médica y Cuidados Paliativos.',
      },
      {
        specialtyId: 'patologia',
        keyQuestion:
          '¿Hay material previo archivado en parafina si se requiere consultar un biomarcador sin someter a Rosa a otra biopsia invasiva?',
        keyDecisionOrContribution:
          'Reutilizar bloques tisulares previos cuando se necesita información molecular evitando procedimientos repetidos.',
        coordinatesWith: 'Oncología Médica.',
      },
      {
        specialtyId: 'hematologia-oncologica',
        keyQuestion:
          '¿Presenta anemia sintomática o trombosis asociada que requiera recomendación de soporte?',
        keyDecisionOrContribution:
          'Asesorar en complicaciones hematológicas puntuales si contribuyen a su fatiga.',
        coordinatesWith: 'Oncología Médica y Cuidados Paliativos.',
      },
    ],
  },
]

export const VOCATION_REFLECTION_PROMPTS: string[] = [
  '¿En qué momento de los casos te sentiste más cerca de quien conversa en el consultorio y en cuál más cerca de quien busca pistas en el tejido o las imágenes?',
  'Al comparar las ocho profesiones y especialidades, ¿qué tipo de pregunta diaria te gustaría ayudar a responder en un equipo oncológico?',
  '¿Qué descubriste sobre el papel de profesionales que integran el equipo desde carreras distintas a Medicina, como Enfermería Oncológica o Psicooncología?',
  '¿Cómo imaginas manejar tus propias emociones ante la incertidumbre o ante una enfermedad avanzada sin perder la escucha hacia la persona?',
]

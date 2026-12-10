import type { ClinicalCase } from '../types/content'

export const ROSA_CASE: ClinicalCase = {
  id: 'rosa',
  patientName: 'Rosa Guamán',
  age: 67,
  tagline: 'Lo que más me importa hoy',
  everydayContext:
    'Vive en una parroquia del valle a noventa minutos en autobús del hospital, junto a su hija Lucía. Cuida su pequeño huerto de plantas aromáticas y reúne a sus nietos los domingos.',
  outsideHospitalAnchor:
    'Prefiere recibir la información paso a paso, se agota muchísimo con los viajes largos a la ciudad y quiere seguir decidiendo cómo vivir sus mañanas en casa.',
  clinicalTheme:
    'Cuidados paliativos integrados, definición compartida de objetivos del cuidado, apoyo a la familia cuidadora y reducción de barreras de traslado.',
  communicationChallenge:
    'Escuchar a una paciente que prefiere ir poco a poco, sostener a una hija agotada que teme «rendirse» y aclarar qué significan de verdad los cuidados paliativos.',
  illustrationKey: 'rosa',
  illustrationAlt:
    'Ilustración editorial de Rosa tomando una infusión caliente junto a su ventana con plantas, acompañada con serenidad por su hija adulta.',
  estimatedTotalMinutes: 14,
  findings: [
    {
      id: 'rosa-historia-integral',
      caseId: 'rosa',
      code: 'ONC-ROS-01',
      title: 'Resumen oncológico y barreras de traslado a consulta',
      category: 'consulta',
      evidenceStatus: 'hallazgo-confirmado',
      narrativeDate: 'Martes 18 de agosto · 10:00',
      fictionalAuthor: {
        name: 'Dra. Valeria Cárdenas / Dra. Irene Tapia',
        role: 'Oncología Médica y Cuidados Paliativos',
        service: 'Consulta Conjunta · Unidad Docente (expediente ficticio)',
      },
      summary:
        'Mujer de 67 años en seguimiento por adenocarcinoma de colon avanzado (estadio IV), que acude acompañada por su hija Lucía tras faltar a un control intermedio por fatiga y dificultad de transporte.',
      blocks: [
        {
          label: 'Situación clínica actual',
          content:
            'Enfermedad avanzada conocida bajo tratamiento sistémico de control. En las últimas tres semanas presenta dolor lumbar moderado al despertar, fatiga acumulada y disminución del apetito. El viaje de ida y vuelta desde su parroquia toma más de tres horas y la deja en cama dos días.',
        },
        {
          label: 'Preferencia de comunicación y red familiar',
          content:
            'Rosa pide explícitamente conversar con calma, sin listas abrumadoras de cifras, pero manteniendo su voz en cada decisión cotidiana. Su hija Lucía es cuidadora principal, duerme poco y expresa temor a equivocarse con los medicamentos en casa.',
        },
      ],
      termIds: ['cuidados_paliativos', 'objetivos_cuidado'],
      whatItConfirms: [
        'Necesidad prioritaria de control temprano del dolor matutino, ajuste de carga de traslados y soporte a la cuidadora.',
      ],
      whatRemainsOpen: [
        'Acordar con Rosa y Lucía qué objetivos cotidianos guían esta etapa y cómo coordinar el seguimiento con atención domiciliaria/telefónica.',
      ],
    },
    {
      id: 'rosa-plan-paliativo',
      caseId: 'rosa',
      code: 'PAL-ROS-02',
      title: 'Acuerdo de objetivos del cuidado y coordinación del equipo',
      category: 'cuidados',
      evidenceStatus: 'prioridad-humana',
      narrativeDate: 'Martes 18 de agosto · 11:10',
      fictionalAuthor: {
        name: 'Dra. Irene Tapia / Enf. Carmen Loja / Lic. Daniela Vega',
        role: 'Cuidados Paliativos, Enfermería y Psicooncología',
        service: 'Equipo Integrado de Soporte (expediente ficticio)',
      },
      summary:
        'Plan centrado en la persona para alivio sintomático, simplificación de citas presenciales y apoyo familiar.',
      blocks: [
        {
          label: 'Acciones coordinadas acordadas',
          content:
            '1) Ajuste de esquema analgésico oral con horario sencillo escrito en letra grande para despertar sin dolor. 2) Unificación de análisis y consulta presencial en una sola mañana mensual, complementada con llamada semanal de Enfermería Oncológica y enlace con centro de salud cercano. 3) Espacio breve de orientación y alivio de sobrecarga para su hija Lucía con Psicooncología.',
        },
      ],
      termIds: ['cuidados_paliativos', 'objetivos_cuidado'],
      whatItConfirms: [
        'Los cuidados paliativos trabajan junto a Oncología Médica para proteger calidad de vida, autonomía y bienestar familiar.',
      ],
      whatRemainsOpen: [
        'Evaluar en dos semanas si el dolor matutino cedió y si Rosa pudo retomar sus domingos en familia.',
      ],
    },
  ],
  chapters: [
    {
      id: 'escuchar-prioridades',
      number: 1,
      title: '1. Escuchar antes de indicar',
      subtitle: 'Prioridades cotidianas, dificultades para viajar y apoyo a quien cuida',
      explorationFocus: 'Cuidados paliativos, objetivos del cuidado y trabajo en equipo',
      estimatedMinutes: 8,
      initialFindingIds: ['rosa-historia-integral'],
      steps: [
        {
          type: 'narrative',
          id: 'rosa-c1-s1',
          heading: 'Dos sillas junto al escritorio: la voz de Rosa y el cansancio de Lucía',
          sceneContext: 'Consulta conjunta de Oncología y Cuidados Paliativos · Martes 10:00',
          unlockFindingIds: ['rosa-historia-integral'],
          highlightFindingId: 'rosa-historia-integral',
          exchanges: [
            {
              speaker: 'Rosa Guamán',
              role: 'Paciente · 67 años',
              kind: 'patient',
              text: 'Disculpen que no vine el jueves pasado, doctora. Salimos a las cinco de la mañana a tomar el bus del valle, pero tenía tanto dolor en la espalda que me tuve que regresar. Yo no pido que me llenen de números difíciles: quiero ir poquito a poco, pero quiero decidir yo cómo pasar mis días en mi casa.',
            },
            {
              speaker: 'Lucía (hija de Rosa)',
              role: 'Familiar y cuidadora principal',
              kind: 'family',
              text: 'Yo me asusté muchísimo cuando oí que hoy también entraba la doctora de Cuidados Paliativos… Doctora, ¿eso significa que ya no hay nada que hacer por mi mamá? Yo hago el esfuerzo que sea para traerla todas las semanas si hace falta.',
            },
            {
              speaker: 'Dra. Irene Tapia',
              role: 'Medicina Paliativa',
              kind: 'clinician',
              text: 'Qué importante que lo digas en voz alta, Lucía. Estar aquí junto a su oncóloga no significa abandonar a Rosa: significa ocuparnos desde hoy de que no viva con dolor y de que el tratamiento sirva a lo que para ella vale la pena vivir.',
            },
          ],
        },
        {
          type: 'care-goals',
          id: 'rosa-c1-s2',
          title: 'Mapa de objetivos del cuidado · Coordinar al equipo en torno a Rosa y su familia',
          instructions:
            'Escucha cada necesidad real expresada en la consulta y elige la respuesta coordinada del equipo que respeta las prioridades de Rosa y apoya a su familia. Puedes repetir esta actividad para explorar todas las opciones.',
          priorities: [
            {
              id: 'prio-dolor',
              speaker: 'Rosa Guamán',
              priorityLabel: 'Mañanas sin dolor para cuidar sus plantas y desayunar en su mesa',
              quote:
                '«Lo que más me importa hoy es poder levantarme en la mañana sin ese dolor en la cintura para regar mis maticas y sentarme a la mesa con mis nietos el domingo.»',
              options: [
                {
                  id: 'prio-dolor-ok',
                  teamRoles: 'Cuidados Paliativos + Enfermería Oncológica',
                  proposedAction:
                    'Ajustar analgesia oral pautada para prevenir el dolor matutino (sin esperar a que sea intenso) y entregar una hoja horaria clara revisada con Rosa y Lucía.',
                  isAligned: true,
                  feedback:
                    'Totalmente alineado. Como recuerdan la OMS y el NCI, controlar el dolor a tiempo protege la dignidad y permite recuperar actividades cotidianas valiosas.',
                },
                {
                  id: 'prio-dolor-no',
                  teamRoles: 'Indicación aislada sin ajuste',
                  proposedAction:
                    'Decirle que el dolor es inevitable en un cáncer avanzado y que solo acuda a urgencias en la ciudad cuando ya no lo soporte.',
                  isAligned: false,
                  feedback:
                    'Normalizar el dolor evitable o exigir viajes de urgencia agrava el sufrimiento y contradice el principio básico de la atención paliativa.',
                },
              ],
            },
            {
              id: 'prio-traslados',
              speaker: 'Rosa Guamán',
              priorityLabel: 'Dificultad real para acudir a citas frecuentes lejos de casa',
              quote:
                '«Cada viaje al hospital me deja dos días en cama. Si vengo tres veces al mes solo por papeles o controles cortos, se me va la fuerza que quería guardar para mi casa.»',
              options: [
                {
                  id: 'prio-traslados-ok',
                  teamRoles: 'Oncología Médica + Enfermería + Atención comunitaria',
                  proposedAction:
                    'Agrupar laboratorio y consulta presencial en una sola visita mensual y realizar seguimiento telefónico semanal de síntomas con enlace al centro de salud local.',
                  isAligned: true,
                  feedback:
                    'Excelente coordinación: adaptar la logística clínica reduce carga innecesaria sin perder seguimiento estrecho.',
                },
                {
                  id: 'prio-traslados-no',
                  teamRoles: 'Agenda rígida por servicios separados',
                  proposedAction:
                    'Mantener análisis los lunes, oncología los miércoles y paliativos los viernes para no cambiar los horarios internos del hospital.',
                  isAligned: false,
                  feedback:
                    'Cuando una paciente tiene fatiga y vive lejos, fragmentar citas convierte al propio calendario hospitalario en un obstáculo para su bienestar.',
                },
              ],
            },
            {
              id: 'prio-familia',
              speaker: 'Lucía (hija)',
              priorityLabel: 'Sobrecarga y temor de la familia cuidadora',
              quote:
                '«En la noche casi no duermo vigilando si respira bien o si le toca la pastilla, y a veces hablo por ella en consulta porque me da miedo que se canse.»',
              options: [
                {
                  id: 'prio-familia-ok',
                  teamRoles: 'Psicooncología + Enfermería + Trabajo Social',
                  proposedAction:
                    'Ofrecer a Lucía apoyo psicooncológico y pautas seguras de cuidado nocturno, asegurando a la vez que en consulta se pregunte primero directamente a Rosa.',
                  isAligned: true,
                  feedback:
                    'Equilibrio clave: los cuidados paliativos cuidan también a la familia cuidadora, mientras protegen la participación directa de Rosa en sus decisiones.',
                },
                {
                  id: 'prio-familia-no',
                  teamRoles: 'Hablar solo con la hija en el pasillo',
                  proposedAction:
                    'Acordar las decisiones solo con Lucía fuera del consultorio para «no preocupar» a Rosa.',
                  isAligned: false,
                  feedback:
                    'Aunque Rosa prefiere información gradual y sencilla, pidió expresamente seguir participando en las decisiones sobre su vida. Excluirla vulnera su autonomía.',
                },
              ],
            },
          ],
        },
        {
          type: 'closing',
          id: 'rosa-c1-close',
          summaryTitle: 'Cierre del Encuentro 1 · Cuidar lo que hace habitable cada día',
          whatWeLearned: [
            'Los cuidados paliativos no significan «dejar de cuidar»: previenen y alivian síntomas físicos, emocionales y prácticos junto al tratamiento oncológico.',
            'Respetar a quien prefiere ir poco a poco es compatible con darle voz plena en sus decisiones.',
            'Reconocer barreras reales de transporte y apoyar a la familia cuidadora forma parte directa de la buena medicina.',
          ],
          humanTakeaway:
            'Rosa y Lucía regresan al valle con una sola hoja clara de medicamentos y la tranquilidad de recibir la llamada de Enfermería el viernes sin viajar de nuevo esa semana.',
          relatedLessonIds: ['cuidados-paliativos-objetivos', 'comunicacion-centrada-persona'],
          reflectionPrompt:
            '¿Qué prejuicio frecuente sobre los cuidados paliativos ayudaste a desmontar en la conversación con Lucía?',
        },
      ],
    },

    {
      id: 'seguimiento-compartido',
      number: 2,
      title: '2. Seguimiento: un domingo en su mesa',
      subtitle: 'Revisar cómo funcionó el plan y decidir juntas el siguiente tramo',
      explorationFocus: 'Conversación de seguimiento, autonomía y calidad de vida',
      estimatedMinutes: 6,
      initialFindingIds: ['rosa-historia-integral', 'rosa-plan-paliativo'],
      steps: [
        {
          type: 'narrative',
          id: 'rosa-c2-s1',
          heading: 'Quince días después: de vuelta en consulta unificada',
          sceneContext: 'Consulta de seguimiento · Martes 10:30 · Visita mensual agrupada',
          unlockFindingIds: ['rosa-plan-paliativo'],
          highlightFindingId: 'rosa-plan-paliativo',
          exchanges: [
            {
              speaker: 'Rosa Guamán',
              role: 'Paciente',
              kind: 'patient',
              text: 'Este domingo sí pude sentarme toda la comida con mis nietos, doctora. El dolor de la mañana bajó bastante con el cambio que hicimos y la llamada de la enfermera Carmen nos ahorró un viaje pesado la semana pasada.',
            },
            {
              speaker: 'Lucía (hija de Rosa)',
              role: 'Familiar',
              kind: 'family',
              text: 'La vi mucho más tranquila en casa… aunque ayer mi hermano que vive lejos nos llamó diciendo que deberíamos exigir otro tratamiento más fuerte en la ciudad aunque mamá pase hospitalizada.',
            },
          ],
        },
        {
          type: 'dialogue',
          id: 'rosa-c2-s2',
          situationTitle: 'Sostener los objetivos del cuidado cuando aparecen dudas familiares',
          contextHint:
            'Rosa mira al equipo buscando que su voz siga en el centro sin entrar en pelea con sus hijos. Explora las alternativas de respuesta.',
          patientPrompt: {
            speaker: 'Rosa Guamán',
            role: 'Paciente',
            text: 'Mis hijos me quieren mucho y por eso se angustian, doctora. Pero si un tratamiento más agresivo me va a tener internada lejos de mi casa y sin fuerzas… ¿está mal que yo prefiera cuidar estos días buenos que estoy teniendo?',
          },
          choices: [
            {
              id: 'rosa-c2-ch-1',
              approachTag: 'Validar la prioridad de Rosa y ofrecer una reunión familiar guiada para alinear a sus hijos',
              responseText:
                '«No está nada mal, Rosa; al contrario, es una decisión muy lúcida y legítima. En esta etapa, buscar que esté en su casa, sin dolor y compartiendo con sus nietos es un objetivo médico tan valioso como cualquier análisis. Si usted quiere, podemos incluir a su hijo por videollamada con usted presente para explicarle juntos cómo este plan la está cuidando.»',
              impact: 'abre-conversacion',
              patientReply:
                '«Sí, eso me gustaría mucho: que mi hijo escuche de ustedes, conmigo aquí presente, que no me estoy dejando caer, sino eligiendo vivir bien en mi casa.»',
              mentorFeedback:
                'Respuesta ejemplar: respaldaste la autonomía de Rosa con claridad ética y clínica, y ofreciste un puente concreto para aliviar la culpa y desinformación de la familia sin desplazar a la paciente.',
              clinicalPrinciple:
                'En cáncer avanzado, definir el éxito terapéutico empieza por preguntar qué hace que un día valga la pena para esa persona.',
            },
            {
              id: 'rosa-c2-ch-2',
              approachTag: 'Dejar sola a la familia para que «se pongan de acuerdo en casa»',
              responseText:
                '«Esas son decisiones familiares privadas; hablen ustedes con su hermano en casa y cuando toda la familia opine igual nos avisan qué prefieren hacer.»',
              impact: 'cierra-conversacion',
              patientReply:
                '«Es que cuando hablamos solos en casa mi hermano piensa que Lucía no está haciendo suficiente y ella termina llorando…»',
              mentorFeedback:
                'Trasladar todo el peso técnico y moral a la familia sin acompañamiento clínico aumenta el conflicto y la sobrecarga del cuidador principal.',
              clinicalPrinciple:
                'El equipo oncológico y paliativo acompaña activamente las conversaciones familiares difíciles, siempre con autorización de la paciente.',
            },
            {
              id: 'rosa-c2-ch-3',
              approachTag: 'Imponer criterio técnico ignorando tanto al hijo como las dudas',
              responseText:
                '«Dígale a su hermano que médicamente no está indicado hospitalizarla y que no opine si no viene a las consultas.»',
              impact: 'parcial-tecnico',
              patientReply:
                '«No quisiera responderle así porque él también sufre por estar lejos… ojalá hubiera una manera más amable de explicárselo.»',
              mentorFeedback:
                'Aunque defiende la indicación médica, confrontar al familiar ausente hiere la red afectiva que Rosa quiere preservar.',
              clinicalPrinciple:
                'Detrás de un familiar que pide «hacer todo» suele haber amor y miedo que necesitan orientación, no reproche.',
            },
          ],
        },
        {
          type: 'closing',
          id: 'rosa-c2-close',
          summaryTitle: 'Arco de Rosa completado · Medicina que sabe escuchar prioridades',
          whatWeLearned: [
            'Viste en acción cómo el seguimiento paliativo y oncológico evalúa resultados reales: menos dolor matutino, menos viajes agotadores y un domingo compartido en su mesa.',
            'Practicaste cómo defender la voz de una paciente que prefiere ir paso a paso mientras tiendes puentes con su familia.',
          ],
          humanTakeaway:
            'Rosa confirma su plan para el próximo mes con su voz en primer plano, Lucía respira respaldada y el equipo agenda una breve llamada familiar acompañada.',
          relatedLessonIds: [
            'cuidados-paliativos-objetivos',
            'comunicacion-centrada-persona',
            'proposito-tratamientos',
          ],
          reflectionPrompt:
            '¿Cómo cambió tu mirada sobre el éxito de una consulta médica después de acompañar a Rosa y a Lucía?',
        },
      ],
    },
  ],
}

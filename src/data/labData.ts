import type { MicroscopeSlide, TumorEnvironmentLayer } from '../types/content'

export const MICROSCOPE_SLIDES: Record<string, MicroscopeSlide> = {
  'elena-biopsia-mama': {
    id: 'elena-biopsia-mama',
    caseId: 'elena',
    title: 'Lámina 01 · Biopsia por aguja gruesa de tejido mamario',
    subtitle: 'Comparación entre conducto conservado e infiltración del estroma',
    specimenType: 'Cilindro tisular mamario · Tinción H&E + capa didáctica IHQ (RE)',
    stainDefaultLabel: 'H&E (Arquitectura)',
    supportsIhqToggle: true,
    ihqLabel: 'IHQ · Receptor de Estrógeno (RE)',
    provenanceLabel: 'Ilustración histológica didáctica original',
    provenanceDetail:
      'Esquema vectorial original elaborado para Latido Oncológico a partir de criterios descriptivos del Instituto Nacional del Cáncer (NCI: Informes anatomopatológicos). No corresponde a tejido de ningún paciente real.',
    guidingPrompt:
      'Compara el conducto mamario de borde continuo (izquierda) con los nidos celulares que atraviesan hacia el estroma fibroso (centro-derecha). Después activa la capa de inmunohistoquímica.',
    whatBiopsyConfirms: [
      'Origen epitelial ductal y carácter infiltrante local (atraviesa la membrana basal del conducto).',
      'Grado histológico intermedio (grado 2) en la muestra examinada.',
      'Expresión intensa de receptores hormonales (RE/RP positivos) y ausencia de sobreexpresión HER2.',
    ],
    whatRemainsOpen: [
      'Estado definitivo de los ganglios linfáticos axilares (requiere ecografía axilar y valoración de ganglio centinela).',
      'Tamaño quirúrgico completo y márgenes (solo evaluables si se extirpa la lesión completa).',
      'Qué secuencia terapéutica encaja mejor con la salud global y las prioridades cotidianas de Elena.',
    ],
    annotations: [
      {
        id: 'elena-ann-conducto-normal',
        label: 'Conducto mamario conservado y membrana basal',
        shortTag: 'Conducto sano',
        x: 225,
        y: 265,
        recommendedZoom: 2.1,
        category: 'arquitectura-normal',
        description:
          'Doble hilera ordenada de células alrededor de una luz central limpia, rodeada por una capa mioepitelial y membrana basal continua.',
        whyItMatters:
          'Sirve al patólogo como referencia interna del tejido normal: las células respetan su frontera anatómica.',
        visibleInStain: 'all',
      },
      {
        id: 'elena-ann-nidos-infiltrantes',
        label: 'Nidos de carcinoma ductal infiltrante',
        shortTag: 'Nidos infiltrantes',
        x: 565,
        y: 315,
        recommendedZoom: 2.4,
        category: 'hallazgo-tumoral',
        description:
          'Agrupaciones irregulares de células epiteliales con núcleos más grandes y variables que ya no están contenidas por una membrana basal.',
        whyItMatters:
          'Este hallazgo convierte una sospecha de imagen en diagnóstico confirmado de invasión local del estroma mamario.',
        visibleInStain: 'all',
      },
      {
        id: 'elena-ann-estroma-desmoplasico',
        label: 'Estroma reactivo (respuesta fibrosa)',
        shortTag: 'Estroma fibroso',
        x: 455,
        y: 475,
        recommendedZoom: 1.8,
        category: 'estroma-entorno',
        description:
          'Haces densos de colágeno y fibroblastos que se reorganizan alrededor de los nidos tumorales.',
        whyItMatters:
          'Explica por qué muchas lesiones infiltrantes se perciben firmes al tacto o densas en la ecografía.',
        visibleInStain: 'he',
      },
      {
        id: 'elena-ann-microvaso',
        label: 'Capilar y vaso linfático peritumoral',
        shortTag: 'Microvasos',
        x: 785,
        y: 225,
        recommendedZoom: 2.6,
        category: 'estroma-entorno',
        description:
          'Conductos endoteliales finos en la periferia del tejido conectivo. En este corte didáctico su luz está libre de émbolos tumorales.',
        whyItMatters:
          'El patólogo revisa cuidadosamente si hay invasión linfovascular, un dato que orienta al comité sobre riesgo de diseminación regional.',
        visibleInStain: 'all',
      },
      {
        id: 'elena-ann-ihq-nuclear',
        label: 'Núcleos positivos para Receptor de Estrógeno (IHQ)',
        shortTag: 'Biomarcador RE+',
        x: 615,
        y: 355,
        recommendedZoom: 2.8,
        category: 'biomarcador',
        description:
          'Al activar la tinción inmunohistoquímica (marrón DAB), la mayoría de los núcleos tumorales se tiñen con intensidad, confirmando presencia del receptor hormonal.',
        whyItMatters:
          'Indica que el crecimiento tumoral responde a señales estrogénicas y abre la puerta a terapias endocrinas dirigidas.',
        visibleInStain: 'ihq',
      },
    ],
  },

  'andres-ganglio-linfatico': {
    id: 'andres-ganglio-linfatico',
    caseId: 'andres',
    title: 'Lámina 02 · Biopsia escisional de ganglio linfático',
    subtitle: 'Por qué la arquitectura completa y el inmunofenotipo confirman un linfoma',
    specimenType: 'Corte ganglionar completo · Esquema H&E + marcador CD30',
    stainDefaultLabel: 'H&E (Ganglio)',
    supportsIhqToggle: true,
    ihqLabel: 'IHQ · Inmunofenotipo CD30',
    provenanceLabel: 'Ilustración histológica didáctica original',
    provenanceDetail:
      'Esquema vectorial original creado para Latido Oncológico con base en descripciones educativas del NCI sobre linfoma de Hodgkin y biopsia ganglionar.',
    guidingPrompt:
      'Observa cómo las células tumorales grandes son escasas y están rodeadas por miles de linfocitos reactivos. Por eso una aguja fina puede tomar solo células inflamatorias sin ver el cuadro completo.',
    whatBiopsyConfirms: [
      'Borramiento parcial de los folículos linfoides normales por bandas fibrosas y fondo inflamatorio mixto.',
      'Presencia de células grandes binucleadas características (tipo Reed-Sternberg) confirmadas con inmunofenotipo CD30 positivo.',
      'Diagnóstico definitivo de linfoma de Hodgkin clásico, indispensable antes de decidir tratamiento.',
    ],
    whatRemainsOpen: [
      'Qué grupos ganglionares por encima o debajo del diafragma están implicados (se responde con estudios de imagen como PET-TC o TC).',
      'Valoración funcional basal antes de iniciar el esquema sistémico.',
    ],
    annotations: [
      {
        id: 'andres-ann-capsula-bandas',
        label: 'Bandas de colágeno que dividen la arquitectura ganglionar',
        shortTag: 'Arquitectura',
        x: 270,
        y: 230,
        recommendedZoom: 1.8,
        category: 'arquitectura-normal',
        description:
          'Tabiques fibrosos amplios que reorganizan el interior del ganglio en nódulos, imposible de apreciar en una muestra citológica de células sueltas.',
        whyItMatters:
          'Demuestra por qué Hematología y Cirugía pidieron una biopsia escisional completa en lugar de conformarse con una punción fina.',
        visibleInStain: 'all',
      },
      {
        id: 'andres-ann-reed-sternberg',
        label: 'Célula grande binucleada (tipo Reed-Sternberg)',
        shortTag: 'Célula diagnóstica',
        x: 540,
        y: 330,
        recommendedZoom: 3.1,
        category: 'hallazgo-tumoral',
        description:
          'Célula linfoide atípica de gran tamaño con dos lóbulos nucleares en espejo y nucléolos prominentes («ojos de búho»).',
        whyItMatters:
          'Aunque representa solo una pequeña minoría de las células del ganglio, es la célula característica que orienta al patólogo hacia el linfoma de Hodgkin clásico.',
        visibleInStain: 'all',
      },
      {
        id: 'andres-ann-fondo-reactivo',
        label: 'Fondo abundante de linfocitos e inflamación reactiva',
        shortTag: 'Fondo inmune',
        x: 420,
        y: 440,
        recommendedZoom: 2.2,
        category: 'estroma-entorno',
        description:
          'Población densa de linfocitos pequeños normales, eosinófilos e histiocitos atraídos por las señales químicas de las células tumorales.',
        whyItMatters:
          'Explica por qué el ganglio crece y por qué esperar el estudio completo evita errores diagnósticos.',
        visibleInStain: 'he',
      },
      {
        id: 'andres-ann-cd30',
        label: 'Membrana y región de Golgi positivas para CD30',
        shortTag: 'Marcador CD30+',
        x: 650,
        y: 280,
        recommendedZoom: 2.9,
        category: 'biomarcador',
        description:
          'En inmunohistoquímica, el contorno de las células grandes destaca en tono marrón intenso mientras el fondo reactivo permanece azul pálido.',
        whyItMatters:
          'Confirma con rigor molecular la identidad del linfoma y descarta procesos infecciosos o linfomas de otro linaje.',
        visibleInStain: 'ihq',
      },
    ],
  },

  'microambiente-interfaz': {
    id: 'microambiente-interfaz',
    title: 'Lámina 03 · Interfaz tumor, vasos e infiltrado inmunitario',
    subtitle: 'Un tumor no es una isla: diálogo espacial con el tejido circundante',
    specimenType: 'Esquema panorámico del microambiente tumoral · Vista 2D complementaria al visor 3D',
    stainDefaultLabel: 'Esquema multicapa',
    supportsIhqToggle: false,
    provenanceLabel: 'Esquema didáctico original',
    provenanceDetail:
      'Representación conceptual original elaborada para Latido Oncológico para conectar la lectura microscópica 2D con el visor espacial 3D del entorno tumoral.',
    guidingPrompt:
      'Explora la frontera entre las células tumorales, la red capilar que aporta oxígeno y los linfocitos T que reconocen señales en la periferia.',
    whatBiopsyConfirms: [
      'Un tumor sólido convive con vasos sanguíneos, matriz extracelular, fibroblastos y células del sistema inmunitario.',
      'Comprender este ecosistema explica por qué existen terapias locales (cirugía, radioterapia) y terapias que actúan sobre el sistema inmune o las señales vasculares.',
    ],
    whatRemainsOpen: [
      'La lámina aislada muestra un instante espacial; la evolución clínica depende siempre del tipo tumoral, estadio y situación integral de la persona.',
    ],
    annotations: [
      {
        id: 'tme-ann-frente',
        label: 'Frente de crecimiento tumoral',
        shortTag: 'Frente tumoral',
        x: 370,
        y: 320,
        recommendedZoom: 2.0,
        category: 'hallazgo-tumoral',
        description:
          'Zona donde las células neoplásicas interactúan directamente con las fibras de matriz extracelular.',
        whyItMatters:
          'Es la región que el cirujano busca rodear con un margen de tejido sano al extirpar un tumor localizado.',
        visibleInStain: 'all',
      },
      {
        id: 'tme-ann-angiogenesis',
        label: 'Red capilar peritumoral (aporte vascular)',
        shortTag: 'Red vascular',
        x: 670,
        y: 250,
        recommendedZoom: 2.3,
        category: 'estroma-entorno',
        description:
          'Vasos sanguíneos tortuosos estimulados por señales químicas de hipoxia cuando la masa supera pocos milímetros.',
        whyItMatters:
          'Aporta nutrientes al tejido, pero también es la vía por la cual llegan al tumor los fármacos sistémicos.',
        visibleInStain: 'all',
      },
      {
        id: 'tme-ann-linfocitos-til',
        label: 'Linfocitos infiltrantes de tumor (respuesta inmunitaria)',
        shortTag: 'Linfocitos T',
        x: 560,
        y: 455,
        recommendedZoom: 2.5,
        category: 'biomarcador',
        description:
          'Células redondas pequeñas de núcleo oscuro que patrullan el borde tumoral reconociendo proteínas alteradas.',
        whyItMatters:
          'En varios tipos de cáncer, la inmunoterapia busca reactivar a estos linfocitos cuando el tumor intenta frenarlos.',
        visibleInStain: 'all',
      },
    ],
  },
}

export const MICROSCOPE_SLIDE_LIST = Object.values(MICROSCOPE_SLIDES)

export const TUMOR_ENVIRONMENT_LAYERS: TumorEnvironmentLayer[] = [
  {
    id: 'conducto-basal',
    label: 'Epitelio sano y membrana basal',
    shortLabel: 'Conducto y frontera',
    colorHex: '#4E7A66',
    spatialQuestion: '¿Dónde termina la estructura ordenada y dónde empieza la invasión?',
    description:
      'Cilindro epitelial organizado sobre una lámina basal continua. Mientras las células alteradas permanecen dentro de esta frontera hablamos de lesión in situ; cuando la atraviesan, hablamos de infiltración local.',
    clinicalRelevance:
      'Explica en tres dimensiones la diferencia que Elena lee en su informe entre un conducto conservado y un foco infiltrante.',
    diagram2DCoords: { x: 240, y: 210 },
  },
  {
    id: 'nidos-tumorales',
    label: 'Nidos de células tumorales',
    shortLabel: 'Masa tumoral',
    colorHex: '#8E2438',
    spatialQuestion: '¿Cómo ocupan volumen las células que perdieron el control de división?',
    description:
      'Agrupación tridimensional heterogénea de células proliferantes que han cruzado la membrana basal y se expanden entre los espacios del tejido conectivo.',
    clinicalRelevance:
      'Cirugía y radioterapia planifican sus márgenes espaciales en 3D alrededor de este volumen y de su extensión microscópica cercana.',
    diagram2DCoords: { x: 470, y: 260 },
  },
  {
    id: 'estroma-extracelular',
    label: 'Estroma y matriz extracelular',
    shortLabel: 'Estroma y sostén',
    colorHex: '#C29B61',
    spatialQuestion: '¿Qué sostiene y rodea físicamente a las células dentro de un órgano?',
    description:
      'Entramado tridimensional de fibras de colágeno y fibroblastos que da soporte mecánico al tejido y cambia su densidad frente al crecimiento tumoral.',
    clinicalRelevance:
      'Un tejido vivo tiene densidad, presión y arquitectura: influye tanto en lo que palpa el médico como en cómo penetran los medicamentos.',
    diagram2DCoords: { x: 350, y: 390 },
  },
  {
    id: 'microvasculatura',
    label: 'Red microvascular y linfática',
    shortLabel: 'Vasos y drenaje',
    colorHex: '#B84A39',
    spatialQuestion: '¿Cómo recibe oxígeno el tejido y qué rutas conectan con el resto del cuerpo?',
    description:
      'Capilares sanguíneos y conductos linfáticos que envuelven el entorno tisular. Conectan el órgano local con los ganglios regionales (como el ganglio centinela) y la circulación general.',
    clinicalRelevance:
      'Ayuda a visualizar dos ideas a la vez: por qué evaluamos ganglios regionales en la estadificación y cómo llegan las terapias sistémicas hasta el tejido.',
    diagram2DCoords: { x: 690, y: 195 },
  },
  {
    id: 'infiltrado-inmune',
    label: 'Células del sistema inmunitario',
    shortLabel: 'Vigilancia inmune',
    colorHex: '#2E6B7E',
    spatialQuestion: '¿Quién más habita el entorno tumoral además de las células malignas?',
    description:
      'Linfocitos T, macrófagos y células presentadoras de antígenos distribuidos en la periferia y entre los nidos celulares.',
    clinicalRelevance:
      'Muestra por qué la oncología moderna estudia no solo a la célula tumoral aislada, sino también su diálogo con las defensas del organismo.',
    diagram2DCoords: { x: 610, y: 380 },
  },
]

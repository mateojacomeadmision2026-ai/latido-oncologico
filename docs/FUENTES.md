# Fuentes editoriales y procedencia visual · Latido Oncológico

Todas las afirmaciones educativas de **Latido Oncológico** se revisaron frente a recursos institucionales de referencia en español del Instituto Nacional del Cáncer (NCI), la Organización Mundial de la Salud (OMS) y la Agencia Internacional para la Investigación sobre el Cáncer (IARC / OPS). Todos los personajes, historias clínicas, códigos y expedientes de la aplicación son **íntegramente ficticios**.

> **Nota educativa:** Latido Oncológico es una experiencia formativa. No ofrece orientación diagnóstica personal, prescripción, dosis ni estimaciones individuales, ni permite cargar expedientes médicos reales.

## Procedencia de imágenes y representaciones visuales

- **Ilustraciones editoriales de ambientación** (`src/assets/illustrations/`): cuatro ilustraciones originales generadas para ambientar los entornos humanos de Elena, Andrés, Rosa y el comité interdisciplinario. No corresponden a fotografías clínicas ni a personas reales.
- **Láminas del microscopio virtual** (`src/components/lab/HistologySlideArtwork.tsx`): ilustraciones histológicas didácticas originales en SVG diseñadas específicamente para explicar conceptos espaciales (membrana basal, estroma, tinción H&E e inmunohistoquímica RE/RP/HER2, arquitectura ganglionar). Se identifican explícitamente en la interfaz como ilustraciones didácticas originales.
- **Visor espacial 3D y lámina 2D interactiva** (`src/components/lab/TumorEnvironment3DScene.tsx` y `TumorEnvironmentViewer.tsx`): esquema tridimensional y diagrama bidimensional originales sobre microambiente tumoral y relaciones espaciales entre tejido, vasos e infiltrado inmunitario.

---

# Fuentes por ruta y lección

## Fundamentos del cáncer

### Más de cien enfermedades: célula, frontera tisular y metástasis (`celula-tejido-invasion`)

- **¿Qué es el cáncer?** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/naturaleza/que-es  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda la definición genética del cáncer, diferencias entre hiperplasia, displasia, lesión in situ, invasión y conservación de identidad del tumor primario en metástasis.

- **Cáncer · Nota descriptiva** — Organización Mundial de la Salud (OMS)  
  URL: https://www.who.int/es/news-room/fact-sheets/detail/cancer  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda la definición general de neoplasias malignas, crecimiento más allá de límites habituales, invasión y metástasis.

### El tumor y su vecindario: estroma, vasos y sistema inmunitario (`microambiente-ecosistema`)

- **Definición de microambiente tumoral · Diccionario de cáncer del NCI** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/publicaciones/diccionarios/diccionario-cancer/def/microambiente-tumoral  
  Fecha de consulta: 2026-12-10  
  Respaldo editorial: Respalda la definición del microambiente tumoral como las células normales, moléculas y vasos sanguíneos que rodean al tumor e influyen en su crecimiento y diseminación.

- **Inmunoterapia para tratar el cáncer** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/tratamiento/tipos/inmunoterapia  
  Fecha de consulta: 2026-12-10  
  Respaldo editorial: Respalda la vigilancia inmunitaria, la presencia de linfocitos infiltrantes de tumores (TIL), los mecanismos de evasión tumoral y el principio de los inhibidores de puntos de control inmunitario.

- **Biopsia de ganglio linfático centinela** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/estadificacion/hoja-informativa-ganglio-centinela  
  Fecha de consulta: 2026-12-10  
  Respaldo editorial: Respalda el drenaje linfático hacia el primer ganglio (ganglio centinela) y su papel en la estadificación.


## Diagnóstico y estadificación

### Qué confirma un informe anatomopatológico y por qué toma días (`biopsia-informe-patologia`)

- **Informes anatomopatológicos (Hoja informativa)** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/diagnostico/hoja-informativa-informes-de-patologia  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda las secciones del informe anatomopatológico, tiempos de inclusión en parafina frente a congelación, evaluación de márgenes y diagnóstico definitivo.

### Estadificación: medir la extensión sin confundir grado con estadio (`estadificacion-preguntas`)

- **Estadificación del cáncer** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/diagnostico-estadificacion/estadificacion  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda el propósito de la estadificación, el sistema TNM y cómo se documenta el estadio desde el diagnóstico.

- **¿Qué es el cáncer de mama (seno)? · Estadificación clínica y patológica** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/tipos/seno/que-es-el-cancer-de-mama  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda la integración de TNM, grado, biomarcadores (ER, PR, HER2) y biopsia de ganglio linfático centinela.

### Interpretar datos en conjunto: de un ganglio aumentado al diagnóstico hematológico (`sospecha-confirmacion-linfoma`)

- **Tratamiento del linfoma no Hodgkin (PDQ®) – Versión para pacientes** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/tipos/linfoma/paciente/tratamiento-lnh-adultos-pdq  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda el papel de la biopsia de ganglio linfático (extracción total o parcial) y estudios de estadificación en linfomas.

- **¿Qué es el cáncer? · Sección Linfoma** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/naturaleza/que-es  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda el origen en linfocitos B o T y la distinción entre linfoma de Hodgkin (células de Reed-Sternberg) y linfoma no Hodgkin.


## Tipos de tratamiento

### Tratamientos locales y sistémicos: entenderlos por su propósito (`proposito-tratamientos`)

- **Tipos de tratamiento del cáncer** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/tratamiento/tipos  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda las categorías terapéuticas (cirugía, radioterapia, quimioterapia, terapia hormonal, terapia dirigida, inmunoterapia) y su finalidad.

- **Cáncer · Sección Tratamiento** — Organización Mundial de la Salud (OMS)  
  URL: https://www.who.int/es/news-room/fact-sheets/detail/cancer  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda la definición previa de objetivos terapéuticos y la consideración conjunta del tipo de tumor y de la persona.

### Biomarcadores tumorales: por qué dos tumores del mismo órgano se tratan distinto (`biomarcadores-terapias-dirigidas`)

- **Pruebas de biomarcadores para el tratamiento de cáncer** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/tratamiento/tipos/pruebas-de-biomarcadores-tratamiento-cancer  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda el uso de biomarcadores para seleccionar terapias dirigidas o inmunoterapias y la diferencia con pruebas genéticas hereditarias.


## Prevención y detección

### Prevención, tamizaje y diagnóstico temprano: tres eslabones distintos (`prevencion-tamizaje-diagnostico`)

- **Código Latinoamericano y Caribeño Contra el Cáncer (1.ª edición)** — IARC / OMS / Organización Panamericana de la Salud (OPS)  
  URL: https://cancer-code-lac.iarc.who.int/es/  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda las medidas preventivas basadas en evidencia para América Latina y el Caribe (tabaco, vacunación VPH/VHB, humo en interiores, radiación solar, actividad física y tamizajes recomendados).

- **Aspectos generales de los exámenes de detección del cáncer (PDQ®)** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/deteccion/aspectos-generales-deteccion-paciente-pdq  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda los criterios de utilidad del tamizaje y sus posibles riesgos (falsos positivos y sobrediagnóstico).


## Comunicación y seguimiento

### Comunicación en oncología: escuchar cuánto, cómo y qué preocupa hoy (`comunicacion-centrada-persona`)

- **Comunicación en la atención del cáncer (PDQ®)** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/sobrellevar/adaptacion-al-cancer/comunicacion-pdq  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda los principios de comunicación centrada en el paciente, adaptación a preferencias informativas, toma de decisiones e inclusión familiar.

### Cuidados paliativos tempranos y seguimiento a largo plazo (`cuidados-paliativos-objetivos`)

- **Cuidados paliativos · Nota descriptiva** — Organización Mundial de la Salud (OMS)  
  URL: https://www.who.int/es/news-room/fact-sheets/detail/palliative-care  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda la definición integral de cuidados paliativos, beneficio de su integración temprana, apoyo a cuidadores y alivio del dolor como deber ético.

- **Cuidados paliativos para la persona con cáncer** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/cancer-avanzado/opciones-de-cuidado/hoja-informativa-cuidados-paliativos  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda que los cuidados paliativos pueden ofrecerse desde el diagnóstico junto a otros tratamientos oncológicos.

### Seguimiento y supervivencia: volver a la vida cotidiana con un plan (`seguimiento-supervivencia`)

- **Atención médica de seguimiento después del tratamiento del cáncer** — Instituto Nacional del Cáncer (NCI)  
  URL: https://www.cancer.gov/espanol/cancer/sobrellevar/supervivencia/cuidados-de-seguimiento  
  Fecha de consulta: 2026-12-09  
  Respaldo editorial: Respalda el contenido del resumen del tratamiento, el plan de atención del sobreviviente, la vigilancia de efectos tardíos y las preguntas clave en seguimiento.


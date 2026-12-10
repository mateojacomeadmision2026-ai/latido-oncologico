import type { GlossaryTerm } from '../types/content'

export const GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  biopsia_aguja_gruesa: {
    id: 'biopsia_aguja_gruesa',
    term: 'Biopsia por aguja gruesa',
    aliases: ['biopsia por aguja gruesa', 'cilindros de tejido', 'biopsia con aguja gruesa'],
    plainDefinition:
      'Procedimiento con anestesia local en el que se obtienen pequeños cilindros de tejido para observar no solo células sueltas, sino cómo están organizadas entre sí.',
    whyItMatters:
      'Conservar la arquitectura del tejido permite al patólogo distinguir si las células permanecen dentro de un conducto (in situ) o si ya atraviesan su membrana basal (infiltrante).',
    relatedLessonId: 'biopsia-informe-patologia',
  },
  carcinoma_ductal_infiltrante: {
    id: 'carcinoma_ductal_infiltrante',
    term: 'Carcinoma ductal infiltrante',
    aliases: ['carcinoma ductal infiltrante', 'carcinoma mamario invasivo'],
    plainDefinition:
      'Tipo más frecuente de cáncer de mama: se origina en las células que recubren los conductos mamarios y ha atravesado la pared del conducto hacia el tejido vecino (estroma).',
    whyItMatters:
      '«Infiltrante» o «invasivo» describe que salió del conducto local dentro de la mama; no significa por sí mismo que se haya extendido a órganos lejanos.',
    relatedLessonId: 'celula-tejido-invasion',
  },
  grado_histologico: {
    id: 'grado_histologico',
    term: 'Grado histológico',
    aliases: ['grado histológico', 'grado 2', 'moderadamente diferenciado'],
    plainDefinition:
      'Descripción microscópica de cuánto se parecen las células tumorales al tejido normal y con qué frecuencia se dividen (habitualmente graduado de 1 a 3).',
    whyItMatters:
      'No debe confundirse con el «estadio»: el grado describe el aspecto celular bajo el microscopio; el estadio describe la extensión anatómica en el cuerpo.',
    relatedLessonId: 'estadificacion-preguntas',
  },
  receptores_hormonales: {
    id: 'receptores_hormonales',
    term: 'Receptores de estrógeno y progesterona (RE / RP)',
    aliases: ['receptores de estrógeno', 'receptores hormonales', 'RE positivo', 'RP positivo'],
    plainDefinition:
      'Proteínas presentes en el núcleo de ciertas células mamarias que captan señales hormonales capaces de estimular su crecimiento.',
    whyItMatters:
      'Cuando el tumor expresa estos receptores (biomarcador positivo), el equipo puede considerar terapias hormonales dirigidas a bloquear esa señal de crecimiento.',
    relatedLessonId: 'biomarcadores-terapias-dirigidas',
  },
  her2: {
    id: 'her2',
    term: 'Receptor HER2',
    aliases: ['HER2', 'HER2 negativo'],
    plainDefinition:
      'Proteína de la superficie celular que participa en señales de multiplicación. Algunos tumores la producen en exceso y otros muestran niveles normales (HER2 negativo).',
    whyItMatters:
      'Conocer el estado de HER2 orienta si conviene o no añadir medicamentos específicos dirigidos contra esa proteína.',
    relatedLessonId: 'biomarcadores-terapias-dirigidas',
  },
  ganglio_centinela: {
    id: 'ganglio_centinela',
    term: 'Ganglio linfático centinela',
    aliases: ['ganglio centinela', 'ganglio linfático centinela', 'ganglios axilares'],
    plainDefinition:
      'El primer ganglio (o pequeño grupo de ganglios) que recibe el drenaje linfático desde la zona donde está el tumor primario.',
    whyItMatters:
      'Analizarlo durante la cirugía ayuda a completar la estadificación regional evitando extirpar más ganglios axilares de los necesarios si resulta negativo.',
    relatedLessonId: 'estadificacion-preguntas',
  },
  linfadenopatia: {
    id: 'linfadenopatia',
    term: 'Adenopatía / Linfadenopatía',
    aliases: ['adenopatía', 'linfadenopatía', 'ganglio aumentado de tamaño'],
    plainDefinition:
      'Aumento de tamaño o cambio en la consistencia de uno o varios ganglios linfáticos.',
    whyItMatters:
      'Es un hallazgo clínico frecuente que a menudo se debe a infecciones reactivas, pero cuando persiste o tiene ciertas características requiere estudio ordenado para confirmar o descartar causas como un linfoma.',
    relatedLessonId: 'sospecha-confirmacion-linfoma',
  },
  biopsia_escisional: {
    id: 'biopsia_escisional',
    term: 'Biopsia ganglionar escisional',
    aliases: ['biopsia escisional', 'extirpación completa de un ganglio'],
    plainDefinition:
      'Extracción quirúrgica pequeña de un ganglio linfático entero (o de una porción amplia) para estudiar su arquitectura completa.',
    whyItMatters:
      'En sospecha de linfoma, una punción con aguja fina suele ser insuficiente porque el diagnóstico exacto requiere ver cómo se organiza todo el ganglio y aplicar inmunofenotipo.',
    relatedLessonId: 'sospecha-confirmacion-linfoma',
  },
  inmunofenotipo: {
    id: 'inmunofenotipo',
    term: 'Inmunohistoquímica / Inmunofenotipo',
    aliases: ['inmunofenotipo', 'inmunohistoquímica', 'CD30', 'CD15'],
    plainDefinition:
      'Técnica de laboratorio que usa anticuerpos con colorantes para identificar proteínas específicas («huellas de identidad») en las células de un tejido.',
    whyItMatters:
      'Permite distinguir con precisión entre una inflamación benigna y subtipos concretos de linfoma o carcinoma que al ojo simple podrían parecerse.',
    relatedLessonId: 'biopsia-informe-patologia',
  },
  sintomas_b: {
    id: 'sintomas_b',
    term: 'Síntomas sistémicos (síntomas B)',
    aliases: ['sudoración nocturna profusa', 'síntomas B', 'fiebre vespertina'],
    plainDefinition:
      'Conjunto de manifestaciones generales —fiebre sin infección aparente, sudores nocturnos que empapan la ropa de cama o pérdida de peso involuntaria— relevantes en la evaluación de linfomas.',
    whyItMatters:
      'Registrados junto con las imágenes y la biopsia, aportan información clínica valiosa para la clasificación y planificación hematológica.',
    relatedLessonId: 'sospecha-confirmacion-linfoma',
  },
  cuidados_paliativos: {
    id: 'cuidados_paliativos',
    term: 'Cuidados paliativos tempranos e integrales',
    aliases: ['cuidados paliativos', 'atención paliativa', 'medicina paliativa'],
    plainDefinition:
      'Atención enfocada en prevenir y aliviar el dolor y otros síntomas físicos, emocionales y sociales para mejorar la calidad de vida de la persona y su familia.',
    whyItMatters:
      'Según la OMS y el NCI, no son exclusivos de los últimos días de vida: integrados temprano junto al resto del equipo reducen el sufrimiento y ayudan a tomar decisiones alineadas con la persona.',
    relatedLessonId: 'cuidados-paliativos-objetivos',
  },
  objetivos_cuidado: {
    id: 'objetivos_cuidado',
    term: 'Objetivos del cuidado',
    aliases: ['objetivos del cuidado', 'prioridades de cuidado', 'decisiones compartidas'],
    plainDefinition:
      'Conversación clínica estructurada donde el equipo y el paciente acuerdan qué resultados cotidianos son más valiosos y qué cargas de tratamiento o traslado está dispuesto a asumir.',
    whyItMatters:
      'Asegura que el plan médico sirva a la vida y dignidad de la persona, evitando intervenciones desalineadas con sus prioridades.',
    relatedLessonId: 'comunicacion-centrada-persona',
  },
}

export const GLOSSARY_LIST = Object.values(GLOSSARY_TERMS)

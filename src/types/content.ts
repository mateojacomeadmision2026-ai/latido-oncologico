export type CaseId = 'elena' | 'andres' | 'rosa'

export type MicroscopeSlideId =
  | 'elena-biopsia-mama'
  | 'andres-ganglio-linfatico'
  | 'microambiente-interfaz'

export type LearningRouteId =
  | 'fundamentos'
  | 'diagnostico'
  | 'tratamiento'
  | 'prevencion'
  | 'comunicacion'

export type EvidenceStatus =
  | 'hallazgo-confirmado'
  | 'sospecha-en-estudio'
  | 'prioridad-humana'

export type CommitteeClassification =
  | 'sabemos'
  | 'falta-confirmar'
  | 'conversar-con-elena'

export type CommunicationImpact =
  | 'abre-conversacion'
  | 'parcial-tecnico'
  | 'cierra-conversacion'

export interface EditorialSource {
  id: string
  title: string
  institution: string
  url: string
  consultedAt: string
  supportsSummary: string
}

export interface GlossaryTerm {
  id: string
  term: string
  aliases?: string[]
  plainDefinition: string
  whyItMatters: string
  relatedLessonId?: string
}

export interface ClinicalFinding {
  id: string
  caseId: CaseId
  code: string
  title: string
  category:
    | 'consulta'
    | 'patologia'
    | 'imagen'
    | 'laboratorio'
    | 'comite'
    | 'cuidados'
  evidenceStatus: EvidenceStatus
  narrativeDate: string
  fictionalAuthor: {
    name: string
    role: string
    service: string
  }
  summary: string
  blocks: {
    label: string
    content: string
  }[]
  termIds: string[]
  whatItConfirms: string[]
  whatRemainsOpen: string[]
  linkedMicroscopeSlideId?: MicroscopeSlideId
}

export interface DialogueExchange {
  speaker: string
  role: string
  kind: 'patient' | 'clinician' | 'family' | 'mentor-note'
  text: string
}

export interface NarrativeStep {
  type: 'narrative'
  id: string
  heading: string
  sceneContext: string
  unlockFindingIds?: string[]
  exchanges: DialogueExchange[]
  observerPrompt?: string
  highlightFindingId?: string
}

export interface DialogueChoiceOption {
  id: string
  approachTag: string
  responseText: string
  impact: CommunicationImpact
  patientReply: string
  mentorFeedback: string
  clinicalPrinciple: string
  setsMemory?: {
    key: string
    value: string
    summary: string
  }
}

export interface BranchingDialogueStep {
  type: 'dialogue'
  id: string
  situationTitle: string
  sceneContext?: string
  unlockFindingIds?: string[]
  patientPrompt: {
    speaker: string
    role: string
    text: string
  }
  callbackMemoryKey?: string
  callbackVariants?: Record<string, string>
  contextHint: string
  choices: DialogueChoiceOption[]
}

export interface EvidenceSortingStep {
  type: 'evidence-sorting'
  id: string
  title: string
  instructions: string
  unlockFindingIds?: string[]
  requiredFindingId: string
  buckets: {
    id: string
    label: string
    description: string
  }[]
  items: {
    id: string
    statement: string
    correctBucketId: string
    explanation: string
  }[]
}

export interface MicroscopeMissionStep {
  type: 'microscope-mission'
  id: string
  title: string
  instructions: string
  unlockFindingIds?: string[]
  slideId: MicroscopeSlideId
  minAnnotationsToInspect: number
  synthesisQuestion: {
    prompt: string
    options: {
      id: string
      text: string
      isCorrect: boolean
      feedback: string
    }[]
  }
}

export interface CommitteeStatementCase {
  id: string
  statement: string
  correctStatus: CommitteeClassification
  correctFindingId: string
  feedbackCorrect: string
  feedbackWrongStatus: Record<CommitteeClassification, string>
  feedbackWrongFinding: string
}

export interface TumorBoardStep {
  type: 'committee'
  id: string
  title: string
  instructions: string
  unlockFindingIds?: string[]
  availableFindingIds: string[]
  specialtiesVoices: {
    specialty: string
    clinician: string
    observation: string
  }[]
  statements: CommitteeStatementCase[]
}

export interface TimelineMilestone {
  id: string
  timeLabel: string
  milestoneTitle: string
  evidenceBadge: 'hallazgo-inicial' | 'sospecha-clinica' | 'confirmacion-tisular' | 'plan-compartido'
  clinicalContext: string
  options: {
    id: string
    clinicalQuestion: string
    nextCommunication: string
    isCorrect: boolean
    feedback: string
  }[]
}

export interface TimelineActivityStep {
  type: 'timeline'
  id: string
  title: string
  instructions: string
  unlockFindingIds?: string[]
  milestones: TimelineMilestone[]
}

export interface CareGoalPriority {
  id: string
  speaker: string
  quote: string
  priorityLabel: string
  options: {
    id: string
    teamRoles: string
    proposedAction: string
    isAligned: boolean
    feedback: string
  }[]
}

export interface CareGoalsActivityStep {
  type: 'care-goals'
  id: string
  title: string
  instructions: string
  unlockFindingIds?: string[]
  priorities: CareGoalPriority[]
}

export interface ChapterClosingStep {
  type: 'closing'
  id: string
  summaryTitle: string
  whatWeLearned: string[]
  humanTakeaway: string
  relatedLessonIds: string[]
  reflectionPrompt: string
}

export type ChapterStep =
  | NarrativeStep
  | BranchingDialogueStep
  | EvidenceSortingStep
  | MicroscopeMissionStep
  | TumorBoardStep
  | TimelineActivityStep
  | CareGoalsActivityStep
  | ChapterClosingStep

export interface CaseChapter {
  id: string
  number: number
  title: string
  subtitle: string
  explorationFocus: string
  estimatedMinutes: number
  initialFindingIds: string[]
  steps: ChapterStep[]
}

export interface ClinicalCase {
  id: CaseId
  patientName: string
  age: number
  tagline: string
  everydayContext: string
  outsideHospitalAnchor: string
  clinicalTheme: string
  communicationChallenge: string
  illustrationKey: 'elena' | 'andres' | 'rosa'
  illustrationAlt: string
  estimatedTotalMinutes: number
  isFeaturedFirstSession?: boolean
  chapters: CaseChapter[]
  findings: ClinicalFinding[]
}

export interface MicroscopeAnnotation {
  id: string
  label: string
  shortTag: string
  x: number
  y: number
  recommendedZoom: number
  category:
    | 'arquitectura-normal'
    | 'hallazgo-tumoral'
    | 'estroma-entorno'
    | 'biomarcador'
  description: string
  whyItMatters: string
  visibleInStain: 'all' | 'he' | 'ihq'
}

export interface MicroscopeSlide {
  id: MicroscopeSlideId
  caseId?: CaseId
  title: string
  subtitle: string
  specimenType: string
  stainDefaultLabel: string
  supportsIhqToggle: boolean
  ihqLabel?: string
  provenanceLabel: string
  provenanceDetail: string
  guidingPrompt: string
  whatBiopsyConfirms: string[]
  whatRemainsOpen: string[]
  annotations: MicroscopeAnnotation[]
}

export type SpatialLayerId =
  | 'conducto-basal'
  | 'nidos-tumorales'
  | 'estroma-extracelular'
  | 'microvasculatura'
  | 'infiltrado-inmune'

export interface TumorEnvironmentLayer {
  id: SpatialLayerId
  label: string
  shortLabel: string
  colorHex: string
  spatialQuestion: string
  description: string
  clinicalRelevance: string
  diagram2DCoords: {
    x: number
    y: number
  }
}

export interface LearningRouteMeta {
  id: LearningRouteId
  title: string
  subtitle: string
  order: number
}

export interface Lesson {
  id: string
  routeId: LearningRouteId
  title: string
  readingMinutes: number
  centralIdea: string
  initialLayer: string[]
  deepLayer: {
    heading: string
    paragraphs: string[]
    keyDistinction: string
  }
  caseExample: {
    caseId: CaseId
    chapterId?: string
    title: string
    narrativeBridge: string
  }
  crossLinkedLessonIds: string[]
  comprehensionQuestion: {
    prompt: string
    options: {
      id: string
      text: string
      isCorrect: boolean
      feedback: string
    }[]
  }
  sources: EditorialSource[]
}

export interface VocationSpecialty {
  id: string
  name: string
  pathwayCategory: 'medicina' | 'otra-profesion-salud' | 'interdisciplinaria'
  baseProfessionLabel: string
  teamRoleSummary: string
  everydayWork: string
  whoMightLoveIt: string
}

export interface VocationScenarioPerspective {
  specialtyId: string
  keyQuestion: string
  keyDecisionOrContribution: string
  coordinatesWith: string
}

export interface VocationScenario {
  id: string
  title: string
  relatedCaseId?: CaseId
  contextSummary: string
  patientVoice: string
  perspectives: VocationScenarioPerspective[]
}

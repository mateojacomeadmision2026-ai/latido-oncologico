import type { CaseId, ClinicalCase } from '../types/content'
import { ANDRES_CASE } from './andresCase'
import { ELENA_CASE } from './elenaCase'
import { ROSA_CASE } from './rosaCase'

export const CASES_BY_ID: Record<CaseId, ClinicalCase> = {
  elena: ELENA_CASE,
  andres: ANDRES_CASE,
  rosa: ROSA_CASE,
}

export const ALL_CASES: ClinicalCase[] = [ELENA_CASE, ANDRES_CASE, ROSA_CASE]

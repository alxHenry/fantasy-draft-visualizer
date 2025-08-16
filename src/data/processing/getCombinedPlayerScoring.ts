import { qbScoring } from '../resources/qbScoring2024'
import { rbScoring } from '../resources/rbScoring2024'
import type { Scoring, ScoringEntry } from '../resources/types'
import { teScoring } from '../resources/teScoring2024'
import { wrScoring } from '../resources/wrScoring2024'

export interface PlayerScoring {
  QB: Record<string, ScoringEntry>
  RB: Record<string, ScoringEntry>
  WR: Record<string, ScoringEntry>
  TE: Record<string, ScoringEntry>
}

export const getCombinedPlayerScoring = (): PlayerScoring => {
  return {
    QB: scoringArrayToRecord(qbScoring),
    RB: scoringArrayToRecord(rbScoring),
    WR: scoringArrayToRecord(wrScoring),
    TE: scoringArrayToRecord(teScoring),
  }
}

const scoringArrayToRecord = (scoring: Scoring): Record<string, ScoringEntry> =>
  scoring.reduce<Record<string, ScoringEntry>>((acc, entry) => {
    acc[entry.name] = entry
    return acc
  }, {})

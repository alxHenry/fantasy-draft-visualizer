export type Scoring = ScoringEntry[]
export interface ScoringEntry {
  name: string
  totalPoints: number
  avgPPG: number
}

type DraftEntry = [string, number]
export interface DraftRecap {
  QB: DraftEntry[]
  RB: DraftEntry[]
  WR: DraftEntry[]
  TE: DraftEntry[]
}

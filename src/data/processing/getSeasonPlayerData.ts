import { draftRecap2024 } from '../resources/draftRecap2024'
import type { DraftRecap, ScoringEntry } from '../resources/types'
import {
  getCombinedPlayerScoring,
  type PlayerScoring,
} from './getCombinedPlayerScoring'

interface PlayerEntry extends ScoringEntry {
  cost: number
}

interface SeasonPlayerData {
  QB: Record<string, PlayerEntry>
  RB: Record<string, PlayerEntry>
  WR: Record<string, PlayerEntry>
  TE: Record<string, PlayerEntry>
}

export const getSeasonPlayerData = (): SeasonPlayerData => {
  const draftCosts = draftRecap2024
  const scoring = getCombinedPlayerScoring()

  return Object.keys(draftCosts).reduce<SeasonPlayerData>(
    (results, position) => {
      const positionEntries = draftCosts[position as keyof DraftRecap].reduce<
        Record<string, PlayerEntry>
      >((acc, entry) => {
        const [name, cost] = entry
        const playerEntry: PlayerEntry = {
          ...scoring[position as keyof PlayerScoring][name],
          cost,
        }

        acc[name] = playerEntry
        return acc
      }, {})

      results[position as keyof SeasonPlayerData] = positionEntries
      return results
    },
    { QB: {}, RB: {}, WR: {}, TE: {} },
  )
}

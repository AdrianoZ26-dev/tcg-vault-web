import { useCallback } from 'react'
import { getCards } from '../services/cardService.js'
import { useAsync } from './useAsync.js'

export function useCards(rarity) {
  // useCallback mantiene la misma función mientras no cambie la rareza
  const loader = useCallback(() => getCards(rarity), [rarity])
  const { data, ...rest } = useAsync(loader)
  return { cards: data ?? [], ...rest }
}

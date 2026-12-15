import { getExpansions } from '../services/expansionService.js'
import { useAsync } from './useAsync.js'

export function useExpansions() {
  const { data, ...rest } = useAsync(getExpansions)
  return { expansions: data ?? [], ...rest }
}

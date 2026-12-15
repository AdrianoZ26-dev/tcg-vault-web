import { request } from './apiClient.js'

// Colecciones que nuestra API puede descargar de las APIs externas
export const getCatalogSets = (game) => request(`/catalog-sets?game=${game}`)

export const getImports = () => request('/imports')

export const importCollection = (game, setId, status) =>
  request('/imports', { method: 'POST', body: { game, setId, status } })

export const deleteImport = (expansionId) =>
  request(`/imports/${expansionId}`, { method: 'DELETE' })

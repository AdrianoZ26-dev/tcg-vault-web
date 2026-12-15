import { request } from './apiClient.js'

export const getExpansions = () => request('/expansions')

export const getExpansionById = (id) => request(`/expansions/${id}`)

export const getExpansionCards = (id) => request(`/expansions/${id}/cards`)

export const getExpansionStats = (id) => request(`/expansions/${id}/stats`)

export const createExpansion = (expansion) =>
  request('/expansions', { method: 'POST', body: expansion })

export const updateExpansion = (id, expansion) =>
  request(`/expansions/${id}`, { method: 'PUT', body: expansion })

export const deleteExpansion = (id) => request(`/expansions/${id}`, { method: 'DELETE' })

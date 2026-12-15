import { request } from './apiClient.js'

// Sin rareza se piden todas las cartas
export const getCards = (rarity) => request(rarity ? `/cards?rarity=${rarity}` : '/cards')

export const getCardById = (id) => request(`/cards/${id}`)

// Textos, ataques y demás datos que dio la API externa
export const getCardDetails = (id) => request(`/cards/${id}/details`)

export const getCardTranslation = (id) => request(`/cards/${id}/translation`)

export const createCard = (card) => request('/cards', { method: 'POST', body: card })

export const updateCardStatus = (id, status) =>
  request(`/cards/${id}`, { method: 'PATCH', body: { status } })

// PUT: hay que mandar la carta entera, también lo que no cambia
export const updateCard = (id, card) => request(`/cards/${id}`, { method: 'PUT', body: card })

export const updateCardPrice = (id, price) =>
  request(`/cards/${id}/price`, { method: 'PATCH', body: { price } })

export const deleteCard = (id) => request(`/cards/${id}`, { method: 'DELETE' })

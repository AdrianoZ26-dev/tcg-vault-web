import { request } from './apiClient.js'

// Solo para administradores: con otra cuenta la API responde 403
export const getUsers = () => request('/users')

export const updateUserRole = (id, role) => request(`/users/${id}`, { method: 'PATCH', body: { role } })

export const deleteUser = (id) => request(`/users/${id}`, { method: 'DELETE' })

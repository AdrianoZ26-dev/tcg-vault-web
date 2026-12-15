import { request } from './apiClient.js'

// Las dos devuelven { token, user }
export const registerUser = (data) => request('/auth/register', { method: 'POST', body: data })

export const loginUser = (data) => request('/auth/login', { method: 'POST', body: data })

export const logoutUser = () => request('/auth/logout', { method: 'POST' })

export const getProfile = () => request('/users/me')

export const updateProfile = (profile) => request('/users/me', { method: 'PUT', body: profile })

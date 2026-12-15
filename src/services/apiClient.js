// Único archivo que usa fetch: todos los servicios pasan por aquí
const API_URL = import.meta.env.VITE_API_URL

// AuthProvider guarda aquí el token y qué hacer si la API dice que ya no vale
let token = null
let onSessionExpired = () => {}

export function setToken(value) {
  token = value
}

export function setOnSessionExpired(callback) {
  onSessionExpired = callback
}

export async function request(path, { method = 'GET', body } = {}) {
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_URL}/api/v1${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    // fetch solo falla así cuando no hay conexión con el servidor
    throw new Error('No se puede conectar con la API. Espera un minuto y vuelve a probar')
  }

  if (!response.ok) {
    if (response.status === 401 && token) onSessionExpired()
    // Spring envía el mensaje de nuestra excepción en el campo "message"
    const error = await response.json().catch(() => null)
    throw new Error(error?.message || `Error ${response.status}`)
  }

  // Un 204 no tiene cuerpo
  return response.status === 204 ? null : response.json()
}

export function getImageUrl(imageUrl) {
  return imageUrl ? `${API_URL}${imageUrl}` : null
}

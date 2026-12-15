const priceFormat = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
const dateFormat = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' })

export const formatPrice = (price) => priceFormat.format(price)

export const formatDate = (date) => (date ? dateFormat.format(new Date(date)) : 'Sin fecha')

import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { updateCardPrice } from '../services/cardService.js'
import { formatPrice } from '../utils/format.js'

// Cambia solo el precio (PATCH), sin abrir el formulario completo
export default function PriceForm({ card, onSaved, onCancel }) {
  const { register, handleSubmit, setError, formState } = useForm({ defaultValues: { price: card.price } })
  const { errors, isSubmitting } = formState

  const onSubmit = async ({ price }) => {
    try {
      const saved = await updateCardPrice(card.id, price)
      toast.success(`Precio: ${formatPrice(saved.price)}`)
      onSaved()
    } catch (error) {
      setError('price', { message: error.message })
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        Precio nuevo (€)
        <input
          type="number"
          step="0.01"
          {...register('price', { valueAsNumber: true, validate: (v) => !Number.isNaN(v) || 'Escribe el precio' })}
        />
        {errors.price && <span className="form__error">{errors.price.message}</span>}
      </label>
      <div className="actions">
        <button type="submit" className="button" disabled={isSubmitting}>Guardar precio</button>
        <button type="button" className="button button--outline" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  )
}

import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { createCard, updateCard } from '../services/cardService.js'
import { RARITIES, STATUSES } from '../utils/labels.js'

const EMPTY = { name: '', expansionId: '', cardNumber: '', price: '', rarity: 'COMMON', status: 'OWNED' }

// Con card se edita esa; sin ella, se crea una nueva
export default function CardForm({ card, expansions, onSaved, onCancel }) {
  const { register, handleSubmit, reset, setError, formState } = useForm({
    defaultValues: card ?? EMPTY,
  })
  const { errors, isSubmitting } = formState

  const onSubmit = async (data) => {
    try {
      if (card) {
        // La API da la URL de la imagen, pero guarda solo el nombre del archivo
        const imageFile = card.imageUrl?.split('/').pop() ?? null
        const saved = await updateCard(card.id, { ...data, imageFile })
        toast.success(`${saved.name} guardada`)
      } else {
        const created = await createCard(data)
        toast.success(`${created.name} añadida`)
        reset()
      }
      onSaved()
    } catch (error) {
      // La API comprueba, por ejemplo, que el número exista en la expansión
      setError('root', { message: error.message })
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>{card ? 'Editar carta' : 'Nueva carta'}</h2>
      <label>
        Nombre
        <input {...register('name', { required: 'Escribe el nombre' })} />
        {errors.name && <span className="form__error">{errors.name.message}</span>}
      </label>
      <label>
        Expansión
        <select {...register('expansionId', { required: 'Elige una expansión', setValueAs: (v) => (v ? Number(v) : '') })}>
          <option value="">Elige una</option>
          {expansions.map((expansion) => (
            <option key={expansion.id} value={expansion.id}>
              {expansion.name} ({expansion.totalCards})
            </option>
          ))}
        </select>
        {errors.expansionId && <span className="form__error">{errors.expansionId.message}</span>}
      </label>
      <div className="form__row">
        <label>
          Número
          <input
            type="number"
            {...register('cardNumber', { valueAsNumber: true, validate: (v) => Number.isInteger(v) || 'Escribe un número' })}
          />
          {errors.cardNumber && <span className="form__error">{errors.cardNumber.message}</span>}
        </label>
        <label>
          Precio (€)
          <input
            type="number"
            step="0.01"
            {...register('price', { valueAsNumber: true, validate: (v) => !Number.isNaN(v) || 'Escribe el precio' })}
          />
          {errors.price && <span className="form__error">{errors.price.message}</span>}
        </label>
      </div>
      <label>
        Rareza
        <select {...register('rarity')}>
          {Object.entries(RARITIES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label>
        Estado
        <select {...register('status')}>
          {Object.entries(STATUSES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
      {errors.root && <p className="alert" role="alert">{errors.root.message}</p>}
      <button type="submit" className="button" disabled={isSubmitting}>Guardar carta</button>
      {card && <button type="button" className="button button--outline" onClick={onCancel}>Cancelar</button>}
    </form>
  )
}

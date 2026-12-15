import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { createExpansion, updateExpansion } from '../services/expansionService.js'
import { GAMES } from '../utils/labels.js'

const EMPTY = { name: '', code: '', game: 'POKEMON', totalCards: '', releaseDate: '', inPrint: true }

// Con expansion se edita esa; sin ella, se crea una nueva
export default function ExpansionForm({ expansion, onSaved, onCancel }) {
  const { register, handleSubmit, reset, setError, formState } = useForm({
    // Las importadas pueden no tener fecha, y un input no admite null
    defaultValues: expansion ? { ...expansion, releaseDate: expansion.releaseDate ?? '' } : EMPTY,
  })
  const { errors, isSubmitting } = formState

  const onSubmit = async (data) => {
    try {
      if (expansion) {
        const saved = await updateExpansion(expansion.id, data)
        toast.success(`${saved.name} guardada`)
      } else {
        const created = await createExpansion(data)
        toast.success(`${created.name} creada`)
        reset()
      }
      onSaved()
    } catch (error) {
      // Aquí llegan los 400 y 409 de la API
      setError('root', { message: error.message })
    }
  }

  return (
    <form className="panel form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>{expansion ? 'Editar expansión' : 'Nueva expansión'}</h2>
      <label>
        Nombre
        <input {...register('name', { required: 'Escribe el nombre' })} />
        {errors.name && <span className="form__error">{errors.name.message}</span>}
      </label>
      <div className="form__row">
        <label>
          Código
          <input {...register('code', { required: 'Escribe el código' })} spellCheck="false" />
          {errors.code && <span className="form__error">{errors.code.message}</span>}
        </label>
        <label>
          Total de cartas
          <input
            type="number"
            {...register('totalCards', { valueAsNumber: true, validate: (v) => v >= 1 || 'Mínimo 1' })}
          />
          {errors.totalCards && <span className="form__error">{errors.totalCards.message}</span>}
        </label>
      </div>
      <label>
        Juego
        <select {...register('game')}>
          {Object.entries(GAMES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <label>
        Fecha de salida
        <input type="date" {...register('releaseDate', { required: 'Elige la fecha' })} />
        {errors.releaseDate && <span className="form__error">{errors.releaseDate.message}</span>}
      </label>
      <label className="form__check">
        <input type="checkbox" {...register('inPrint')} />
        Se sigue imprimiendo
      </label>
      {errors.root && <p className="alert" role="alert">{errors.root.message}</p>}
      <button type="submit" className="button" disabled={isSubmitting}>
        {expansion ? 'Guardar cambios' : 'Crear expansión'}
      </button>
      {expansion && <button type="button" className="button button--outline" onClick={onCancel}>Cancelar</button>}
    </form>
  )
}

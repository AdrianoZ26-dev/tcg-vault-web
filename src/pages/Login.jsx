import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation } from 'react-router-dom'
import { toast } from 'sonner'
import CardItem from '../components/CardItem.jsx'
import GameBackground from '../components/GameBackground.jsx'
import GamePicker from '../components/GamePicker.jsx'
import { useAuth } from '../context/AuthContext.js'
import { useCards } from '../hooks/useCards.js'

export default function Login() {
  const { user, login, register: createAccount } = useAuth()
  const location = useLocation()
  const [isNew, setIsNew] = useState(false)
  // El juego elegido también cambia el fondo de esta página
  const [game, setGame] = useState('ONE_PIECE')
  const { cards } = useCards()
  const { register, handleSubmit, setError, clearErrors, formState } = useForm({
    defaultValues: { username: '', password: '' },
  })
  const { errors, isSubmitting } = formState

  const from = location.state?.from
  if (user) return <Navigate to={from ?? '/perfil'} replace />

  const topCards = cards.filter((card) => card.imageUrl).sort((a, b) => b.price - a.price).slice(0, 3)

  const onSubmit = async (data) => {
    try {
      if (isNew) await createAccount({ ...data, favoriteGame: game })
      else await login(data)
      toast.success(isNew ? `Cuenta creada. Hola, ${data.username}` : `Hola de nuevo, ${data.username}`)
    } catch (error) {
      setError('root', { message: error.message })
    }
  }

  const changeMode = () => {
    setIsNew(!isNew)
    clearErrors()
  }

  return (
    <main className="login">
      <GameBackground game={game} />
      <div className="login__inner wrap">
        <div className="fan" aria-hidden="true">
          {topCards.map((card) => <CardItem key={card.id} card={{ ...card, status: null }} />)}
        </div>

        <form className="login__form form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <h1>{isNew ? 'Crea tu cuenta' : 'Entra en tu vault'}</h1>
          {from === '/importar' && <p>Para importar colecciones necesitas una cuenta.</p>}
          <label>
            Usuario
            <input
              {...register('username', {
                required: 'Escribe tu usuario',
                pattern: isNew
                  ? { value: /^[A-Za-z0-9_]{3,20}$/, message: 'De 3 a 20 letras, números o guiones bajos' }
                  : undefined,
              })}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck="false"
            />
            {errors.username && <span className="form__error">{errors.username.message}</span>}
          </label>
          <label>
            Contraseña
            <input
              type="password"
              {...register('password', {
                required: 'Escribe tu contraseña',
                minLength: isNew ? { value: 8, message: 'Mínimo 8 caracteres' } : undefined,
              })}
              autoComplete={isNew ? 'new-password' : 'current-password'}
            />
            {errors.password && <span className="form__error">{errors.password.message}</span>}
          </label>
          {isNew && <GamePicker value={game} onChange={setGame} />}
          {errors.root && <p className="alert" role="alert">{errors.root.message}</p>}
          <button type="submit" className="button" disabled={isSubmitting}>{isNew ? 'Crear cuenta' : 'Entrar'}</button>
          <button type="button" className="link-button" onClick={changeMode}>
            {isNew ? 'Ya tengo cuenta' : 'No tengo cuenta, quiero crear una'}
          </button>
        </form>
      </div>
    </main>
  )
}

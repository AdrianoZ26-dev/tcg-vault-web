import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import Avatar from '../components/Avatar.jsx'
import CardItem from '../components/CardItem.jsx'
import CardPicker from '../components/CardPicker.jsx'
import GameBackground from '../components/GameBackground.jsx'
import GamePicker from '../components/GamePicker.jsx'
import { useAuth } from '../context/AuthContext.js'
import { useCards } from '../hooks/useCards.js'
import { GAMES, MATS } from '../utils/labels.js'

const SHOWCASE_SIZE = 3

export default function Profile() {
  const { user, isAdmin, saveProfile, logout } = useAuth()
  const { cards, error: cardsError } = useCards()
  // Copia del perfil: se ve en la página al momento, pero no se guarda hasta pulsar el botón
  const [draft, setDraft] = useState(user)
  const [picking, setPicking] = useState('showcase')
  const [saving, setSaving] = useState(false)

  const change = (changes) => setDraft((current) => ({ ...current, ...changes }))
  const changed = JSON.stringify(draft) !== JSON.stringify(user)

  // Enseña el tapete elegido y, al salir sin guardar, deja el del usuario
  useEffect(() => {
    document.documentElement.dataset.mat = draft.mat
    return () => {
      document.documentElement.dataset.mat = user.mat
    }
  }, [draft.mat, user.mat])

  const toggleCard = ({ imageUrl }) => {
    if (picking === 'avatar') {
      change({ avatarUrl: draft.avatarUrl === imageUrl ? null : imageUrl })
    } else if (draft.showcase.includes(imageUrl)) {
      change({ showcase: draft.showcase.filter((url) => url !== imageUrl) })
    } else if (draft.showcase.length === SHOWCASE_SIZE) {
      toast.info('En la vitrina caben 3 cartas. Quita una para poner otra.')
    } else {
      change({ showcase: [...draft.showcase, imageUrl] })
    }
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      const profile = { ...draft, displayName: draft.displayName.trim() }
      await saveProfile(profile)
      setDraft(profile)
      toast.success('Perfil guardado')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="profile">
      <GameBackground game={draft.favoriteGame} />
      <section className="profile__head wrap">
        <div className="profile__card">
          <Avatar name={draft.displayName || user.username} imageUrl={draft.avatarUrl} large />
          <div>
            <h1>{draft.displayName || user.username}</h1>
            <p>@{user.username}</p>
            {isAdmin && <span className="role">Administrador</span>}
            <p>Colecciona {GAMES[draft.favoriteGame]}</p>
            <button type="button" className="button button--ghost" onClick={logout}>Cerrar sesión</button>
          </div>
        </div>
        <div className="fan">
          {Array.from({ length: SHOWCASE_SIZE }, (_, index) => {
            const imageUrl = draft.showcase[index]
            if (!imageUrl) return <span key={index} className="slot fan__empty">Hueco libre</span>
            const card = cards.find((item) => item.imageUrl === imageUrl)
            return <CardItem key={index} card={card ?? { name: 'Carta de la vitrina', rarity: 'COMMON', imageUrl }} />
          })}
        </div>
      </section>

      <form className="profile__editor wrap" onSubmit={handleSave}>
        <div className="panel form">
          <h2>Personaliza tu perfil</h2>
          <label>
            Nombre que se ve
            <input
              value={draft.displayName}
              maxLength={30}
              required
              onChange={(event) => change({ displayName: event.target.value })}
            />
          </label>
          <GamePicker value={draft.favoriteGame} onChange={(favoriteGame) => change({ favoriteGame })} />
          <fieldset className="picker">
            <legend>Tapete</legend>
            <div className="mats">
              {Object.entries(MATS).map(([mat, label]) => (
                <button key={mat} type="button" aria-pressed={draft.mat === mat} onClick={() => change({ mat })}>
                  <span className="mats__sample" data-mat={mat} />
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="button" disabled={!changed || saving}>
            {saving ? 'Guardando…' : 'Guardar cambios'}
          </button>
        </div>

        <div className="panel profile__cards">
          <div className="chips chips--light">
            <button type="button" className="chip" aria-pressed={picking === 'showcase'} onClick={() => setPicking('showcase')}>
              Vitrina ({draft.showcase.length} de {SHOWCASE_SIZE})
            </button>
            <button type="button" className="chip" aria-pressed={picking === 'avatar'} onClick={() => setPicking('avatar')}>
              Avatar
            </button>
          </div>
          {cardsError && <p className="alert" role="alert">{cardsError}</p>}
          {cards.length > 0 && (
            <CardPicker
              cards={cards}
              selected={picking === 'avatar' ? [draft.avatarUrl] : draft.showcase}
              onToggle={toggleCard}
            />
          )}
        </div>
      </form>
    </main>
  )
}

import { useState } from 'react'
import { EffectCards, Keyboard } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-cards'
import { formatPrice } from '../utils/format.js'
import CardItem from './CardItem.jsx'

// Mazo que se pasa arrastrando, con las flechas o con el teclado
export default function CardDeck({ cards }) {
  const [swiper, setSwiper] = useState(null)
  const [index, setIndex] = useState(0)
  const card = cards[index]
  if (!card) return null

  return (
    <div className="deck" role="group" aria-label="Tus cartas más valiosas">
      <Swiper
        modules={[EffectCards, Keyboard]}
        effect="cards"
        grabCursor
        keyboard
        cardsEffect={{ slideShadows: false }}
        onSwiper={setSwiper}
        onSlideChange={({ activeIndex }) => setIndex(activeIndex)}
      >
        {cards.map((item) => <SwiperSlide key={item.id}><CardItem card={item} /></SwiperSlide>)}
      </Swiper>
      <div className="deck__caption">
        <button type="button" className="deck__arrow" aria-label="Carta anterior" disabled={index === 0} onClick={() => swiper.slidePrev()}>
          ←
        </button>
        <p aria-live="polite"><strong>{card.name}</strong>{formatPrice(card.price)}</p>
        <button type="button" className="deck__arrow" aria-label="Carta siguiente" disabled={index === cards.length - 1} onClick={() => swiper.slideNext()}>
          →
        </button>
      </div>
    </div>
  )
}

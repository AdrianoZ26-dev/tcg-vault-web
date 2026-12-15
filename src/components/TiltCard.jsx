import Tilt from 'react-parallax-tilt'
import CardItem from './CardItem.jsx'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// La carta se inclina y brilla según dónde está el ratón
export default function TiltCard({ card }) {
  return (
    <Tilt
      tiltEnable={!reducedMotion}
      glareEnable={!reducedMotion}
      glareMaxOpacity={0.45}
      glarePosition="all"
      glareBorderRadius="12px"
      tiltMaxAngleX={14}
      tiltMaxAngleY={14}
      scale={reducedMotion ? 1 : 1.05}
    >
      <CardItem card={card} />
    </Tilt>
  )
}

// Letras con las que la API marca las energías dentro de un texto: "{G}{C}"
const LETTERS = {
  G: 'Planta', R: 'Fuego', W: 'Agua', L: 'Rayo', P: 'Psíquico', F: 'Lucha',
  D: 'Oscura', M: 'Metálica', N: 'Dragón', Y: 'Hada', C: 'Incolora',
}

function Energy({ type }) {
  // "Psíquico" -> "psiquico", para usarlo como clase
  const name = type.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  return <span className={`energy energy--${name}`} role="img" aria-label={type} title={type} />
}

export default function EnergyCost({ cost }) {
  return <span className="energy-cost">{cost.map((type, index) => <Energy key={index} type={type} />)}</span>
}

// Cambia cada "{G}" del texto por su energía
export function TextWithEnergy({ children }) {
  return children.split(/\{([A-Z])\}/).map((part, index) => {
    if (index % 2 === 0) return part
    return LETTERS[part] ? <Energy key={index} type={LETTERS[part]} /> : `{${part}}`
  })
}

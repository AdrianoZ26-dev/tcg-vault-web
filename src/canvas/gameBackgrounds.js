import { SAKURA_SHADERS } from './sakuraShaders.js'

// Cada juego cambia dos trozos del shader original: la forma de la partícula y el color de la luz.
// coord es el punto dentro de la partícula, r < 0 es "dentro de la forma" y col es su color.
const FRAGMENT = SAKURA_SHADERS.sakura_point_fsh
const SHAPE_START = FRAGMENT.indexOf('    //angle = 15 degree')
const SHAPE_END = FRAGMENT.indexOf('    col = col * diffuse + specular;')
const LIGHT = 'vec3(0.96, 0.98, 1.0) * 1.5'

function withShape(shape, light) {
  return {
    ...SAKURA_SHADERS,
    sakura_point_fsh: FRAGMENT.slice(0, SHAPE_START) + shape + FRAGMENT.slice(SHAPE_END),
    bg_fsh: SAKURA_SHADERS.bg_fsh.replace(LIGHT, light),
  }
}

const POKE_BALL = `
    float r = length(coord) / 0.5 - 1.0;
    if(r > rstop) discard;
    float center = length(coord);
    vec3 col = coord.y > 0.0 ? vec3(0.85, 0.05, 0.04) : vec3(0.85);
    if(abs(coord.y) < 0.05 || center < 0.17) col = vec3(0.02);
    if(center < 0.11) col = vec3(0.9);
`

// El tamaño de cada partícula es aleatorio (0.9 a 1.0): sirve para repartir los cinco colores de maná
const MANA = `
    float r = length(coord) / 0.34 - 1.0;
    if(r > rstop) discard;
    float kind = (psize - 0.9) * 50.0;
    vec3 col = vec3(0.9, 0.8, 0.5);
    if(kind > 4.0) col = vec3(0.05, 0.3, 0.9);
    else if(kind > 3.0) col = vec3(0.22, 0.1, 0.3);
    else if(kind > 2.0) col = vec3(0.9, 0.12, 0.05);
    else if(kind > 1.0) col = vec3(0.05, 0.5, 0.15);
    col *= 1.3 - length(coord - vec2(-0.1, 0.1)) * 1.8;
`

const CARD_BACK = `
    vec2 card = abs(coord) / vec2(0.36, 0.52);
    float r = max(card.x, card.y) - 1.0;
    if(r > rstop) discard;
    float oval = length(coord / vec2(0.2, 0.3));
    vec3 col = vec3(0.42, 0.16, 0.04);
    if(r > -0.12) col = vec3(0.75, 0.48, 0.14);
    if(oval < 1.0) col = vec3(0.75, 0.48, 0.14);
    if(oval < 0.8) col = vec3(0.03, 0.01, 0.01);
`

export const GAME_SHADERS = {
  ONE_PIECE: SAKURA_SHADERS,
  POKEMON: withShape(POKE_BALL, 'vec3(0.25, 0.6, 1.0) * 1.2'),
  MAGIC: withShape(MANA, 'vec3(0.5, 0.3, 1.0) * 1.2'),
  YUGIOH: withShape(CARD_BACK, 'vec3(1.0, 0.6, 0.2) * 1.2'),
}

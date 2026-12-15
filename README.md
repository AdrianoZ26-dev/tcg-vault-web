# TCG Vault Web

Web en React para gestionar una colección de cartas. Consume la API de Spring Boot `tcg-vault-api`.

## Cómo arrancarla

1. Arranca la API en el puerto 8081: `.\mvnw.cmd spring-boot:run` dentro de `tcg-vault-api`.
2. En esta carpeta: `npm install` (solo la primera vez) y `npm run dev`.
3. Abre http://localhost:5173

La dirección de la API está en `.env` (`VITE_API_URL`).

## Estructura

- `src/services`: llamadas a la API. Solo `apiClient.js` usa `fetch`.
- `src/context`: sesión del usuario. `useAuth()` la da en cualquier componente.
- `src/hooks`: carga de datos, con sus estados de carga y error.
- `src/pages`: una página por ruta.
- `src/components`: piezas que se reutilizan en las páginas.
- `src/utils`: textos de los enum y formato de precios y fechas.
- `src/styles`: Sass dividido en partes. Los colores están en `_tokens.scss` y los de cada tapete, en `_themes.scss`.

## Librerías

- `react-router-dom`: navegación entre páginas.
- `react-hook-form`: formularios y sus validaciones.
- `sonner`: avisos al crear, modificar o borrar.
- `swiper`: mazo de cartas deslizable del resumen (`CardDeck`).
- `react-parallax-tilt`: cartas que se inclinan y brillan (`TiltCard`).
- `@number-flow/react`: valor de la colección con cifras animadas (`AnimatedPrice`).

## Cuentas

Cada usuario tiene su colección y empieza con todas las cartas en «Me falta». Sin sesión solo se puede mirar:
marcar cartas y las páginas `/importar` y `/perfil` necesitan sesión. El token se guarda en `localStorage` y `apiClient.js` lo envía en cada petición.
En el perfil se elige nombre, juego favorito (cambia el fondo), tapete (cambia los colores), avatar y vitrina de 3 cartas.

Un administrador ve además «Usuarios» (cambiar roles y borrar cuentas), «Quitar» en las importadas y los botones para
crear, editar y borrar cartas y expansiones. Ocultar los botones es solo comodidad: quien de verdad lo impide es la API, con un 403.

## Fondos animados

Cada expansión lleva detrás un canvas WebGL según su juego. El motor es un pen público de CodePen:
https://codepen.io/at80/pen/kyOdeK. Las formas y colores de cada juego están en `src/canvas/gameBackgrounds.js`.

## Pendiente

Peticiones en los servicios: 17 sin body (mínimo 10) y 11 con body (mínimo 7).

- [x] Editar una expansión.
- [x] Importar colecciones de Pokémon y One Piece.
- [x] Cuentas, roles y perfil personalizable.
- [x] Carta en grande con su ficha completa (`CardModal`).
- [x] Editar una carta: `PUT /cards/{id}`.
- [x] Cambiar el precio: `PATCH /cards/{id}/price`.
- [x] Buscador de cartas por nombre y filtro por estado.
- [x] Gráfica en el resumen: cartas por rareza (`RarityChart`).

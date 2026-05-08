// Seleccionamos el contenedor del tablero
const tablero = document.getElementById('tablero');

// Las piezas iniciales ordenadas por fila y columna
// Las filas 0 y 7 son las filas con piezas, el resto están vacías
const piezasNegras = ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'];
const piezasBlancas = ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖'];

// Bucle de filas (8 filas)
for (let fila = 0; fila < 8; fila++) {

  // Bucle de columnas (8 columnas por fila)
  for (let columna = 0; columna < 8; columna++) {

    // Creamos un div por cada casilla
    const casilla = document.createElement('div');
    casilla.classList.add('casilla');

    // LÓGICA MAESTRA: si fila + columna es par → blanca, si es impar → negra
    if ((fila + columna) % 2 === 0) {
      casilla.classList.add('blanca');
    } else {
      casilla.classList.add('negra');
    }

    // BONUS: colocamos las piezas en las filas correctas
    if (fila === 0) {
      casilla.textContent = piezasNegras[columna];
    } else if (fila === 1) {
      casilla.textContent = '♟'; // Peones negros
    } else if (fila === 6) {
      casilla.textContent = '♙'; // Peones blancos
    } else if (fila === 7) {
      casilla.textContent = piezasBlancas[columna];
    }

    // Añadimos la casilla al tablero
    tablero.appendChild(casilla);
  }
}

//contenedor del tablero
const tablero = document.getElementById('tablero');

//Las piezas iniciales ordenadas por fila y columna
//Las filas 0 y 7 son las filas con piezas, el resto están vacías
const piezasNegras = ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'];
const piezasBlancas = ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖'];

//bucle de filas
for (let fila = 0; fila < 8; fila++)
  {
  //y columnas
  for (let columna = 0; columna < 8; columna++)
    {

    //div por cada casilla y hace par e impar
    const casilla = document.createElement('div');
    casilla.classList.add('casilla');

    if ((fila + columna) % 2 === 0)
      {
      casilla.classList.add('blanca');
      }

    else
      {
      casilla.classList.add('negra');
      }

    //BONUS
    //pone las piezas negras especiales que salen arriba en el codigo en esta fila
    if (fila === 0)
      {
      casilla.textContent = piezasNegras[columna];
      }

    else if (fila === 1)
      {
      //pone peones negros en la fila 1
      casilla.textContent = '♟';
      }

    //equivalente con los peones negros pero en al fila
    else if (fila === 6)
      {
      casilla.textContent = '♙'; // Peones blancos
      }
    
    //y lo mismo a las piezas especiales pero en blanca, poniendolas en fila 7
    else if (fila === 7)
      {
      casilla.textContent = piezasBlancas[columna];
      }

    //esto añade la casilla al tablero
    tablero.appendChild(casilla);
  }
}

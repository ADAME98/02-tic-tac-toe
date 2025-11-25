 import { WINNER_COMBOS } from '../components/constants.js'
  
 export const checkWinnerFrom = (boardToCheck) => {
      // Recorremos todas las combinaciones ganadoras
      // para ver si alguna la cumple el tablero
    for (const combo of WINNER_COMBOS) {
      const [a, b, c] = combo
      if (
        boardToCheck[a] && // Si no es null
        boardToCheck[a] === boardToCheck[b] && // Si son iguales
        boardToCheck[a] === boardToCheck[c] // Si son iguales
      ) {
        return boardToCheck[a] // Devuelve el ganador
      }
    }
    return null // No hay ganador
  }

  export const checkEndGame = (newBoard) => {
    // Revisa si hay un empate
    return newBoard.every((square) => square !== null)
  }
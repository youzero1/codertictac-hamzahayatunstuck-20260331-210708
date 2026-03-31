'use client'

import { useState } from 'react'
import './TicTacToe.css'

type Player = 'X' | 'O' | null
type Board = Player[]

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6], // Diagonals
]

export default function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X')
  const [winner, setWinner] = useState<Player>(null)
  const [isDraw, setIsDraw] = useState(false)

  const checkWinner = (board: Board): Player => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a]
      }
    }
    return null
  }

  const handleCellClick = (index: number) => {
    if (board[index] || winner || isDraw) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)

    const gameWinner = checkWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
    } else if (newBoard.every(cell => cell !== null)) {
      setIsDraw(true)
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setIsDraw(false)
  }

  return (
    <div className="game-container">
      <h1 className="title">Tic Tac Toe</h1>

      {(winner || isDraw) && (
        <div className="status">
          {winner ? `Player ${winner} Wins!` : "It's a Draw!"}
        </div>
      )}

      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`cell ${cell?.toLowerCase()}`}
            onClick={() => handleCellClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>

      <div className="info">
        {!winner && !isDraw && <p>Current Player: <span className={currentPlayer.toLowerCase()}>{currentPlayer}</span></p>}
        <button className="reset-btn" onClick={resetGame}>
          New Game
        </button>
      </div>
    </div>
  )
}

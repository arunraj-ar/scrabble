import React from 'react';
import { useState } from 'react'
import "./App.css"
import { BOARD_SIZE } from './utils/constants'
import {
  createBoard,
  getCellStyle,
  createPlayerTiles,
  createScoreBoard,
  calculatePlayerScore
} from './utils/common'

const createEmptyPlayerPlacements = () => (
  Object.fromEntries(
    Object.keys(createScoreBoard()).map((player) => [player, []])
  )
);


function App() {
  const [board, setBoard] = useState(() => createBoard(BOARD_SIZE));
  const [activePlayer, setActivePlayer] = useState("player1");
  const [playerTiles, setPlayerTiles] = useState(createPlayerTiles);
  const [scoreBoard, setScoreBoard] = useState(() => createScoreBoard())
  const [playerPlacements, setPlayerPlacements] = useState(createEmptyPlayerPlacements);

  const handleNextPlayer = () => {
    setActivePlayer(prev => {
      const nextPlayer = `player${(parseInt(prev.slice(-1)) % 4) + 1}`;
      return nextPlayer;
    })
  }

  const handleResetGame = () => {
    setBoard(createBoard(BOARD_SIZE));
    setActivePlayer("player1");
    setPlayerTiles(createPlayerTiles());
    setScoreBoard(createScoreBoard());
    setPlayerPlacements(createEmptyPlayerPlacements());
  }

  return (
    <main className="scrabble-game">
      <div className="board">
        {Object.entries(board).map(([key, cellData], idx) => (<div key={key} style={{ background: `${getCellStyle(cellData.letter)}` }} className="cell">{cellData.letter}</div>))}
      </div>
      <div className="score-board">
        {Object.keys(scoreBoard).map((player) => (
          <div key={player} className={`score ${activePlayer === player ? "active-player" : ""}`}>
            {player}: {calculatePlayerScore(playerPlacements[player] ?? [])}
          </div>
        ))}
        <div className="player-tiles">
        <p>Active Player: {activePlayer}</p>
        <div>
          <p>Player Tiles: {playerTiles[activePlayer].join(", ")}</p> 
        </div>
        <button onClick={handleNextPlayer}>Next Player</button>
        <button onClick={handleResetGame}>Reset Game</button>
        </div>

      </div>


    </main>
  )
}

export default App

import { useState } from 'react';
import Board, { calculateWinner } from './Board';

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });

  const result = calculateWinner(squares);
  const xTurn = squares.filter(Boolean).length % 2 === 0;

  let status;
  if (result?.winner) status = `${result.winner} wins! 🎉`;
  else if (result) status = "It's a draw!";
  else status = `${xTurn ? 'X' : 'O'}'s turn`;

  function handlePlay(next) {
    const res = calculateWinner(next);
    if (res !== null) {
      setScores(s => ({
        ...s,
        ...(res.winner ? { [res.winner]: s[res.winner] + 1 } : { D: s.D + 1 })
      }));
    }
    setSquares(next);
  }

  function reset() { setSquares(Array(9).fill(null)); }
  function clearScores() { setScores({ X: 0, O: 0, D: 0 }); reset(); }

  return (
    <div className="app">
      <h1>Tic-Tac-Toe</h1>

      <div className="scores">
        <div className="score-item x">
          <span className="label">Player X</span>
          <span className="value">{scores.X}</span>
        </div>
        <div className="score-item">
          <span className="label">Draws</span>
          <span className="value">{scores.D}</span>
        </div>
        <div className="score-item o">
          <span className="label">Player O</span>
          <span className="value">{scores.O}</span>
        </div>
      </div>

      <p className="status">{status}</p>
      <Board squares={squares} onPlay={handlePlay} />

      <div className="actions">
        <button onClick={reset}>New game</button>
        <button onClick={clearScores}>Clear scores</button>
      </div>
    </div>
  );
}
import Square from './Square';

const WINNING_LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

export function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[b] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  if (squares.every(Boolean)) return { winner: null, line: [] };
  return null;
}

export default function Board({ squares, onPlay }) {
  const result = calculateWinner(squares);
  const winLine = result?.line || [];

  return (
    <div className="board">
      {squares.map((val, i) => (
        <Square
          key={i}
          value={val}
          highlight={winLine.includes(i)}
          onClick={() => {
            if (val || result) return;
            const next = squares.slice();
            const xTurn = squares.filter(Boolean).length % 2 === 0;
            next[i] = xTurn ? 'X' : 'O';
            onPlay(next);
          }}
        />
      ))}
    </div>
  );
}
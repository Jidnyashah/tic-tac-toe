export default function Square({ value, onClick, highlight }) {
  return (
    <button
      className={`square ${value ? value.toLowerCase() : ''} ${highlight ? 'win' : ''}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}
import { useState } from "react";
import Board from "./board";

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description = move > 0 ? "Go to move #" + move : "Go to game start";
    return (
      <li key={move} style={{ marginBottom: "8px" }}>
        <button
          className="btn btn-outline-light btn-sm w-100"
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <h1
          className="mb-4 fw-bold"
          style={{ color: "#f4a261", textShadow: "1px 1px 2px #000" }}
        >
          Tic Tac: Silksong
        </h1>

        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>

      <div
        className="card position-fixed end-0 top-0 h-100"
        style={{ width: "250px", border: "2px solid #f4a261" }}
      >
        <div
          className="card-header fw-bold fs-6"
          style={{ backgroundColor: "#f4a261", color: "#fff" }}
        >
          Moves
        </div>
        <div
          className="card-body overflow-auto p-2"
          style={{ maxHeight: "calc(100% - 56px)", backgroundColor: "#222" }}
        >
          <ol className="mb-0 text-light">{moves}</ol>
        </div>
      </div>
    </>
  );
}

import sherma from "./assets/sherma.png";
import shakra from "./assets/shakra.png";

export default function Square({ value, onSquareClick }) {
  let content = null;
  if (value === "Sherma") {
    content = <img src={sherma} alt="Sherma" />;
  } else if (value === "Shakra") {
    content = <img src={shakra} alt="Shakra" />;
  }

  return (
    <button onClick={onSquareClick} className="square">
      {content}
    </button>
  );
}

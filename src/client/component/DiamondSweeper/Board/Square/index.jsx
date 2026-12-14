import React from "react";
import { DIAMOND } from "../../constants";
import "./index.css";
const getDirection = (diamondIndexes, index, size) => {
  var nearestIndex = diamondIndexes.find(
    (item) => Math.floor(item / size) === Math.floor(index / size),
  );
  var isSquareAbove = diamondIndexes.find(
    (item) => Math.floor(item / size) < Math.floor(index / size),
  );
  if (nearestIndex > -1) {
    return nearestIndex > index ? "right" : "left";
  } else if (isSquareAbove !== undefined) {
    return "top";
  } else {
    return "bottom";
  }
};

const Square = ({
  value,
  index,
  updateScore,
  diamondIndexes,
  lastClicked,
  opened,
  boardSize,
}) => {
  const direction = getDirection(diamondIndexes, index, boardSize);

  const hint = { left: "←", right: "→", top: "↑", bottom: "↓" }[direction];
  const found = opened && value === DIAMOND;
  const label = !opened
    ? "Covered"
    : found
      ? "Diamond"
      : lastClicked
        ? "Arrow " + direction
        : "Empty";
  return (
    <li>
      <button
        className={found ? "found" : ""}
        disabled={opened}
        aria-label={`Tile ${index + 1}: ${label}`}
        onClick={() => updateScore(index)}
      >
        {!opened ? (
          "?"
        ) : found ? (
          <span className="gem" />
        ) : lastClicked ? (
          hint
        ) : null}
      </button>
    </li>
  );
};
export default Square;

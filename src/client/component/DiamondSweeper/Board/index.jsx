import React from "react";
import PropTypes from "prop-types";
import Square from "./Square";
import Modal from "../../../common/Modal";
import Notification from "../../../common/Notification";
import { randomizeBoard } from "../utils";
import { DIAMOND } from "../constants";
import "./board.css";

class Board extends React.Component {
  constructor(props) {
    super(props);
    this.state = this.initialState(true);
  }

  initialState(restore) {
    const size = this.props.BOARD_SIZE;
    if (restore) {
      try {
        const history = JSON.parse(localStorage.getItem("diamondSweeper"));
        if (
          Array.isArray(history) &&
          history.length &&
          history.every(
            ({ squares }, step) =>
              Array.isArray(squares) &&
              squares.length === size ** 2 &&
              squares.every(
                (cell) =>
                  typeof cell.opened === "boolean" &&
                  [null, DIAMOND].includes(cell.value),
              ) &&
              squares.filter((cell) => cell.opened).length === step &&
              squares.filter((cell) => cell.value === DIAMOND).length === size,
          )
        ) {
          return {
            history,
            stepNumber: history.length - 1,
            notificationMessage: "",
          };
        }
      } catch {
        // Private browsing or a damaged save must not block play.
      }
    }
    const squares = randomizeBoard(size).map((value) => ({
      value,
      opened: false,
    }));
    return { history: [{ squares }], stepNumber: 0, notificationMessage: "" };
  }

  // update score on square click
  updateScore = (index) => {
    //Creating a new copy of state then making changes
    const history = this.state.history.slice(0, this.state.stepNumber + 1);
    const current = history[history.length - 1];
    const squares = current.squares.slice();

    squares[index] = { ...squares[index], opened: true };
    this.setState({
      history: history.concat([
        {
          squares: squares,
        },
      ]),
      stepNumber: history.length,
      notificationMessage: "",
    });
  };

  jumpTo = (step, desc) => {
    this.setState({
      stepNumber: step,

      notificationMessage: desc,
    });
  };

  //save in local storage
  saveProgress = () => {
    try {
      localStorage.setItem(
        "diamondSweeper",
        JSON.stringify(this.state.history.slice(0, this.state.stepNumber + 1)),
      );
      this.setState({ notificationMessage: "Progress saved!" });
    } catch {
      this.setState({
        notificationMessage:
          "Storage unavailable. Keep this tab open to continue.",
      });
    }
  };

  clearBoard = () => {
    const next = this.initialState(false);
    try {
      localStorage.removeItem("diamondSweeper");
    } catch {
      next.notificationMessage = "The old save could not be removed.";
    }
    this.setState(next);
  };

  loadButtons = () => {
    return (
      <div className="btn-container">
        <button onClick={this.saveProgress}>Save game</button>
        <button onClick={this.clearBoard}>New game</button>
      </div>
    );
  };

  getStepList = () => {
    let moves;
    if (this.state.history.length > 1) {
      moves = this.state.history.map((step, move) => {
        const desc = move ? "Go to move #" + move : "Go to game start";
        return (
          <li key={move}>
            <button onClick={() => this.jumpTo(move, desc)}>{desc}</button>
          </li>
        );
      });
    }
    return moves;
  };

  render() {
    const { history, stepNumber } = this.state;
    const current = history[this.state.stepNumber];
    const squares = current.squares;
    const lastClicked =
      stepNumber === 0
        ? -1
        : squares.findIndex(
            (cell, i) =>
              cell.opened && !history[stepNumber - 1].squares[i].opened,
          );

    // calculate score based on unopened
    const score = squares.filter((s) => !s.opened).length;

    //Check Status
    const isComplete =
      squares.filter((s) => s.opened && s.value === DIAMOND).length ===
      this.props.BOARD_SIZE;

    // cal the nearest hidden diamond
    const unopenedDiamondIndexes = squares.flatMap((cell, i) =>
      !cell.opened && cell.value === DIAMOND ? [i] : [],
    );

    return (
      <>
        <div className="score" role="status">
          <span>
            ◆ {this.props.BOARD_SIZE - unopenedDiamondIndexes.length} /{" "}
            {this.props.BOARD_SIZE}
          </span>
          <span>Moves {this.state.stepNumber}</span>
          <span>Score {score}</span>
        </div>
        <ul className="board">
          {squares.map((square, index) => (
            <Square
              key={index}
              boardSize={this.props.BOARD_SIZE}
              value={square.value}
              opened={square.opened}
              updateScore={this.updateScore}
              index={index}
              diamondIndexes={unopenedDiamondIndexes}
              lastClicked={lastClicked === index}
            />
          ))}
        </ul>

        {this.loadButtons()}
        <details className="status-info">
          <summary>Move history</summary>
          <ol>{this.getStepList()}</ol>
        </details>
        {isComplete && (
          <Modal
            heading="All diamonds found!"
            body={`Score: ${score} `}
            buttonClick={{
              onClick: this.clearBoard,
              text: "Restart",
            }}
          />
        )}
        <Notification message={this.state.notificationMessage} />
      </>
    );
  }
}

// Specifies the default values for props:
Board.defaultProps = {
  BOARD_SIZE: 8,
};

Board.propTypes = {
  BOARD_SIZE: PropTypes.number,
};

export default Board;

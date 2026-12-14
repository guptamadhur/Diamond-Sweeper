import React from "react";
import "./index.css";
import Board from "./Board";
import { SUMMARY } from "./constants";

const DiamondSweeper = () => {
  return (
    <div className="diamond-sweeper-container">
      <div className="gem" aria-hidden="true"></div>
      <h1>Diamond Sweeper</h1>
      <p>{SUMMARY}</p>
      <Board />
    </div>
  );
};

export default DiamondSweeper;

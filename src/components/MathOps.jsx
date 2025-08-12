import React from "react";
import { calculatorButtons } from "../globals/calculator-button-data";

const MathOps = ({ percent, square }) => {
  const squareModuloList = calculatorButtons.slice(2, 4);
  return (
    <div className="math-ops-container">
      <div onClick={percent}>{squareModuloList[0].text}</div>
      <div onClick={square}>{squareModuloList[1].text}</div>
    </div>
  );
};

export default MathOps;

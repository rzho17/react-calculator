import React from "react";
import { calculatorButtons } from "../globals/calculator-button-data";

const MathOps = () => {
  const squareModuloList = calculatorButtons.slice(2, 4);
  return (
    <div className="math-ops-container">
      <div>{squareModuloList[0].text}</div>
      <div>{squareModuloList[1].text}</div>
    </div>
  );
};

export default MathOps;

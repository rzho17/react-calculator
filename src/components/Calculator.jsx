import React from "react";
import { calculatorButtons } from "../globals/calculator-button-data";

const Calculator = () => {
  const memoryList = calculatorButtons.slice(4, 9);
  const clearList = calculatorButtons.slice(0, 2);
  const squareModuloList = calculatorButtons.slice(2, 4);
  const numbersList = calculatorButtons.slice(9, 21);
  const operatorList = calculatorButtons.slice(21, calculatorButtons.length);

  return (
    <div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
};

export default Calculator;

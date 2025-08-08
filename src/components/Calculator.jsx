import React from "react";
import Button from "./button";
import Numbers from "./Numbers";
import Operators from "./Operators";
import Clears from "./Clears";
import MathOps from "./MathOps";
import Screen from "./Screen";
import { calculatorButtons } from "../globals/calculator-button-data";

const Calculator = () => {
  const memoryList = calculatorButtons.slice(4, 9);

  return (
    <div id="calculator">
      <Screen />
      <div className="memory-container">
        {memoryList.map((item, i) => {
          return <Button key={i} text={item.text} name={"memory"} />;
        })}
      </div>
      <div className="button-container">
        <Clears />
        <MathOps />
        <Operators />
        <Numbers />
      </div>
    </div>
  );
};

export default Calculator;

import React from "react";
import { calculatorButtons } from "../globals/calculator-button-data";
import Button from "./button";

const Operators = () => {
  const operatorList = calculatorButtons.slice(21, calculatorButtons.length);
  return (
    <div className="operator-container">
      {operatorList.map((ope, idx) => {
        return <Button key={idx} text={ope.text} name={"operator"} />;
      })}
    </div>
  );
};

export default Operators;

import React from "react";
import { calculatorButtons } from "../globals/calculator-button-data";
import Button from "./button";

const Numbers = () => {
  const numbersList = calculatorButtons.slice(9, 21);
  return (
    <div className="number-container">
      {numbersList.map((num, idx) => {
        return <Button key={idx} text={num.text} name={"num"} />;
      })}
    </div>
  );
};

export default Numbers;

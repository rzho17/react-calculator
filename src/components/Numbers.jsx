import React from "react";
import { calculatorButtons } from "../globals/calculator-button-data";
import Button from "./button";

const Numbers = ({ funcs, decimal, sign }) => {
  const numbersList = calculatorButtons.slice(9, 19);
  // const numbersList = calculatorButtons.slice(9, 21);
  return (
    <div className="number-container">
      {numbersList.map((num, idx) => {
        return <Button key={idx} text={num.text} name={"num"} func={funcs} />;
      })}
      <Button text={"."} name={"num"} func={decimal} />
      <Button text={"+/-"} name={"num"} func={sign} />
    </div>
  );
};

export default Numbers;

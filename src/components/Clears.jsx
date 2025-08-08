import React from "react";
import Button from "./button";
import { calculatorButtons } from "../globals/calculator-button-data";

const Clears = () => {
  const clearList = calculatorButtons.slice(0, 2);

  return (
    <div className="clear-container">
      {clearList.map((item, i) => {
        return <Button key={i} text={item.text} name={"clear"} />;
      })}
    </div>
  );
};

export default Clears;

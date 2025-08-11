import React from "react";
import Button from "./button";
import { calculatorButtons } from "../globals/calculator-button-data";

const Clears = ({ funcs }) => {
  const clearList = calculatorButtons.slice(0, 2);

  return (
    <div className="clear-container">
      {clearList.map((item, i) => {
        return (
          <Button key={i} text={item.text} name={"clear"} func={funcs[i]} />
        );
      })}
    </div>
  );
};

export default Clears;

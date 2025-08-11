import React from "react";
import Button from "./button";
import { calculatorButtons } from "../globals/calculator-button-data";

const Memory = ({ funcs }) => {
  const memoryList = calculatorButtons.slice(4, 9);
  return (
    <div className="memory-container">
      {memoryList.map((item, i) => {
        return (
          <Button key={i} text={item.text} name={"memory"} func={funcs[i]} />
        );
      })}
    </div>
  );
};

export default Memory;

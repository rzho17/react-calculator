import React, { useEffect, useState } from "react";
import Button from "./button";
import Numbers from "./Numbers";
import Operators from "./Operators";
import Clears from "./Clears";
import MathOps from "./MathOps";
import Screen from "./Screen";
import Memory from "./Memory";

const Calculator = () => {
  const [currentNum, setCurrentNum] = useState("");
  const [prevNum, setPrevNum] = useState("");
  const checkNumRegex = /^\d+$/;

  // store all values into current num string
  // evaluate once = press
  // if not + - / * then do the operation like % on the current num
  // add that num to the string
  // ensure multiple operations can't be done in a row
  useEffect(() => {
    console.log(currentNum);
  }, [currentNum]);

  const checkNum = () => {
    const finalChar = currentNum.slice(-1);

    return checkNumRegex.test(finalChar);
  };

  const pushAdd = () => {
    if (!checkNum()) {
      return;
    }
    setCurrentNum((num) => (num += "+"));
  };

  const pushSubtract = () => {
    if (!checkNum()) {
      return;
    }
    setCurrentNum((num) => (num += "-"));
  };
  const pushMultiply = () => {
    if (!checkNum()) {
      return;
    }
    setCurrentNum((num) => (num += "*"));
  };
  const pushDivide = () => {
    if (!checkNum()) {
      return;
    }
    setCurrentNum((num) => (num += "/"));
  };

  const numOperators = [pushMultiply, pushDivide, pushAdd, pushSubtract];

  const updateCurrentNum = (e) => {
    const { innerText } = e.target;
    const num = innerText;

    setCurrentNum((currentNum) => (currentNum += num));
  };

  return (
    <div id="calculator">
      <Screen num={currentNum} />
      <Memory />
      <div className="button-container">
        <Clears />
        <MathOps />
        <Operators funcs={numOperators} />
        <Numbers funcs={updateCurrentNum} />
      </div>
    </div>
  );
};

export default Calculator;

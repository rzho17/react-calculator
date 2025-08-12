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
  const [expression, setExpression] = useState("");
  const [prevNum, setPrevNum] = useState("");
  const [result, setResult] = useState("");
  const checkNumRegex = /^\d+$/;
  const finalNumCheckRegex = /^[0-9.+\-*/^()]+$/;

  const [store, setStore] = useState("");
  const [recall, setRecall] = useState("");
  const [addMem, setAddMem] = useState("");
  const [subtractMem, setSubtractMem] = useState("");

  const clear = () => {
    setCurrentNum((prevNum) => prevNum.slice(0, prevNum.length - 1));
    setPrevNum(currentNum.slice(0, prevNum.length - 1));
  };

  const allClear = () => {
    setCurrentNum("");
    setPrevNum("");
    setExpression("");
  };

  const clearOps = [allClear, clear];

  const storeMem = () => {
    operate();
    setStore(evil(prevNum));
    // setRecall(store);
  };

  const recallMem = () => {
    // setCurrentNum(store);
    setCurrentNum((num) => (num += store));
    setPrevNum((num) => (num += store));
  };

  const clearMem = () => {
    setStore("");
    setRecall("");
  };

  const addToMem = () => {
    operate();

    setStore((prev) => {
      const convert = parseFloat(prev) + parseInt(currentNum);
      setPrevNum(convert);

      return convert.toString();
    });
  };

  const subToMem = () => {
    operate();

    setStore((prev) => {
      const convert = parseInt(prev) - parseInt(currentNum);
      setPrevNum(convert);

      return convert.toString();
    });
  };

  const memOps = [storeMem, clearMem, recallMem, subToMem, addToMem];
  // store all values into current num string
  // evaluate once = press
  // if not + - / * then do the operation like % on the current num
  // add that num to the string
  // ensure multiple operations can't be done in a row

  useEffect(() => {
    console.log("This is curr: " + currentNum);
  }, [currentNum]);
  useEffect(() => {
    console.log("This is prev: " + prevNum);
  }, [prevNum]);

  const signSwitch = () => {
    const includes = "-1.23".includes("-");
    console.log(includes);

    if (currentNum.length === 0) {
      return;
    }

    !currentNum.includes("-")
      ? setCurrentNum((prev) => {
          const switched = "-" + prev;
          setPrevNum(switched);
          return switched;
        })
      : setCurrentNum((prev) => {
          const switched = prev.slice(1, prev.length);
          setPrevNum(switched);
          return switched;
        });
  };

  const checkDecimal = () => {
    if (currentNum.includes(".")) {
      return;
    }

    setCurrentNum((prev) => prev + ".");
    setPrevNum((prev) => prev + ".");
  };

  const updatePercent = () => {
    console.log("hey");
    setCurrentNum((prev) => (prev / 100).toString());
    setPrevNum((prev) => (prev / 100).toString());
  };

  const updateSquare = () => {
    const num = parseFloat(currentNum);

    if (num < 0) {
      setCurrentNum("ERROR");
      return;
    }
    const squared = Math.sqrt(num);

    setCurrentNum(squared.toString());
    setPrevNum(squared.toString());
    // setPrevNum((prev) => (prev / 100).toString());
  };

  const checkNum = () => {
    const finalChar = currentNum.slice(-1);

    return checkNumRegex.test(finalChar);
  };

  const updatePrevNum = (operator) => {
    setPrevNum((prev) => {
      const updated = prev + operator;
      setExpression(updated);

      return updated;
    });
  };

  const pushAdd = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("+");
    setCurrentNum("");

    // setCurrentNum((num) => (num += "+"));
  };

  const pushSubtract = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("-");
    setCurrentNum("");
    // setCurrentNum((num) => (num += "-"));
  };
  const pushMultiply = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("*");
    setCurrentNum("");
    // setCurrentNum((num) => (num += "*"));
  };
  const pushDivide = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("/");
    setCurrentNum("");
    // setCurrentNum((num) => (num += "/"));
  };

  const operate = () => {
    const combinedExp = expression + currentNum;
    const finalCheck = finalNumCheckRegex.test(combinedExp);

    if (!finalCheck) {
      setCurrentNum("ERROR");
      return;
    }

    const stringNum = evil(combinedExp).toString();
    setPrevNum(stringNum);
    setCurrentNum(stringNum);
    setResult(stringNum);
    setExpression("");
  };

  function evil(fn) {
    return new Function("return " + fn)();
  }

  // console.log(evil("0321.1+1"));

  const numOperators = [
    pushMultiply,
    pushDivide,
    pushAdd,
    pushSubtract,
    operate,
  ];

  const updateCurrentNum = (e) => {
    const { innerText } = e.target;
    const num = innerText;

    if (currentNum[0] === "0" && num === "0") {
      console.log("hey");
      // setCurrentNum("");
      return;
    }

    // if currentNum = 0
    // prevent user from enter another zero
    // only when the length is 1
    // else user can enter as many zeros

    // need to figure out how to see if the next num is zero

    setCurrentNum((prevNum) => (prevNum += num));
    setPrevNum((prevNum) => (prevNum += num));
  };

  return (
    <div id="calculator">
      <Screen expression={expression} num={currentNum} />
      <Memory funcs={memOps} />
      <div className="button-container">
        <Clears funcs={clearOps} />
        <MathOps percent={updatePercent} square={updateSquare} />
        <Operators funcs={numOperators} />
        <Numbers
          funcs={updateCurrentNum}
          decimal={checkDecimal}
          sign={signSwitch}
        />
      </div>
    </div>
  );
};

export default Calculator;

import { useEffect, useState } from "react";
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

  // clears the current number
  // if nothing in current, remove the result expression
  const clear = () => {
    if (currentNum.length === 0) {
      setResult("");
    }

    setCurrentNum((prevNum) => prevNum.slice(0, prevNum.length - 1));
    setPrevNum(currentNum.slice(0, prevNum.length - 1));
  };

  // clears all values
  const allClear = () => {
    setCurrentNum("");
    setPrevNum("");
    setExpression("");
    setResult("");
  };

  const clearOps = [allClear, clear];

  // if there is something in current, operate on it
  // then set it to memory
  const storeMem = () => {
    operate();
    setStore(evil(prevNum));
  };

  // takes the current and prev num and adds the stored value to it
  const recallMem = () => {
    setCurrentNum((num) => (num += store));
    setPrevNum((num) => (num += store));
  };

  const clearMem = () => {
    setStore("");
  };

  // operate if there is something in current
  // adds the two string values
  // set prev num and return the converted as string
  const addToMem = () => {
    operate();

    setStore((prev) => {
      const convert = parseFloat(prev) + parseInt(currentNum);
      setPrevNum(convert);

      return convert.toString();
    });
  };

  // same as add just with "-"
  const subToMem = () => {
    operate();

    setStore((prev) => {
      const convert = parseInt(prev) - parseInt(currentNum);
      setPrevNum(convert);

      return convert.toString();
    });
  };

  const memOps = [storeMem, clearMem, recallMem, subToMem, addToMem];

  useEffect(() => {
    console.log("This is curr: " + currentNum);
  }, [currentNum]);
  useEffect(() => {
    console.log("This is prev: " + prevNum);
  }, [prevNum]);

  // if no num, just return
  // check the string to see if it includes "-"
  // if it does remove it
  // else add it
  const signSwitch = () => {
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

  // adds a decimal if no decimals are in the current num
  const checkDecimal = () => {
    if (currentNum.includes(".")) {
      return;
    }

    setCurrentNum((prev) => prev + ".");
    setPrevNum((prev) => prev + ".");
  };

  // takes current num and / 100
  const updatePercent = () => {
    setCurrentNum((prev) => {
      const updated = (parseFloat(prev) / 100).toString();
      setPrevNum(expression + updated);
      return updated;
    });
  };

  // if -1, cant square root
  // rounds and limits decimal places
  const updateSquare = () => {
    const num = parseFloat(currentNum);

    if (num < 0) {
      setCurrentNum("ERROR");
      return;
    }
    let squared = Number(parseFloat(Math.sqrt(Math.round(num)).toFixed(6)));

    setCurrentNum(squared.toString());
    setPrevNum(expression + squared.toString());
  };

  // checks if the last char is a num
  // if so it will return value
  const checkNum = () => {
    const finalChar = currentNum.slice(-1);

    return checkNumRegex.test(finalChar);
  };

  // sets the prev num and expression
  const updatePrevNum = (operator) => {
    setPrevNum((prev) => {
      const updated = prev + operator;
      setExpression(updated);

      return updated;
    });
  };

  // makes sure the user can't enter multiple expression symbols
  // adds the symbol operator
  // clears current num
  // same for all others
  const pushAdd = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("+");
    setCurrentNum("");
  };

  const pushSubtract = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("-");
    setCurrentNum("");
  };

  const pushMultiply = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("*");
    setCurrentNum("");
  };

  const pushDivide = () => {
    if (!checkNum()) {
      return;
    }

    updatePrevNum("/");
    setCurrentNum("");
  };

  // combiens the previous expression and current num
  // checks if it is a valid expression using regex
  // if its valid set the result for all states
  const operate = () => {
    const combinedExp = expression + currentNum;
    const finalCheck = finalNumCheckRegex.test(combinedExp);

    if (!finalCheck) {
      setCurrentNum("ERROR");
      return;
    }

    const num = Number(parseFloat(evil(combinedExp)).toFixed(6));

    const stringNum = num.toString();

    setPrevNum((prev) => {
      setResult(prev);
      return stringNum;
    });
    setCurrentNum(stringNum);

    setExpression("");
  };

  // evaluates the string function
  // taken from
  // https://stackoverflow.com/questions/6479236/calculate-string-value-in-javascript-not-using-eval
  function evil(fn) {
    return new Function("return " + fn)();
  }

  const numOperators = [
    pushMultiply,
    pushDivide,
    pushAdd,
    pushSubtract,
    operate,
  ];

  // updates the curernt num to take the inner value from the buttons
  // checks to make sure user cant enter 0 before a number or decimal
  const updateCurrentNum = (e) => {
    const { innerText } = e.target;
    const num = innerText;

    if (currentNum.length === 0 && num === "0") {
      return;
    }

    setCurrentNum((prevNum) => (prevNum += num));
    setPrevNum((prevNum) => (prevNum += num));
  };

  return (
    <div id="calculator">
      <Screen
        expression={expression}
        num={currentNum}
        prevExpression={result}
      />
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

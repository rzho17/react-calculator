import React from "react";

const Button = ({ text, name, func }) => {
  return (
    <button onClick={func} className={`button ${name}`}>
      <div>{text}</div>
    </button>
  );
};

export default Button;

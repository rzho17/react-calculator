import React from "react";

const Screen = ({ expression, num }) => {
  return (
    <div className="screen">
      <span className="'expression">{expression}</span>
      {num}
    </div>
  );
};

export default Screen;

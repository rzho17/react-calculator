const Screen = ({ expression, num, prevExpression }) => {
  return (
    <div className="screen">
      <div className="prev">{prevExpression}</div>
      <span className="'expression">{expression}</span>
      {num}
    </div>
  );
};

export default Screen;

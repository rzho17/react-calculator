const Button = ({ text, name, func }) => {
  // takes in function, text, and name
  return (
    <button onClick={func} className={`button ${name}`}>
      <div>{text}</div>
    </button>
  );
};

export default Button;

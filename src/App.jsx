import "./styles/main.scss";

import Button from "./components/button";
import Calculator from "./components/Calculator";

function App() {
  return (
    <main>
      <Calculator />
      <Button text={"0"} name={"num"} func={() => console.log("hi")} />
      <Button text={"AC"} name={"clear"} func={() => console.log("hi")} />
      <Button text={"="} name={"add"} func={() => console.log("hi")} />
    </main>
  );
}

export default App;

import { useState } from "react";
import Output from "./Output";
export default function Greeting() {
  const [changedText, setChangedText] = useState(false);
  function handleChangeText() {
    setChangedText(true);
  }
  return (
    <div>
      <h2>Greeting to you user</h2>
      {!changedText && <Output>Nice to see you</Output>}
      {changedText && <Output>Changed!!</Output>}
      <button onClick={handleChangeText}></button>
    </div>
  );
}

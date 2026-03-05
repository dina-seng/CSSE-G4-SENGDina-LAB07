import React from "react";
import {useState } from "react";

function App() {
  /* You will need to use many state to keep the input values and other needs */
 
  const [a, setA] = useState(0); 
  const [b, setB] = useState(0);
  const [result, setResult] = useState("");
  const [error, setError] = useState(false);
  /* You will need some function to handle the key pressed and button events */

  function onA(event) {
    setA(Number(event.target.value));
  }

  function onB(event) {
    setB(Number(event.target.value));
  }

  function onCompute() {
    if (isNaN(a) || isNaN(b)) {
      setError(true);   
    }else {
      setResult(a + b);
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={error ? "Error: Please enter valid numbers" : result} />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;

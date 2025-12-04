import { useState } from 'react'
import './App.css'
import { useMemo } from 'react';

function App() {
  const [count, setCount] = useState(0)
  const [input, setInput] = useState(0);

  function handleClick() {
    setCount(count+1);
  }

  function expensiveTask(num) {
    console.log("inside expensive task");
    for (let i = 0; i < 1000000000; i++) { /* empty */ }
    return num*2;
  }
  // let doubleValue = expensiveTask(4)  // this process will be so slow becasue on every render that for loop will run and make the o/p very slow
  // let doubleValue = expensiveTask(input) // this will be even slower

  let exeUseMemo = useMemo(() => expensiveTask(input), [input]);


  return (
    <div>
      <button onClick={handleClick}>Click to increment</button>
      <div>{count}</div>
      <div>Double : {exeUseMemo}</div>
      <input type="number" placeholder='Enter Number' value={input} onChange={(e) => setInput(e.target.value)}/>
    </div>
  )
}

export default App

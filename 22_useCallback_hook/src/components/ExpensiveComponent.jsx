import { useState, useCallback, useRef, useEffect } from 'react'

import React from 'react'

const ExpensiveComponent = () => {
  const [count, setCount] = useState(0)
  const [text, setText] = useState("");
  const previousFunction = useRef(null);        // Stores the previous function reference across renders (doesn't reset on re-render).

const expensiveTask = useCallback(() => {
  console.log("Running expensive Calculation...");
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result = result + i;
  }
  return result;
},[count]);

useEffect(() => {                             // Checks if expensiveTask was re-created or not by comparing current vs previous function reference.
  if(previousFunction.current){
    if (previousFunction===expensiveTask) {
        console.log("Function not re-created");
    }else{
        console.log("Function got re-created");
    }
  }else{
    previousFunction.current = expensiveTask;
  }
}, [expensiveTask])



  return (
    <div>
      <input type="text" placeholder='Type something...' value={text} onChange={(e) => setText(e.target.value)}/>
      <div>Expensive calculation result : {expensiveTask()}</div>
      <button onClick={() => setCount(count+1)}>increment count</button>
    </div>
  )
}

export default ExpensiveComponent


// NOTE : We used expensiveTask() here because when we want to return a value from function then we pass function call and when we just want to print value in fragment then we just pass function reference 
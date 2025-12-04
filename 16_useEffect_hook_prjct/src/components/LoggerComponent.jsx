import React, { useState, useEffect } from "react";

function LoggerComponent() {
    const [count,setCount] = useState(0);

    useEffect(() => {
      console.log("Component rendered or count changeed : ", count)
    })
    
    return(
        <div>
            <h1>Count : {count}</h1>
            <button onClick={() => {setCount(count+1)}}>Increment</button>
        </div>
    )
}

export default LoggerComponent;

/*
    This code will run like a first variation from 15_useEffect_hook
*/


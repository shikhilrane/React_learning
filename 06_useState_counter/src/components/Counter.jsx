import React from 'react'

import './Counter.css'

import { useState } from 'react'

const Counter = () => {
    const [counter, setCounter] = useState(0);
    return (
      <div className='counter-container'>
          <p id='para'>you have clicked {counter} times</p>
          <button id='btn' onClick={() => {setCounter(counter+1)}}>Click Me</button>
      </div>
    )
}

export default Counter


/*
    understanding useState hook : 
        const [counter, setCounter] = useState(0);
            here,
            counter = state variable in which state will be stored. Initially state we have set as 0
            so to update this state, setCounter is use
            setCounter = it is a funtion that will increase the value of counter
        where we want to update value of count, just add onClick and call function setCounter()
*/
import React from 'react'
import { useState } from 'react'

const Button = (props) => {

  return (
    <div className='btn'>
      {props.children}
      <button onClick={props.incrementCount}>
        Click to increase count
      </button>
    </div>
  )
}

export default Button

/*
    Passing function 
    1. use useState in parent i.e. in App.jsx
    2. make a function and excute setCount() in it
    3. take component and pass function in it
    4. use onClick to execute
*/
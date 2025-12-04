import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import { useRef } from 'react'

function App() {
  const [count, setCount] = useState(0)

  // let val = 1;             // normal variable

  let val = useRef(0)         // useRef variable  (usecase1)
  function handleClick() {
    // val = val + 1;       // increment of normal variable
    // console.log(val)     // execution of normal variable
    val.current = val.current + 1;  // increment of useRef variable (usecase1)
    console.log(val.current)        // execution of useRef variable (usecase1)
    setCount(count+1)
  }

  let btnref = useRef();     // useRef variable  (usecase2)
  function handleColorClick() {
    btnref.current.style.color = "green"; // applied a current property to change color to green
  }

  useEffect(() => {
    console.log("It will render again");
  })

  return (
    <>
      <button onClick={handleClick} ref={btnref}> Click me</button>   {/*  as we wanted to change text color by clicking on 'Change color of "Click me" button' we paased reference of useRef variable in it */}
      <div>{count}</div>
      <button onClick={handleColorClick}>Change color of "Click me" button</button>
    </>
  )
}

export default App

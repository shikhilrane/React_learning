import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function addValue() {
    // // can this four statements increase value by 4? NO becasue as we know they all are same so only one value will be pushed
    // setCount(count + 1)
    // setCount(count + 1)
    // setCount(count + 1)
    // setCount(count + 1)

    // But this will increase the number by 4 because setCount function defining its process again and again by taking previous value
    setCount(prevCount => prevCount + 1)
    setCount(prevCount => prevCount + 1)
    setCount(prevCount => prevCount + 1)
    setCount(prevCount => prevCount + 1)
  }

  function removeValue() {
    setCount(count - 1)
  }

  return (
    <>
      <h1>Counter</h1>
      <button onClick={addValue}>Add {count}</button>
      <button onClick={removeValue}>Remove {count}</button>
      <p>total count = {count}</p>
    </>
  )
}

export default App

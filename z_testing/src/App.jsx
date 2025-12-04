import { useState } from 'react'
import "./App.css";

function App() {
  const [name, setName] = useState(4);
  function handleClick() {
    setName(name+1);
  }
  
  return (
    <>
      <h1 onClick={handleClick}>Name is {name}</h1>
    </>
  )
}

export default App

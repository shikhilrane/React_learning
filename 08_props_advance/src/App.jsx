import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import Button from './components/Button'

function App() {
  const [count, setCount] = useState(0);
  function handleCLick() {
    setCount(count+1);
  }
  return (
    <>
      {/* This is for childern prop */}
      <Card>
        <h1>He is an india</h1>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis, aspernatur.</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis, aspernatur.</p>
      </Card>
      <Card>
        Hello this is second card
      </Card>

      {/* This is how function is passed */}
      <Button incrementCount={handleCLick}>
        <h1>{count}</h1>
      </Button>
    </>
  )
}

export default App

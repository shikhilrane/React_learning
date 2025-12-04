import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [time, setTIme] = useState(0)

  let timerRef = useRef(null);

  function startTimer() {
    timerRef.current = setInterval(() => {
      setTIme(time => time+1)
    }, 1000); // This function will run after every 1 sec and setTime will be increased by 1, and value of time will wont be change becasue after every run of setinterval the screen will render again and again, so we will put its return value in useRef variable.
  } 

  function stopTimer() {
    clearInterval(timerRef.current);  // when we click on stop it will stop at the time we click on stop
    timerRef.current = null;          // it wont re-render because we used useRef() hook that doesn't re-renders the page
  }

  function resetTimer() {
    stopTimer();                      // when we click on on reset it will become 0
    setTIme(0);
  }
  return (
    <div>
      <h1>Stopwatch: {time} seconds</h1>

      <button onClick={startTimer}>
        Start
      </button>

      <br /><br />

      <button onClick={stopTimer}>
        Stop
      </button>

      <br /><br />

      <button onClick={resetTimer}>
        Reset
      </button>
    </div>
  )
}

export default App

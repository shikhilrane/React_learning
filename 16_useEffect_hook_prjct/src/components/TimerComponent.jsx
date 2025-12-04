import React, { useState, useEffect } from 'react'

const TimerComponent = () => {
    const[seconds, setSeconds] = useState(0);

    useEffect(() => {
      const intervalId = setInterval(() => {
        console.log("setInterval Executed");
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    
      return () => {
        console.log("STOPPED");
        clearInterval(intervalId);
      }
    }, [])
    

  return (
    <div>
        <h1>Seconds : {seconds}</h1>
    </div>
  )
}

export default TimerComponent

/*
    When this code will injected in App.jsx timer will start
    and when we removed this component call from App.jsx, this will stop
    Because we have used cleanup function here and [] is empty in useEffect so it will render only once
*/
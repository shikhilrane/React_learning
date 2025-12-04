import React, {useState, useEffect} from 'react'


const ResizeComponent = () => {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
      const handleResize = () => setWindowWidth(window.innerWidth);
      console.log("Event listener Added");
      window.addEventListener('resize', handleResize);
    
      return () => {
        console.log("Event listener Added");
        window.removeEventListener('resize', handleResize);
      };
    }, [])
    
  return (
    <div>
        <h1>Window width : {windowWidth}</h1>
    </div>
  )
}

export default ResizeComponent

/*
  1. Added state hook in which we passed windowWidth as state variable and setWindowWidth as state funciton to trigger state variable. and passed innerwidth of window to it initailly
  2. In useEffect() hook, As we know it will only run on only one render because we havent passed an dependencies
  3. Targetted window to add event listener and used resize property and passed handleResize method
  4. made a method handleResize() in which we passed setWindowWidth() method that will give innerWidth of window
  5. and displayed a windowWidth on screen
  (basically we fetch a window width and displayed it on screen)
*/
import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [total, setTotal] = useState(1)

  // useEffect(() => {
  //   first
  
  //   return () => {
  //     second
  //   }
  // }, [third])

  // // Variation 1 : 
  // useEffect(() => {
  //   alert("i will run on each render")
  // })

  // // Variation 2 :
  // useEffect(() => {
  //   alert("I will run on only first render")
  // }, [])

  // // Variation 3 : 
  // useEffect(() => {
  //   alert("I will run everytime when count will update")
  // }, [count])

  // // Variation 4 :
  // useEffect(() => {
  //   alert("i will run everytime when count/total us updated")
  // }, [count, total])
  
  // Variation 5 :
  useEffect(() => {
    alert("count is updated")
  
    return () => {
      alert("Count is unmounted from UI")
    }
  }, [count])
  
  
  

  function handleClickCount() {
    setCount(count+1)
  }

  function handleClickTotal() {
    setTotal(total+1)
  }
  

  return (
    <div>
      <button onClick={handleClickCount}>
        update count
      </button>
      <br />
      Count is {count}

      <br />
      <br />

      <button onClick={handleClickTotal}>
        update total
      </button>
      <br />
      total is {total}
    </div>
  )
}

export default App


/*
  1. useEffect is hook that can generate side-effect

  2. What's a side effect?
  In React, a side effect is anything that affects something outside the scope of the component — like:
    2.1. Fetching data from an API or database
    2.2. Subscribing to a WebSocket
    2.3. Changing the DOM directly
    2.4. Setting up timers
    2.5. Logging, analytics, etc.

    e.g. When the DOM is fully loaded (effect), establish a connection with the database (side-effect)
         When the component mounts or updates (effect condition), perform some action (side-effect) such as connecting to a database.

    useEffect() runs after the component renders.
    The function passed to useEffect is your side-effect logic.

  3. 
      useEffect(() => {
        first
  
        return () => {
          second
        }
      }, [third])
        here, 
        first = side-effect function (e.g. to call fetch api, db connection, console.log(), etc. are the comes under first (main code))
        second = It is a cleanup function, it is use for cleaning task like like to get secure from memoy leak, or to remove any task that we perfomed earlier
        [third] = comma seperated dependancy list and according to that dependencies it run. (e.g. if we place count in it and whenever value of count updated, logic for side-effect (first) will get run)

  4. Variations of useEffects : there can be multiple amount of variations there
        Variation 1 : 
        useEffect(() => {
          alert("i will run on each render")
        })
        it will runs every times just before rendering the page

        // Variation 2 :
        useEffect(() => {
          alert("I will run on only first render")
        }, [])
        It will run only once when page is rendered 

        // Variation 3 : 
        useEffect(() => {
          alert("I will run everytime when count will update")
        }, [count])
        It will run everytime, it runs after updation of count but just before render

        // Variation 4 :  (multiple dependencies)
        useEffect(() => {
          alert("i will run everytime when count/total us updated")
        }, [count, total])
        whenever count or total gets updated this will runs

        // Variation 5 :
        useEffect(() => {
          alert("count is updated")

          return () => {
            alert("Count is unmounted from UI")
          }
        }, [count])
        It shows an alert: "count is updated"
        Before running again (on next count update), it runs the cleanup and shows: "Count is unmounted from UI"
        Runs on every count change — alerts when updated, and alerts before the next update or on unmount.
*/
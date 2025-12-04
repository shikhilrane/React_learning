
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { decrement, increment , reset , incrementByAmount} from './features/counter/CounterSlice';    // i
import { useState } from 'react';

function App() {

  const [amount,setAmount] = useState(0)                        // c

  const count = useSelector((state) => state.counter.value)     // way to fetch the data (counter and value present in CounterSlice.jsx)  // 6
  const dispatch = useDispatch();

  function handleClickIncrement() {                             // 2
    dispatch(increment());                                      // 3 (further in CounterSlice.jsx)
  }
  function handleClickDecrement() {
    dispatch(decrement());
  }
  function handleClickReset() {
    dispatch(reset());
  }
  function handleIncrementAmountClick() {                       // d
    dispatch(incrementByAmount(amount))                         // e (further CounterSlice.jsx)
  }

  return (
    <div>
      <button onClick={handleClickIncrement}> + </button>         {/* 1 */}
      <p>Count : {count} </p>
      <button onClick={handleClickDecrement}> - </button>

      <br />
      <br />

      <button onClick={handleClickReset}> Reset </button>

      <br />
      <br />

      <input
        type="number" 
        value={amount} 
        placeholder='Enter Amount' 
        onChange={(e) => setAmount(Number(e.target.value))} 
      />                                                          {/* a */}

      <br />
      <br />

      <button onClick={handleIncrementAmountClick}> Increment by Amount using payload</button>  {/* b */}
    </div>
  )
}

export default App

/* 
    For increment and decrement
    1. clicked on +
    2. handleClickIncrement() function triggered
    3. dispatched a method increment method with a help of useDispatch() hook
    4. Get there logic for increment is written there
    5. Initailly value is 0 so it will add 1 and if we click again then value will 1 so it will add 1 in it and will make it 2
    6. Used useSelector() hook and in it we fetched a value that we updated in increment reducer
      Same goes for -
*/

/* 
    For Increment By Amount Payload
    a. made an input and passed type as number and value targetted by useState() hook and  used onchange() that targets value
    b. made an button and used onClick() with method handleIncrementAmountClick
    c. used useState(0) hook
    d. created a function handleIncrementAmountClick()
    e. dispatched with reducer method incrementByAmount(amount) (amount is a payload)
    f. execution goes here and accepts state and action as parameter
        state -> to fetch the value at that time
        action -> to get payload from user
    g. It will add current state value with user payload
    h. export it in CounterSlice.jsx
    i. import it in App.jsx 
*/
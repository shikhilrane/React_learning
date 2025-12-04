import { useCallback, useState } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent';
import ExpensiveComponent from './components/ExpensiveComponent';

function App() {
  const [count, setCount] = useState(0)
  function handleClick() {
    setCount(count+1);
  };

  const handleClick1 = useCallback(() => {
    setCount(prevCount => prevCount+1);
  },[]);

return (
    <div>
      {/* Uncomment this block to render ChildComponent instead */}
      {/* 
      <div>{count}</div>
      <button onClick={handleClick}>increment</button>
      <br /><br />
      <div><ChildComponent buttonName="Click me" handleClick1={handleClick1} /></div> 
      */}

      {/* This code is for ExpensiveComponent.jsx */}
      <ExpensiveComponent />
    </div>
  );
}

export default App


// ChildComponent.jsx explaination : 

// Before applying useCallback hook, whenever App.jsx re-renders on every increment, (Because setCount(count + 1) updates state, and any state change triggers a re-render of the component.) along with it ChildComponent.jsx re-renders & it is unnecessary re-render. So to stop this re-rendering of the ChildComponent.jsx we will use useCallback hook.
// Then just wrap the child component within React.memo() to prevent it with re-renderring.
// It will re-render only whrn props value gets changed.

// Here is the limitation of React.memo, when we are sending a value then it was preventing child compo from re-rendering but as we passed function in it then it will start re-rendering again & again. Reason is, when App.jsx re-renders because value of count (state variable) gets changed, then handleClick() also re-renders everytime and as we have passed this function in reference of ChildComponent.jsx then this component will also get re-renders again and again.
// So to resolve this issue we created a seperate function 'handleClick1' and passed it in ChildCompoment, then made this handleClick1 funntion in useCallback() hook without passing dependency[count] (if we pass dependencies then it will render again as dependency changes). we didn't passed dependency array [count], because it will re-render things again and again an won't make any sense here. Instead, we passed setCount(prevCount => prevCount+1); in setCount that stores the last value and add 1 to last fetched value and doesn't re-render the count. This way we can freeze the re-creation of function.

// useMemo() = we memoise the value, and preventing the re-run of the function
// useCallback() = we memoise the reference of the function, and re-run of the function happen everytime and stop the recreation of function




// ExpensiveComponent.jsx explaination : 
// Whenever count or text changes then whole page will get re-renders with the expensive opeartion. Like we type any single letter in input field or click on 'increment count' button then whole page will re-render and expensiveTask() will also executed again and again. That is why this page is reckon under expensive operation
// useRef() hook = Stores the previous function reference across renders (doesn't reset on re-render).
// useEffect() hook = Checks if expensiveTask was re-created or not by comparing current vs previous function reference.
/* Step-by-step:
  1. First Render:
    previousFunction.current is null.
    So in useEffect, it sets : previousFunction.current = expensiveTask
  2. When count changes:
    expensiveTask is recreated (because [count] is in useCallback).
    useEffect runs again.
    It checks : previousFunction.current === expensiveTask → ❌ False
    Logs : "Function got re-created"
    Then updates : previousFunction.current = expensiveTask

  3. If count doesn’t change again:
    expensiveTask is not recreated.
    Logs: "Function not re-created" */
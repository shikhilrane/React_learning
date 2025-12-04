import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cards from './components/Cards'

function App() {
  const [name, setName] = useState("")

  return (
    <>
      {/* <Cards name="SKR" /> */}
      <Cards title="Card1" name={name} setName={setName}/>
      <Cards title="Card2" name={name} setName={setName}/>
      <p>This is Card in Parent:{name}</p>
    </>
  )
}

export default App

/*
  1. App.jsx is parent component
  2. Cards.jsx is child component
  3. parent to child = passed a value in parent's element property (App.jsx) and received in child (Cards.jsx) with helps of props.
      App.jsx = <Cards name="SKR" />  ,  Cards.jsx = {props.jsx}
  4. child to parent = 
      4.1 In App.jsx, created a useState() hook and passed name as state variable and setName as state function
      4.2 In App.jsx, imported a component Cards.jsx and passed title of card, state variable {name} from useState hook, and to change state variable we also passed state function {setName}.
      4.3 In Cards.jsx, created an input field with type 'text', and passed onChange() function in it, (The onChange() function is an event handler commonly used in web development (especially in React or plain JavaScript) that gets triggered when the value of an input element changes.) so if value of input changes, it will trigger. So whatever data changes in input tag that should be change in {name} with the help of state function {setName} which is a state variable in App.jsx.
      4.4 In Cards.jsx, we passed event handler 'e' as props in onChange() function. onChange{(e) => props.setName(e.target.value)}
      here, we are passing value in child and getting reflected in <p></p> of parent as well
      and by this method we can even change values in sibling component as well
*/
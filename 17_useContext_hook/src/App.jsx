import { createContext, useState } from 'react'

import './App.css'
import Child1 from './components/Child1';

function App() {
  const [user, setUser] = useState({name:"SKR"})

  return (
    <UserContext.Provider value={user}>
      <Child1/>
    </UserContext.Provider>
  )
}

export default App
export {UserContext}



// we passed Child1 in return becasue child1 is parent of child2 and child2 is parent of child3 so this value can be passed from child1 to child3

/* 
  1. Create context
  2. wrap context in provider (wrap all these child inside a provider (the component who wants to access data from parent/any other parent component inside provider)
  3. Pass the value using useState
  4. export context
  5. import context in child
  6. receive context in child
  7. render the data
*/
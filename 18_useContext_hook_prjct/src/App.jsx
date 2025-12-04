import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildA from './components/ChildA';

const themeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light")
  

  return (
    <themeContext.Provider value={{theme, setTheme}}>
      <div id='container' style={{backgroundColor:theme==="light"?"pink":"black"}}>
        <ChildA/>
      </div>
    </themeContext.Provider>
  )
}

export default App
export {themeContext}
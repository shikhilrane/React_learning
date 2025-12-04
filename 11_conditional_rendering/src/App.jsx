import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LogOut from './components/LogoutBtn';
import LoginBtn from './components/LoginBtn';
import LogoutBtn from './components/LogoutBtn';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  if (!isLoggedIn) {
    return (
      <LoginBtn/>
    )
  }

  return(
    <div>
      <h1>Welcome</h1>
      <div>{isLoggedIn && <LogoutBtn/>}</div>
    </div>
  )

  return(
    <div>
      {isLoggedIn? <LogoutBtn/> : <LoginBtn/>}
    </div>
  )

  if (isLoggedIn) {
    return (
      <LogoutBtn/>
    )
  }
  else{
    return(
      <LoginBtn/>
    )
  }
}

export default App


/*
  conditional rendering - Conditional rendering in React means rendering different UI elements or components depending on some condition. It’s like if-else logic for what gets shown on the screen. (Useful to show this kindof thing when use if logged in or logged out)
  Here are some common ways to do conditional rendering in React: if-else, ternary operator, logical operator, easy return

  Made two components LoginBtn.jsx and LogoutBtn.jsx,  and linked with App.jsx
  maden a useState() hook to trigger Login and Logout

  1. if...else : 
      if state variable isLoggedIn is active then state function will trigger LogoutBtn.jsx component
      else state function will trigger LoginBtn.jsx component
      Code : 
        if (isLoggedIn) {
          return (
            <LogoutBtn/>
          )
        }
        else{
          return(
            <LoginBtn/>
          )
        }

  2. Ternary operator : 
      Just same as if...else statement, just has convinience to write the code in short ({isLoggedIn? <LogoutBtn/> : <LoginBtn/>})
      Code : 
        if (isLoggedIn) {
        return (
          <LogoutBtn/>
        )
  }
  
  3. Logical operator : 
      if both condition satisfies only then it will trigger
      {isLoggedIn && <LogoutBtn/>} here if we set isLoggedIn in true then it will show logout button & if false then show nothing
      Code : 
        return(
          <div>
            <h1>Welcome</h1>
            <div>{isLoggedIn && <LogoutBtn/>}</div>
          </div>
        )

  4. Using Immediately Invoked Function Expressions (IIFE) or helper functions : 
      if (!isLoggedIn) means if use is not logged in then trigger LoginBtn.jsx
      but {isLoggedIn && <LogoutBtn/>} means user is logged in and show LogoutBtn
      Code : 
          if (!isLoggedIn) {
            return (
              <LoginBtn/>
            )
          }
          return(
            <div>
              <h1>Welcome</h1>
              <div>{isLoggedIn && <LogoutBtn/>}</div>
            </div>
          )
*/
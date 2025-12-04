import { useState } from 'react'

import './App.css'

function App() {

  function handleClick() {
    alert("Button is clicked");
  }

  function mouseOver(params) {
    alert("Mouse is hovered")
  }

  function handleInputChange(e) {
    console.log("value changed in Input")
    console.log("Value till now" , e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    // writing custom behaviour down
    alert("should i submit form?");
  }

  return (
    <div>

    {/* <button onClick={alert("clicked")}> */}
    <button onClick={() => {alert("clicked")}}>
      clicked
    </button>

      {/* <form action="" onSubmit={handleSubmit}>
        <input type="text" onChange={handleInputChange} />
        <button type="submit">Submit</button>
      </form> */}

      {/* <p onMouseOver={mouseOver}>I am para</p>
      <button onClick={handleClick}>
        Click Me
      </button> */}
    </div>
  )
}

export default App

/*
  1. In vanilla JS we need to first target the element then apply addEventListener and make method for it and then it will trigger
  2. But React gives us that predefined methods directly to trigger targets of HTML elements 

  a. onClick() and onMouseOver() :
    function handleClick() {
      alert("Button is clicked");
    }

    function mouseOver(params) {
      alert("Mouse is hovered")
    }

    <p onMouseOver={mouseOver}>I am para</p>
    <button onClick={handleClick}>
      Click Me
    </button>

    here, onClick() and onMouseOver() directly targets button in which it called, without targetting it manually

  
  b. onChange={handleInputChange} and onSubmit={handleSubmit}
    b.1 : for only onChange()
    function handleInputChange(e) {
      console.log("value changed in Input")
      console.log("Value till now" , e.target.value);
    }
    
    <form>
      <input type="text" onChange={handleInputChange} />
    </form>

    b.2 : for onChange() and onSubmit
    function handleSubmit(e) {
      e.preventDefault();                 // It will ask user first to if really want to submit
      // writing custom behaviour down
      alert("should i submit form?");
    }

    <form action="" onSubmit={handleSubmit}>
      <input type="text" onChange={handleInputChange} />
      <button type="submit">Submit</button>
    </form>


  c. immdiate invokation of function
    { <button onClick={alert("clicked")}> }           // we should not trigger this way, it will not ask for trigger
    { <button onClick={() => {alert("clicked")}}>     // we should use this kind of approach always
      clicked
    </button> }

  d. check this code
      https://codesandbox.io/p/sandbox/5drfn3?file=%2Fsrc%2FApp.js
*/

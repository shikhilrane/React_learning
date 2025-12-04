import React from 'react'

const ChildComponent = React.memo((props) => {
    console.log("Child component re-rendered");
    
  return (
    <div>
        <button onClick={props.handleClick1}>
          {props.buttonName}
        </button>
    </div>
  )
})

export default ChildComponent
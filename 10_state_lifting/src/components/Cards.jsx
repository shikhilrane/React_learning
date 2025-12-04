import React from 'react'

const Cards = (props) => {
  return (
    <div>
        <input type="text" value={props.name} onChange={(e) => props.setName(e.target.value)} style={{"border":"1px solid red"}} />
        <p>This is in Cards.jsx {props.title} : {props.name}</p>
    </div>
  )
}

export default Cards

/*


*/
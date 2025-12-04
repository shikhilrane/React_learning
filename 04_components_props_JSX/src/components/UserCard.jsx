import React from 'react'
import Erling_Haaland_2023 from '../assets/Erling_Haaland_2023.jpg'     // use image, we have to import image then use it in {}
import "./UserCard.css"

const UserCard = (props) => {
  return (
    <div className='user-container' style={props.style}>
        <p id='user-name'>{props.name}</p>
        <img id='user-image' src={props.image} alt={props.name} />
        <p id='user-description'>Description of {props.name}</p>
        <p>Birth Year : {props.birthYear}</p>
    </div>
  )
}

export default UserCard;
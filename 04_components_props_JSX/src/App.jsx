import UserCard from "./components/userCard"

import "./App.css";

import Erling_Haaland_2023 from './assets/Erling_Haaland_2023.jpg'
import foden from './assets/foden.webp'
import marmoush from './assets/marmoush.jpeg'

function App() {

  return (
    <div className="container">
      <UserCard name="Erling Braut Haalnd" birthYear="2000" image={Erling_Haaland_2023} style={{"border-radius":"10px"}}/>
      <UserCard name="Phil Foden" birthYear="2001" image={foden} style={{"border-radius":"10px"}}/>
      <UserCard name="Omar Marmoush" birthYear="1998" image={marmoush} style={{"border-radius":"10px"}}/>
    </div>
  )
}

export default App
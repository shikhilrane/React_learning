import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
        <ul>
            <li>
                <NavLink to="/" className={({isActive}) => isActive ? "active-link" : ""}> Home </NavLink>
            </li>
            <li>
                <NavLink to="/about" className={({isActive}) => isActive ? "active-link" : ""}> About </NavLink>
                <ul>
                    <li>
                      <NavLink to="/about/team" className={({isActive}) => isActive ? "active-link" : ""}> Team </NavLink>
                    </li>
                    <li>
                      <NavLink to="/about/company" className={({isActive}) => isActive ? "active-link" : ""}> Company </NavLink>
                    </li>
                </ul>
            </li>
            <li>
                <NavLink to="/dashboard" className={({isActive}) => isActive ? "active-link" : ""}> Dashboard </NavLink>
            </li>
        </ul>
    </div>
  )
}

export default Navbar
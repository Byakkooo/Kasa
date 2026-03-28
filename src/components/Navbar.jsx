import { NavLink } from "react-router-dom"
import logo from "../assets/kasa.png"

export default function Navbar() {
  return (
    <nav className="navbar">
      <img src={logo} alt="Kasa logo" className="logo" />

      <div className="nav-links">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/about">À Propos</NavLink>
      </div>
    </nav>
  )
}
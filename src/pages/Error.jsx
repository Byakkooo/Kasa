import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { Link } from "react-router-dom"

export default function Error() {
  return (
    <>
      
      <main className="error">
        <h1>404</h1>

        <p>Oups! La page que vous demandez n'existe pas.</p>

        <Link to="/" className="back-home">
          Retourner sur la page d’accueil
        </Link>
      </main>

    </>
  )
}
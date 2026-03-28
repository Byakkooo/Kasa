import logo from "../assets/kasa2.png"

export default function Footer() {
  return (
    <footer className="footer">
      <img src={logo} alt="Kasa logo" className="footer-logo" />
      <p>© 2020 Kasa. Tous droits réservés</p>
    </footer>
  )
}
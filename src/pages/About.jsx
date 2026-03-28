import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import aboutImg from "../assets/paysage.png"

export default function About() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <div
        className="hero"
        style={{ backgroundImage: `url(${aboutImg})` }}
      ></div>

      {/* ACCORDIONS */}
      <section className="about">
        <div className="dropdown">Fiabilité</div>
        <div className="dropdown">Respect</div>
        <div className="dropdown">Service</div>
        <div className="dropdown">Sécurité</div>
      </section>

      <Footer />
    </>
  )
}
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Card from "../components/Card"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <>
      <Hero />

      <section className="cards">
        {[...Array(6)].map((_, i) => (
          <Card key={i} />
        ))}
      </section>

    </>
  )
}
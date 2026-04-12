import { useState, useEffect } from "react"
import logements from "../data/logements.json"
import Card from "../components/Card"
import Hero from "../components/Hero"

export default function Home() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const logementsAffiches = isMobile
    ? logements.slice(0, 3) // 📱 mobile
    : logements.slice(0, 6) // 💻 desktop

  return (
    <>
      <Hero />
      <section className="home">
        <div className="cards">
          {logementsAffiches.map((logement) => (
            <Card
              key={logement.id}
              id={logement.id}
              title={logement.title}
              cover={logement.cover}
            />
          ))}
        </div>
      </section>
    </>
  )
}
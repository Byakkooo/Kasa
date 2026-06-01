import { useParams } from "react-router-dom"
import { useState } from "react"
import logements from "../data/logements.json"
import Collapse from "../components/Collapse"
import Error from "./Error"


export default function Logement() {
  const { id } = useParams()

  const logement = logements.find((item) => item.id === id)
  console.log(logement, "logement");

  const [currentIndex, setCurrentIndex] = useState(0)

  if (!logement) {
    return <Error/>
  }

const pictures = logement.pictures

const nextSlide = () => {
  setCurrentIndex((prev) =>
    prev === pictures.length - 1 ? 0 : prev + 1
  )
}

const prevSlide = () => {
  setCurrentIndex((prev) =>
    prev === 0 ? pictures.length - 1 : prev - 1
  )
}


  

  return (
    <main className="logement">

      {/* CAROUSEL */}
      <div className="carousel">

  <img
    src={pictures[currentIndex]}
    alt={logement.title}
  />

  {pictures.length > 1 && (
    <button className="carousel-arrow left" onClick={prevSlide}>
      ❮
    </button>
  )}

  {pictures.length > 1 && (
    <button className="carousel-arrow right" onClick={nextSlide}>
      ❯
    </button>
  )}

{pictures.length > 1 && (
  <div className="counter">
    {currentIndex + 1} / {pictures.length}
  </div>
)}


</div>

    

      {/* INFOS */}
      <div className="logement__header">

        <div className="left">
          <h1>{logement.title}</h1>
          <p>{logement.location}</p>

          <div className="tags">
            {logement.tags.map((tag, index) => (
              <span key={index}>{tag}</span>
            ))}
          </div>
        </div>

        <div className="right">
          <div className="host">
            <p>{logement.host.name}</p>
            <img src={logement.host.picture} alt="host" />
          </div>

          <div className="rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className={star <= logement.rating ? "active" : ""}>
                ★
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* COLLAPSES */}
      <div className="logement__collapse">

        <Collapse
          title="Description"
          content={logement.description}
        />

        <Collapse
          title="Équipements"
          content={
            <ul>
              {logement.equipments.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          }
        />

      </div>

    </main>
  )
}
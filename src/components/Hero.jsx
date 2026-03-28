import falaiseImg from "../assets/falaise.png"

export default function Hero() {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${falaiseImg})` }}
    >
      <h2>Chez vous, partout et ailleurs</h2>
    </div>
  )
}
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"

import App from "./App.jsx"
import "./styles/main.scss"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <div className="page">
        <Navbar />

        <main className="page-content">
          <App />
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  </StrictMode>
)
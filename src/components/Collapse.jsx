import { useState } from "react"

export default function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="collapse">
      {/* HEADER */}
      <div className="collapse-header" onClick={() => setIsOpen(!isOpen)}>
        <h3>{title}</h3>
        <span className={isOpen ? "arrow open" : "arrow"}>
            <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
                <path
                    d="M2 12L12 2L22 12"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    />
            </svg>
        </span>
      </div>

      {/* CONTENT */}
      <div className={isOpen ? "collapse-content open" : "collapse-content"}>
        <p>{content}</p>
      </div>
    </div>
  )
}
import { useState } from 'react'
import './App.css'
import ButtonComponent from "./components/ButtonComponent.jsx";
import ImageComponent from "./components/ImageComponent.jsx";

export default function App() {
  

  return (
    <>
      <h1>Vite + React: button and image</h1>
      <div className="card">

      </div>
      <main style={{ display: "grid", gap: "1rem", padding: "1rem" }}>
        <h2>Demo componenti</h2>
        <ButtonComponent label="Premimi" />
        <ImageComponent
          src="https://picsum.photos/seed/picsum/700/300"
          alt="Immagine di esempio"
        />
      </main>
    </>
  )
}

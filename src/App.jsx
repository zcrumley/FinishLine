import { useState } from 'react'
import Flags from './assets/Flags.png';
import './App.css'

function App() {
  
  return (
    <>
      <div>
        <h1 className="page-title">
          <span className="big-letter">F</span>inish
          <span className="big-letter">L</span>ine
          </h1>
          <img src={Flags} alt="Checkered Flags" className="flags-img" />
          <footer className ="tagline">Use FinishLine to Manage time. Tap Add list to start.</footer>
      </div>
       
    </>
  )
}

export default App

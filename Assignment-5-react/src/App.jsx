import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Cards from './components/cards.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id='body'>

        <div id='header'>
          <h1>Job Dashbord</h1>
        </div>

        <div id='content'>
          <Cards />
        </div>

        <br />
        <br />

      </div>
    </>
  )
}

export default App
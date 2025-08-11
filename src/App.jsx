import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Component/Header/Header'
import Footer from './Component/Footer/Footer'
import Home from './Component/Home/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
          <h1 className="text-3xl font-bold underline bg-green-600">
          Hello world!
          </h1>
         {/* < Header />
         < Home />
         < Footer /> */}
         
      
      

    </>
  )
}

export default App

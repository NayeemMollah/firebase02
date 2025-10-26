import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Rootlayouts from './components/layouts/Rootlayouts'
import Home from './components/pages/Home'
import ToDo from './components/pages/ToDo'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
 <Routes>
        <Route path="/" element={<Rootlayouts />}>
        <Route path="/" element={<Home />}/>
        <Route path="/todo" element={<ToDo />}/>
        </Route>
    </Routes>
   </>
  )
}

export default App

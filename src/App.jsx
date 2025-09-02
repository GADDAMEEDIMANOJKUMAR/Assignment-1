import React from 'react'
import './App.css'
import Navbar from './pages/Navbar/navbar'
import Description from './pages/Navbar/description/description'
import Details from './pages/Navbar/details/details'

const App = () => {
  return (
    <div>
      <Navbar />
      <Description />
      <Details />

    </div>
  )
}

export default App
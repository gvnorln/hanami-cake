import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductSection from './components/Product'

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <ProductSection />
    </>
  )
}

export default App

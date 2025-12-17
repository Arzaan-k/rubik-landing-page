import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Courses from './components/Courses'
import CubeCarousel from './components/CubeCarousel'
import Benefits from './components/Benefits'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-brand-lightBg font-sans text-brand-text overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Courses />
        <CubeCarousel />
        <Benefits />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App

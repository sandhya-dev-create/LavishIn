import React from 'react'

import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Amenities from './components/Amenities/Amenities'
import LocationSection from './components/LocationSection/LocationSection'
import Room from './components/Room/Room'

import Gallery from './components/Gallery/Gallery'
import Booking from './components/Booking/Booking'
import Footer from './components/Footer/Footer'
import Restaurant from './components/Restaurant/Restaurant'


function App() {
  

  return (
    <>
     <Navbar/>
     <Hero/>
<About/>
<Room/>
<Amenities/>
<Restaurant/>
<Gallery/>
<LocationSection/>
<Booking/>
<Footer/>
    </>
  )
}

export default App

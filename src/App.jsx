import React, { useEffect, useState } from 'react'
import Home from './pages/Home'
import Products from './pages/Products'
import Contact from './pages/Contact'
import About from './pages/About'
import Navbar from './components/Navbar'
import Cart from './pages/Cart'
import axios from 'axios'

import { Routes, Route, HashRouter } from 'react-router-dom'
import Footer from './components/Footer'
import SingleProduct from './pages/SingleProduct'
import CategoryProduct from './pages/CategoryProduct'

export default function App() {

  const [location, setLocation] = useState()
    const [openDropdown , setOpenDropdown] =useState(false)

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`

      try {
        const res = await axios.get(url)
        const exactLocation = res.data.address
        setLocation(exactLocation)
        setOpenDropdown(false)
        console.log(exactLocation)
      } catch (error) {
        console.log(error)
      }
    }, (err) => {
      console.log("Location denied", err)
    })
  }

  useEffect(() => {
    getLocation()
  }, [])

  return (
    <HashRouter>
      <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/products/:id' element={<SingleProduct />} />
        <Route path='category/:category' element={<CategoryProduct/>}></Route>
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<Cart  location={location} geolocation={getLocation}/>} />
      </Routes>
      <Footer/>
    </HashRouter>
  )
}

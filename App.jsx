import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Nav from './components/Nav/Nav'
import Tire from './pages/Home/Tire'
import Wheels from './pages/Home/Wheels'
import Footer from './components/Footer/Footer'
import Batteries from './pages/Home/Batteries'
import Service from './pages/Home/Service'
import About from './pages/Home/About'
import Admin from './pages/Home/Admin'
import Pinkod from './pages/Pinkod/Pinkod'
import Contact from './pages/Home/Contact'

const App = () => {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/tire' element={<Tire />} />
        <Route path='/wheels' element={<Wheels />} />
        <Route path='/batteries' element={<Batteries />} />
        <Route path='/service' element={<Service />} />
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/admin' element={<Admin/>}/>
        <Route path='/admin-private' element={<Pinkod/>}/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App

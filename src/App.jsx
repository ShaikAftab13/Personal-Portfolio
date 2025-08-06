import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './Pages/Home'
import Portfolio from './Pages/Portfolio'
import About from './Pages/About'
import Certificates from './Pages/Certificates'
import Resume from './Pages/Resume'
import Contact from './Pages/Contact'
import Skills from './Pages/Skills'
import NavBar from './Components/NavBar'

export default function App() {
  return (
    <>
    
    <NavBar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/skills' element={<Skills/>}/>
        <Route path='/resume' element={<Resume/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
        <Route path='/certificates' element={<Certificates/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </>
  )
}

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {Routes,Route,Navigate} from 'react-router-dom'
import Login from './pages/Login';
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import LandingPage from './pages/LandingPage'

function App() {
  const isAuth = localStorage.getItem("user")

  return (
   <Routes>
      <Route path="/" element={<LandingPage/>} />
      <Route path="/Login" element={<Login/>} />
      <Route path="/Register" element={<Register/>} />
      <Route path="/Dashboard" element={isAuth? <Dashboard/>:<Navigate to="/Login"/>}/>
   </Routes>
  )
}

export default App

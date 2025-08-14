import React from 'react'
import Login from './components/Login'
import Add from './components/Add'
import Navbar from './components/Navbar'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar/><br />
      
      <Routes>
        <Route path='/login'element={<Login/>}></Route>
        <Route path='/add' element={<Add/>}></Route>
        
        <Route path='/' element={<Home/>}></Route>
    </Routes>
      
      
      
    </div>
  )
}

export default App

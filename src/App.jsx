import React from 'react'
import Layout from './components/layout/layout'
import { Route, Routes } from 'react-router-dom'
import Login from './components/login'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Layout />} />
      <Route path='/login' element={<Login />} />

    </Routes>
  )
}

export default App
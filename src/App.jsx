import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Card'
import Product from './components/Product'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddProduct from './pages/AddProduct'
import EditProduct from './pages/EditProduct'
import Bill from './pages/Bill'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <BrowserRouter>
      <Navbar/>
      
      <Routes>
      <Route path='/' element={<><Hero /><Footer/></>} />
      
      <Route path='/products' element={<Product />} />
      <Route path='/add' element={<AddProduct />} />
      <Route path='/edit/:id' element={<EditProduct/>}/>
      <Route path='/bill' element={<Bill/>}></Route>
      </Routes>
      
      </BrowserRouter>
      
    </>
  )
}

export default App

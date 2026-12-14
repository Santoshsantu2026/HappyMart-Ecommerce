import { Route, Routes } from 'react-router-dom'
import Navbar from '../Navbar'
import Home from '../pages/Home'
import Products from '../pages/Products'
import ViewMore from '../pages/ViewMore'
import Cart from './Cart'
import About from '../pages/About'

const Userportal = () => {
  return (
    <>
    <Navbar />
    <Routes>
      <Route element={<Home/>} path='/' />
      <Route element={<Products/>} path='/products' />
      <Route element={<ViewMore/>} path='/ViewMore/:id' />
      <Route element={<Cart/>} path='/cart' />
       <Route element={<About/>} path='/about' />
     
    </Routes>
    </>
  )
}

export default Userportal

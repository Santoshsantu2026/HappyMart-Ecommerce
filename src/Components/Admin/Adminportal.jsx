import { Route, Routes } from 'react-router-dom'
import Navbar from '../Navbar'
import Home from '../pages/Home'
import Products from '../pages/Products'
import ViewMore from '../pages/ViewMore'
import AddProducts from './AddProducts'
import Users from './Users'
import AddUsers from './AddUsers'
import Orders from './Orders'

const Adminportal = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route element={<Home/>} path='/' />
      <Route element={<Products/>} path='/products' />
      <Route element={<ViewMore/>} path='/ViewMore/:id' />
      <Route element={<AddProducts/>} path='/addproducts' />
       <Route element={<Users/>} path='/users' />
        <Route element={<AddUsers/>} path='/addusers' />
        <Route element={<Orders/>} path='/orders' />
    </Routes>
    </>
  )
}

export default Adminportal


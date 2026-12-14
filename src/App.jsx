import './App.css'
import LandingPage from './Components/LandingPage'
import { Route, Routes } from 'react-router-dom'
import PageNotFound from './Components/PageNotFound'
import ForgetPassword from './Components/pages/ForgetPassword'
import Adminportal from './Components/Admin/Adminportal'
import Userportal from './Components/Users/Userportal'


const App = () => {
  return (
    <>
    <Routes>
      <Route element={<LandingPage/>} path='/' /> 
      <Route element={<Adminportal/>} path='/adminportal/*'/>
      <Route element={<Userportal/>} path='/userportal/*'/>
      <Route element={<PageNotFound/>} path='/*' />
      <Route element={<ForgetPassword/>} path='/forget'/>
      

    </Routes>
    
    </>
  )
}

export default App

import { useState } from 'react'
import AdminLogin from './Admin/AdminLogin'
import UsersLogin from './Users/UsersLogin'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  let[bool, setbool]=useState(true)
  let handlebool=()=>{
    setbool(!bool)
  }
  return (
    <div className="landing-page">
      <div className="container">
      <div className="btnbox">
             <button onClick={handlebool} className={bool?'left':'ryt'}>
              {bool?'admin ':'user '}
             </button>
         </div>
         <div className="formbox">
           <div>{bool?<AdminLogin/>: <UsersLogin/>}</div>
         </div>
         <div className="forgeten">
            <Link to="/forget">Forget Password?</Link>
         </div>
      </div>
    </div>
  )
}

export default LandingPage

import { useLocation } from 'react-router-dom'
import happyMartLogo from '../assets/Images/happymart-logo.png'
import AdminNavbar from './Admin/AdminNavbar'
import UsersNavbard from './Users/UsersNavbard'

const Navbar = () => {
  const locationObj = useLocation()
  let path = locationObj.pathname
  let bool = path.startsWith(`/adminportal`)
  return (
      <>
      <div className="navbar">
        <div className="logo">
          <img src={happyMartLogo} alt="HappyMart" />
          <span className="portal-title">
            <svg
              className="portal-icon"
              viewBox="0 0 24 24" 
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3 19 6v5c0 4.5-2.7 8-7 10-4.3-2-7-5.5-7-10V6l7-3Z" />
              <circle cx="12" cy="10" r="2" />
              <path d="M8.5 16c.8-1.6 2-2.4 3.5-2.4s2.7.8 3.5 2.4" />
            </svg>
            <span>{bool ? 'Admin Portal' : 'User Portal'}</span>
          </span>
        </div>
        {/**Navigation Links */}
        <>
               {bool ? <AdminNavbar /> : <UsersNavbard/> } 
        
      </>
      </div>
      </>
  )
}

export default Navbar

import React from 'react'
import { NavLink } from 'react-router-dom'

const AdminNavbar = () => {
  return (
    <>
    <div className="links">
            <ul>
                <li><NavLink to="/adminportal" end>Home</NavLink></li>
                <li><NavLink to="/adminportal/products" end>products</NavLink></li>
    
                <li><NavLink to="/adminportal/users" end>Users</NavLink></li>
                <li><NavLink to="/adminportal/orders" end>Orders</NavLink></li>
                <li><NavLink to="/" end>Logout</NavLink></li>
             </ul>
        </div>
    </>
  )
}

export default AdminNavbar

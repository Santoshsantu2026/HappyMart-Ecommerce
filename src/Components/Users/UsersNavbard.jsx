import { NavLink } from 'react-router-dom'

const UsersNavbard = () => {
  return (
    <div>
       <div className="links">
            <ul>
                <li><NavLink to="/userportal" end>Home</NavLink></li>
                <li>
                  <NavLink to="/userportal/about" end>About</NavLink>
                </li>
                <li><NavLink to="/userportal/products" end>Products</NavLink></li>

                <li><NavLink to="/userportal/cart" end>Cart</NavLink></li>
                <li><NavLink to="/" end>Logout</NavLink></li>
                
             </ul>
        </div>
    </div>
  )
}

export default UsersNavbard

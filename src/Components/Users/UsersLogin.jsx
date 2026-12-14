import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const UsersLogin =  () => {

 const [usersdata, setusersdata] = useState([])
 let navigate= useNavigate()

useEffect(() => {
  const fetchUsersApi = async () => {
    try {
      const userApi = await axios.get('http://localhost:4000/users')
      setusersdata(userApi.data)
    } catch (error) {
      toast.error('Failed to fetch users:', error)
    }
  }

  fetchUsersApi()
}, [])

const usersEmail = usersdata.map((user) => user.email)
const usersPassword = usersdata.map((user) => user.password)

//todo collect input values from the input field
let [FormData, setFormdata]=useState({email : "", password :""})
const [showPassword, setShowPassword] = useState(false)
let handleInput = (e)=>{
  setFormdata({
    ...FormData,
    [e.target.name] : e.target.value
  })
}
let handleSubmit = (e)=>{
  e.preventDefault()
  let {email, password} = FormData;

  //todo: to check the email /password is present or not in Database & target index value

      let emailindex=usersEmail.indexOf(email)
      if(emailindex !== -1){
        let userPassword=usersdata[emailindex].password
        if(password=== userPassword){
          toast.success("Login success")
          navigate(`/userportal`)
          setFormdata({email : "", password :""})
        }else{
          toast.error("invalid password")
        }
      }else{
        toast.error('invalid Email Address')
      }
}

  return (
    <>
         <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              value={FormData.email}
              onChange={handleInput}
              placeholder="Enter user Email address"
              required
               />

             <div className="password-field">
               <input
                 type={showPassword ? 'text' : 'password'}
                 name="password"
                 value={FormData.password}
                 onChange={handleInput}
                 placeholder="Enter password"
                 required
               />
               <button
                 className="password-toggle"
                 type="button"
                 onClick={() => setShowPassword((shown) => !shown)}
                 aria-label={showPassword ? 'Hide password' : 'Show password'}
                 title={showPassword ? 'Hide password' : 'Show password'}
               >
                 {showPassword ? '🙈' : '👁'}
               </button>
             </div>
          <button type="submit" >user login</button>
            </form>
           </>
  )
}

export default UsersLogin

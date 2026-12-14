import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AdminLogin = () => {
  let [formdata, setformdata]=useState({email:"", password:""})
  let[errmsz, seterrmsz]=useState("")

  const navigate=useNavigate()
  
  let handleInput =(e)=>{
    let key = e.target.name
    let val=e.target.value
      // console.log(key , val)
      setformdata({
        ...formdata,
        [key] :val
      })
      // console.log(key, val)
  }

  let handleSubmit=(e)=>{
  e.preventDefault()
  let input=e.target
  let {email, password}= formdata
  let credentials={
    admin_email:"admin@gmail.com",
    admin_password:"admin@123"
  }
  let{admin_email, admin_password}=credentials

  let errborder='solid 2px red'
  let succesborder='solid 2px green'
  if(email=== admin_email){
    input[0].style.border=succesborder
    if(password===admin_password){
      input[1].style.border=succesborder
         toast.success("Successfully login")
         seterrmsz(<span style={{color:'green'}}>login success </span>)
         setformdata({email:" ", password:" "})
         navigate(`/adminportal`)
  }else{
    toast.error('Invalid password')
      seterrmsz(<span style={{color:'red'}}>Password is invalid </span>)
    input[1].style.border=errborder

  }
  
  }else{
    toast.error('email is invalid')
    seterrmsz(<span style={{color:'red'}}>email is invalid </span>)
    input[0].style.border=errborder
  }
  }
  return (
    <div>
     <>
       <form onSubmit={handleSubmit}>
           
            <input
              type="email"
              placeholder='Enter Admin Email address'
              onChange={handleInput}
              name="email"
              value={formdata.email}
              required
            />
            <input
              type="password"
              placeholder='Enter password'
              minLength={8}
              onChange={handleInput}
              name="password"
              value={formdata.password}
              pattern="(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}"
              title="Use at least 8 characters, including a number and a special character."
              required
            />
            <h2>{errmsz}</h2>
            <button >admin login</button>
          </form>
     </>
    </div>
  )
}

export default AdminLogin

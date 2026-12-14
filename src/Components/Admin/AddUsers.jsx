import { useState } from 'react'
import './AddUsers.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const AddUsers = () => {
  const navigate = useNavigate()
  let[formData, setFormData]=useState({
            firstname :"",
            surname : "",
            contact : "",
            email :"",
            password : "",
            dateofbirth : "",
            place :""
  })
  let handleInput =(e)=>{
    let key = e.target.name
    let val = e.target.value
    // console.log(key, val)
    setFormData(()=>({
        ...formData, 
        [key]:val,
    }))
  }
  let handleSubmit =async (e)=>{
    e.preventDefault()
    // console.log(formData)
   try {
     const { data: users } = await axios.get('http://localhost:4000/users')
    const email = formData.email.trim().toLowerCase()
    const contact = formData.contact.replace(/\D/g, '')

    const userExists = users.some(
      (user) =>
        user.email?.trim().toLowerCase() === email ||
        user.contact?.replace(/\D/g, '') === contact
    )

    if (userExists) {
      toast.error('User already exists')
      return
    }
      axios.post(`http://localhost:4000/users` , formData)
      toast.success(`User is Registered`)
      navigate(`/adminportal/users`)
       setFormData({
      firstname :"",
      surname : "",
      contact : "",
      email :"",
      password : "",
      dateofbirth : "",
      place :""
  });
   } catch (error) {

    toast.error(`Network Error`)
   }finally{
       console.log("done...!")
     
   }
  }
  return (
    <>
        <div className="add-users">
            <h1>Add users Details</h1>
             
            <div className="formbox">
                <div className="head">
                    <h3>Enter User Details </h3>
                   <div className="close">
              <button onClick={()=>navigate(`/adminportal/users`)}>❌</button>
                  </div>
                </div>
               
                <form onSubmit={handleSubmit}>
                    <label >
                        User Name:
                        <input
                          type="text"
                          placeholder='Enter First Name'
                          minLength={2}
                          maxLength={50}
                          required
                          name="firstname"
                          value={formData.firstname}
                          onChange={handleInput}
                        />
                        <input
                          type="text"
                          placeholder='Enter Last Name'
                          minLength={2}
                          maxLength={50}
                          required
                          name="surname"
                          value={formData.surname}
                          onChange={handleInput}
                        />
                    </label>

                    <label >
                        Contact Number:
                        <input
                         type="tel"
                         placeholder='Enter 10-digit contact number'
                         pattern='[0-9]{10}'
                         title='Enter a 10-digit contact number'
                         required
                         name="contact"
                         value={formData.contact}
                         onChange={handleInput}
                        />
                    </label>

                    <label>
                        Email Address:
                        <input type="email" 
                        placeholder='Enter Email Address' 
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleInput}
                        />
                    </label>

                    <label >
                        Password:
                        <input
                          type="password"
                          placeholder='Enter Password'
                          minLength={8}
                          maxLength={64}
                          required
                          name="password"
                          value={formData.password}
                          onChange={handleInput}
                        />
                    </label>

                    <label >
                        Date of Birth :
                        <input type="date" max={new Date().toISOString().slice(0, 10)} required
                        name="dateofbirth"
                        value={formData.dateofbirth}
                        onChange={handleInput}
                         />
                    </label>

                    <label >
                        Place :
                        <input type="text" placeholder='Enter Place' maxLength={100} required 
                        name="place"
                        value={formData.place}
                        onChange={handleInput}
                        />
                    </label>

                    <button>
                        add users
                    </button>
                </form>
            </div>
        </div>
    </>
  )
}

export default AddUsers

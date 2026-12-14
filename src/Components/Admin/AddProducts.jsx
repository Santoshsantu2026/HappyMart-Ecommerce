import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddProducts.css'
import axios from 'axios'
import { toast } from 'react-toastify'

const AddProducts = () => {
  const navigate = useNavigate()
 

let[formData, setformData]=useState({
    title : "",
    price: "",
    description:"",
    category:"",
    image:"",
    rating:{
        rate: "",
        count: ""
    }
})

  let handleInput =(e) =>{
    let key  =e.target.name
    let val = e.target.value
    //  console.log(key, val)
    if (key === "rate" || key === "count") {
  setformData({
    ...formData,
    rating: {
      ...formData.rating,
      [key]: val
    }
    
  })
} else {
  setformData({
    ...formData,
    [key]: val
  })
}
  }
  let handleSubmit =async (e)=>{
   e.preventDefault()
   let newProduct = {
    ...formData, 
    price:Number(formData.price),
    rating:{
        rate:Number(formData.rating.rate),
        count:Number(formData.rating.count)
    }
   }
   try {
  await axios.post('http://localhost:4000/products', newProduct)
  toast.success(`product is added`)
  setformData({
     title : "",
    price: "",
    description:"",
    category:"",
    image:"",
    rating:{
        rate: "",
        count: ""
    }
})
navigate(`/adminportal/products`)
} catch (error) {
  toast.error(`Network Error`)
}finally{
    console.log("done...!")
  
}
  };

  return (
    <>
    <div className="add-products">
        <div className="head">
            <h1>Add Product</h1>
             <div className="close">
            <button onClick={()=>navigate(`/adminportal/products`)}>❌</button>
          </div>
        </div>
        <div className="formbox">
            <form onSubmit={handleSubmit}>
            <label >
                Enter Title:
                <input 
                type="text" 
                placeholder='Enter Title name' 
                onChange={handleInput}
                name="title"
                value={formData.title}
                required
                />
            </label>

            <label >
                Enter Price:
                <input type="text" 
                placeholder='Enter Price' 
                onChange={handleInput}
                    name="price"
                    value={formData.price}
                    required
                />
            </label>

            <label >
                Enter Description:
                <textarea 
                placeholder='Enter Description'
                name="description"
                onChange={handleInput}
                value={formData.description}
                required
                />
            </label>

            <label >
                Enter Category:
                <select name="category" value={formData.category} onChange={handleInput} required>
                    <option value="">Select Category</option>
                    <option value="men's clothing">Men's clothing</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="electronics">Electronics</option>
                    <option value="women's clothing">Women's clothing</option>

                </select>
               
            </label>

            <label >
                Enter Image Path:
                <input
                 type="text" 
                 placeholder='Enter Image Path/URL' 
                 onChange={handleInput}
                 name="image"
                 value={formData.image}
                 required
                 />
            </label>

            <label >
                Enter Rate:
                <input type="text" 
                placeholder='Enter Rate'
                onChange={handleInput} 
                name="rate"
                value={formData.rating.rate}
                required
                />
            </label>

            <label >
                Enter Count:
                <input type="text"
                 placeholder='Enter Count' 
                 onChange={handleInput}
                 name="count"
                 value={formData.rating.count}
                 required
                 />
            </label>
            <button>
                add product
            </button>
            </form>
        </div>
    </div>
    </>
  )
}

export default AddProducts

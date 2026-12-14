import axios from 'axios'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import './ViewMore.css'
import { toast } from 'react-toastify'

const ViewMore = () => {
    let params= useParams()
    let productId = params.id
    // console.log(productId)
const navigate = useNavigate()
const locationObj = useLocation()
let bool=locationObj.pathname.startsWith(`/adminportal`)

    
let [isAddingToCart, setIsAddingToCart] = useState("")
const addtoCart = async () => {
  try {
   let cartdata= await axios.post(`http://localhost:4000/carts`, {
      productId,
      title,
      price,
      image,
    })
    setIsAddingToCart(cartdata.data)


    toast.success(`${title} added to cart`)
  } catch (error) {
    console.error(error)
    toast.error('Could not add product to cart')
  }
}
let [oneProduct, setoneProduct]=useState({})
let fetchSingleProduct =async ()=>{
  let singleData = await axios.get(`http://localhost:4000/products/${productId}`)
  setoneProduct(singleData.data)
}
useEffect(()=>{
  fetchSingleProduct()
},[])


let {title,price,description, category, image, rating} = oneProduct

    let handleDelete = ()=>{
     let bool= window.confirm(`Do you want to delete this product`)
      if(bool){
        axios.delete(`http://localhost:4000/products/${productId}`)
        toast.error(`Product is Deleted`)
        navigate(`/adminportal/products`)
      }else{
        toast.warn(`Product is Not Deleted`)
      }
    }
    let handleClose = ()=>{
      if(bool){
        navigate(`/adminportal/products`)
      }else{
        navigate(`/userportal/products`)
      }
    }
   

  return (
     <>
       <div className="viewmore">
        <div className="card">
          <div className="close">
            <button onClick={handleClose}>
              ❌
              </button>
          </div>
          <div className="left">
            <div className="catagory">
              {category}
              </div>
            <div className="image">
              <img src={image} alt="" />
            </div>
          </div>
          <div className="right">
            <div className="title">
              {title}
              </div>
            <div className="desc">{description}</div>
            <div className="box">
              <div className="rating">
                <div className="rate">{rating?.rate}</div>
                <div className="count">{rating?.count}</div>
               </div>
               <div className="price">₹{Math.floor(price*92.65)}.00/-</div>
               <div className="btn">
                {bool ?
                <button className='dlt'onClick={handleDelete}>
                  Delete
                  </button>:
                  <button className='addtocart' onClick={addtoCart} disabled={isAddingToCart || !title}>
                 {isAddingToCart ? 'Adding...' : 'Add to Cart'}
                  </button>}
               </div>
            </div>
          </div>
        </div>
       </div>
     </>
  )
}

export default ViewMore

import axios from 'axios'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const categories = [
  { label: 'All', value: 'all' },
  { label: "Men's clothing", value: "men's clothing" },
  { label: 'Jewelery', value: 'jewelery' },
  { label: 'Electronics', value: 'electronics' },
  { label: "Women's clothing", value: "women's clothing" },
]

const Products = () => {
  const loacationObject=useLocation()
  let bool= loacationObject.pathname.startsWith(`/adminportal`)
  let[products, setproducts] =useState([]);
  let[selectedCategory, setSelectedCategory] =useState('all')
  let fetchApi = async ()=>{
   let apidata=await axios.get(`http://localhost:4000/products`);
   setproducts(apidata.data)
  }
  useEffect(()=>{
     fetchApi()
  },[])
const navigate= useNavigate()



let handleViewmoreBtn=(id)=>{
     if(bool){
       navigate(`/adminportal/ViewMore/${id}`)
     }else{
       navigate(`/userportal/ViewMore/${id}`)
     }
}
const visibleProducts = selectedCategory === 'all'
  ? products
  : products.filter((product) => product.category === selectedCategory)

  return (
   <>
   <div className="products">
    <div className="head">
         <h1>All Products</h1>  
         {bool && <button onClick={()=>navigate(`/adminportal/addproducts`)}>
          Add Product
         </button>}
    </div>

    <div className="products-category-bar" role="group" aria-label="Filter products by category">
      {categories.map(({ label, value }) => (
        <button
          key={value}
          type="button"
          className={`products-category-filter${selectedCategory === value ? ' active' : ''}`}
          aria-pressed={selectedCategory === value}
          onClick={() => setSelectedCategory(value)}
        >
          {label}
        </button>
      ))}
    </div>

    <p className="products-result-count" aria-live="polite">
      Showing {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
    </p>
    
    <div className="container">
      {visibleProducts.map((elem)=>{
        let {id, title, category, price, rating, image} =elem;
        return(
          <div className="card" key={id}>
            <div className="category">{category}</div>
            <img src={image} alt="" />
            <div className="title">{title}</div>
            <div className="box">
              <div className="rating">
                <div className="rate">{rating.rate}</div>
                <div className="count">{rating.count}</div>
              </div>
              <div className="price">₹{Math.floor(price*92.65)}.00/-</div>
            </div>
            <div className="btn">
              <button onClick={()=>handleViewmoreBtn(id)}>
                View More
              </button>
            </div>
          </div>
        )
      })}
      {visibleProducts.length === 0 && (
        <p className="products-empty-category">No products found in this category.</p>
      )}
    </div>
   </div>
   </>
  )
}

export default Products

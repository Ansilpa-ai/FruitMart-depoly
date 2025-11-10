import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import '../User/viewStyle.css'

export default function Userview(){
  
  const [product,setProduct] = useState([])

  useEffect(()=>{
    try{
    axios.get("http://localhost:9000/viewproduct")
    .then((res)=>{
      setProduct(res.data)
    })
    .catch((res)=>{
      console.log(res.data)
    })
    }
    catch(err){
     console.log("Error",err)
    }
  },[])  

  function addToCart(productId,quantity){
    const userId = sessionStorage.getItem('id')
    try{
     axios.post("http://localhost:9000/addcart",{userId,productId,quantity})
     .then((res)=>{
      alert(res.data)
     })
     .catch((res)=>{
      alert(res.data)
     })
    }
    catch(err){
     console.log("Error",err)
    }
  }
  console.log(product)

  return (
    <>
    <h1><a href='/user/viewcart'>CART</a></h1>
    <h1>USER PAGE VIEW</h1>
    <div className='gridcontainer'>
    {
      product.map((item)=>(
        <div className='gridbox' key={item._id}>
          <h1>{item.productname}</h1>
          <h2>{item.price}</h2>
          <h2>{item.quantity}</h2>
          <img src={`http://localhost:9000/${item.image}`} width={100} height={100} alt="" />
          <button onClick={()=>addToCart(item._id,1)}>ADD TO CART</button>
        </div>
      ))
    }
    </div>
    </>
  )
}



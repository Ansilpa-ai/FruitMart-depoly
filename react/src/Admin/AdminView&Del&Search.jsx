import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../Admin/viewStyle.css'

export default function Adminview () {

 const navigate = useNavigate()
 const [product,setProduct] = useState([])
 const [search,setSearch] = useState('')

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

 const deleteProduct = (id) =>{
  try{
    axios.delete("http://localhost:9000/deleteproduct",{headers:{_id:id}})
    .then((res)=>{
      alert(res.data)
      window.location.reload()
    })
    .catch((res)=>{
      console.log(res.data)
    })
  }
  catch(err){
    consdole.log("Error",err)
  }
 }
 function SearchIT(){
  if(search){
    const filtered = product.filter(a=>a.productname.toLowerCase().includes(search.toLowerCase()))
    setProduct(filtered)
  }
 } 
 console.log(product)


  return (
    <>
    <div className='Searchbar'>
    <input type="search" name='search' placeholder='name' id='' onChange={(e)=>setSearch(e.target.value)} />  
    <button onClick={SearchIT}>Search</button>
    <h1>ADMINVIEW PAGE</h1> 
    <div className='navbar'>
     <button onClick={()=>{navigate(`/admin/addproduct`)}}>ADD PRODUCT TO THE CART</button>
    </div>
    <div className='gridcontainer'>
     {
      product.map((item)=>(
        <div className='gridbox' key={item._id}>
         <h1>{item.productname}</h1>
         <img src={`http://localhost:9000/${item.image}`} width={100} height={100} alt="" />
         <h2>{item.price}</h2>
         <h2>{item.quantity}</h2>
         <div className='adminbutton'>
          <button><a href={`/admin/editproduct/${item._id}`}>EDIT</a></button>
          <button onClick={()=>{deleteProduct(item._id)}}>DELETE</button>
         </div>
        </div>
      ))
     }
    </div>
    </div>
    
    </>
    
  )
}



import React from "react";
import { useState,useEffect,useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function EditProduct(){
    const [product,setProduct] = useState({})
    const [holder,setHolder] = useState([])
    const navigate = useNavigate()
    const params = useParams()
    const refelement = useRef({})
     console.log(params.id)

    useEffect(()=>{
     try{
     axios.get(`http://localhost:9000/editproduct/${params.id}`)
     .then((res)=>{
        const response = res.data
        console.log(response)
        setHolder(response.productname)
        const element = refelement.current
        element['price'].value = response.price
        element['quantity'].value = response.quantity
     })
     }
     catch(err){
     console.log(err)
     }
    },[])

    const handleChange = (e) =>{
        setProduct({...product,[e.target.name]:e.target.value})
    }
    const handleSubmit = (e) =>{
        e.preventDefault()
        try{
            axios.put(`http://localhost:9000/updateproduct/${params.id}`,product)
            .then((res)=>{
                alert(res.data)
                navigate('/admin/adminview')
            })
            .catch((err)=>{
                console.log(err)
            })
        }
        catch(err){
            console.log("Error",err)
        }
    }

return(
    <>
    <h1>EDIT PRODUCT</h1>
    <form action="" onSubmit={handleSubmit} ref={refelement}>
        <p>ProductName: {holder}</p>
        <p>
          <input type="text" name="price" placeholder="Enter Price" onChange={handleChange} />  
        </p>
         <p>
          <input type="text" name="quantity" placeholder="Enter Quantity" onChange={handleChange} />  
        </p>
         <p>
          <input type="submit" value="submit" />  
        </p>
    </form>
    </>
)
}
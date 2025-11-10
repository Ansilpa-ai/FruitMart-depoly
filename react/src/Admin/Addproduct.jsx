import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Addproduct(){

    const [product,setProduct] = useState({})
    const [image,setImage] = useState(null)
    const navigate = useNavigate()

    const handleChange = (e) =>{
        setProduct({...product,[e.target.name]:e.target.value})
    }
    const handleImage = (e) =>{
        setImage(e.target.files[0])
    }

    const handleSubmit = (e) =>{
        e.preventDefault()
        const formdata = new FormData()
        formdata.append("productname",product.productname)
        formdata.append("price",product.price)
        formdata.append("quantity",product.quantity)
        if(image){
            formdata.append("image",image)
        }
    
        try{
          axios.post("http://localhost:9000/addproduct",formdata,
            {headers:{"Content-Type":"multipart/form-data"}})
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
        <h1>ADD PRODUCT</h1>
        <form action="" onSubmit={handleSubmit}>
          <p>
            <input type="text" name="productname" onChange={handleChange} placeholder="Productname" />
          </p>
          <p>
            <input type="text" name="price" onChange={handleChange} placeholder="Price" />
          </p>
          <p>
            <input type="text" name="quantity" onChange={handleChange} placeholder="Quantity" />
          </p>
          <p>
            <input type="file" name="image" onChange={handleImage} />
          </p>
          <p>
            <input type="submit" value="submit" />
          </p>
        </form>
        </>
    )
}
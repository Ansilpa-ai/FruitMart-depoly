import axios from "axios";
import { useState,useEffect } from "react";
import '../User/viewStyle.css'

export default function ViewCart(){

    const [cart,setCart] = useState([])
    
    useEffect(()=>{
        try{
            const userId = sessionStorage.getItem('id')
            console.log(userId)
            axios.get(`http://localhost:9000/viewcart/${userId}`)
            // axios.get("http://localhost:9000/viewcart",(userId))
          .then((res)=>{
            console.log(res.data)
            const it = res.data.Items
            setCart(it)
          })  
          .catch((err)=>{
            console.log(err)
          })
        }
        catch(err){
            console.log("Error",err)
        }
    },[])

    return(
        <>
        <h1> CART </h1>
        <div className="cartcontainer"></div>
        {
            cart.map((item)=>
            <div className="cartbox" key={item._id}>
              <h1>{item.productId.productname}</h1>
              <img src={`http://localhost:9000/${item.productId.image}`} 
              width={100} height={100} alt="" />
              <h1>NO:s {item.quantity}</h1>
            </div>
            )
        }
        </>
    )
}
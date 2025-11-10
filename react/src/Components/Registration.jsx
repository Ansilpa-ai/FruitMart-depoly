import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../Components/Registeration.css'


export default function RegUser(){

const [state,setState] = useState({
  username:"",
  email:"",
  password:""
})

const navigate = useNavigate()

const handleChange = (e) =>{
  setState({...state,[e.target.name]: e.target.value})}

  const handleSubmit = (e) =>{
    e.preventDefault()
    try{
      axios.post('http://localhost:9000/register',state)
      .then((res)=>{
        alert(res.data)
        navigate('/')
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    catch(err){
      console.log("Error",err)
    }
  }

  return (
   <>
   
   <div className='page-background'>
    <div className='register-form'>
     <h1>REGISTER</h1>
    <form action="" onSubmit={handleSubmit}>
     <p>
      <input className='inp' type="text" name='username' onChange={handleChange} placeholder='Enter Name' />
     </p>
     <p>
      <input className='inp' type="email" name='email' onChange={handleChange} placeholder='Enter Email' />
     </p>
     <p>
      <input className='inp' type="password" name='password' onChange={handleChange} placeholder='Enter Password' />
     </p>
     <button className='regbutton'>Submit</button>
    </form>
    </div>
   
    </div>
     <button className='regbutton2' onClick={()=>{navigate('/login')}} >Login</button>
    
   </>
  )
}



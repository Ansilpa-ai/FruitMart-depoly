import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Navbar/Navbar.css'

const Navbar = () => {

 const navigate = useNavigate()

  return (
    <div className='home-navbar'>
        <div className='navbar-name'>
           {/* <img src={logos} alt="" width={50} height={50} /> */}
          
         <h2 onClick={()=>{navigate('/')}}><i class="fa-solid fa-lemon"></i> FruitMart</h2>
        </div>
        <div className='navbar-list'>
          <ul>
            <li onClick={()=>{navigate('/')}}>Home</li>
            <li onClick={()=>{navigate('/second')}}>Menu</li>
            <li onClick={()=>{navigate('/offer')}}>Offer</li>
            <li onClick={()=>{navigate('/Special')}}>Special Offer</li>
            <li onClick={()=>{navigate('/footer')}}>Contact Us</li>
          </ul>
        </div>
        <div className='navbar-login'>
         <button onClick={()=>{navigate('/login')}}>Login</button>
        </div>
     </div>
  )
}

export default Navbar

import React from 'react'
import '../Home/Home.css'
import Second from '../Second-section/Second'
// import logos from '../Home/Homeimage/logos.png'



const Home = () => {
  return (
    <div className='home-outline'>
    
     <div className='home-navbar'>
        <div className='navbar-name'>
           {/* <img src={logos} alt="" width={50} height={50} /> */}
          
         <h2><i class="fa-solid fa-lemon"></i> FruitMart</h2>
        </div>
        <div className='navbar-list'>
          <ul>
            <li>Home</li>
            <li>Menu</li>
            <li>Offer</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className='navbar-login'>
         <button>Login</button>
        </div>
     </div>

        <div className='home-center'>
      <p className='firstp'>Welcome to FruitMart</p>
      <h1>Always Best Fruits 
        <br />For Everyone</h1>
      <p>Anytime-Anywhere</p>
      <button>Shop now</button>
        </div>

        <Second/>
 
    </div>
  )
}

export default Home

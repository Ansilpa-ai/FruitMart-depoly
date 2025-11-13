import React from 'react'
import { useState } from 'react'
import '../Home/Home.css'
import Second from '../Second-section/Second'
import OfferSection from '../Third-section/OfferSection'
import SpecialOffer from '../Fourth-Section/SpecialOffer'
import Footer from '../Footer-Section/Footer'
import { useNavigate } from 'react-router-dom'
import Dates from '../Fourth-Section/DatesImages/Ajwa.jpg'
import Banana from '../Third-Section/OfferImages/bananaNendran.jpg'
import Fruits from '../Second-section/Secondimage/Fruits.jpg'


const Home = () => {

  const navigate = useNavigate()

  const [showPopup, setShowPopup] = useState(false)


  return (
    <div className='home-outline'>

        <div className='home-center'>
      <p className='firstp'>Welcome to FruitMart</p>
      <h1>Always Best Fruits 
        <br />For Everyone</h1>
      <p>Anytime-Anywhere</p>
      <button onClick={()=>setShowPopup(true)}>Shop now</button>
        </div>

            {/* Popup Model */}
              
              { showPopup && (
                  <div className='popup-overlay' onClick={()=>setShowPopup(false)}>
                     <div className='popup-content' onClick={(e)=>e.stopPropagation()}>
                       <h2>Choose Your Category</h2>
                        <div className='popup-options'>
                        <div onClick={()=>navigate("/second")}><img src={Fruits} /><span>Fruits</span></div>
                          <div onClick={()=>navigate("/offer")}><img src={Banana} /><span>Banana</span></div>
                          <div onClick={()=>navigate("/Special")}><img src={Dates} /><span>Dates</span></div>
                        </div>
                        <button className='close-btn' onClick={()=>setShowPopup(false)}>
                          Close
                        </button>
                     </div>
                  </div>
              )}

        <Second/>
        <OfferSection/>
        <SpecialOffer/>
        <Footer/>
 
    </div>
  )
}

export default Home

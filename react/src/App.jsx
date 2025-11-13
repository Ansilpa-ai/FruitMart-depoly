import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import RegUser from './Components/Registration'
import Login from './Components/Login'
import Addproduct from './Admin/Addproduct'
import Userview from './User/Userview&Addcart'
import Adminview from './Admin/AdminView&Del&Search'
import EditProduct from './Admin/Edit&UpdateProduct'
import ViewCart from './User/viewCart'
import Home from './Components/Home/Home'
import Second from './Components/Second-section/Second'
import OfferSection from './Components/Third-section/OfferSection'
import SpecialOffer from './Components/Fourth-Section/SpecialOffer'
import Footer from './Components/Footer-Section/Footer'
import Navbar from './Components/Navbar/Navbar'



function App() {
  
 const location = useLocation();

 const isHomePage = location.pathname === "/";

  return (
    <>

    <Navbar/>
    <div style={{paddingTop:isHomePage ? "0px":"80px"}}>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/second' element={<Second/>}/>
      <Route path='/offer' element={<OfferSection/>}/>
      <Route path='/Special' element={<SpecialOffer/>}/>
      <Route path='/footer' element={<Footer/>}/>

      <Route path='/register' element={<RegUser/>}/>
      <Route path='/login' element={<Login/>}/>

      <Route path='/admin/addproduct' element={<Addproduct/>}/>
      <Route path='/admin/adminview' element={<Adminview/>}/>
      <Route path='/admin/editproduct/:id' element={<EditProduct/>}/>
      
     <Route path='/user/userview' element={<Userview/>}/>
     <Route path='/user/viewcart' element={<ViewCart/>}/>
    </Routes>
   </div>

    </>
  )
}

export default App

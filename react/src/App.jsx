import './App.css'
import { Route, Routes } from 'react-router-dom'
import RegUser from './Components/Registration'
import Login from './Components/Login'
import Addproduct from './Admin/Addproduct'
import Userview from './User/Userview&Addcart'
import Adminview from './Admin/AdminView&Del&Search'
import EditProduct from './Admin/Edit&UpdateProduct'
import ViewCart from './User/viewCart'
import Home from './Components/Home/Home'
import Second from './Components/Second-section/Second'



function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/second' element={<Second/>}/>
      <Route path='/register' element={<RegUser/>}/>
      <Route path='/login' element={<Login/>}/>

      <Route path='/admin/addproduct' element={<Addproduct/>}/>
      <Route path='/admin/adminview' element={<Adminview/>}/>
      <Route path='/admin/editproduct/:id' element={<EditProduct/>}/>
      
     <Route path='/user/userview' element={<Userview/>}/>
     <Route path='/user/viewcart' element={<ViewCart/>}/>
    </Routes>
    </>
  )
}

export default App

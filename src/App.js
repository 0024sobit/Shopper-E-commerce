import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes , Route } from 'react-router-dom';
import Shop from './Pages/Shop'
import ShopCatogory from './Pages/ShopCatogory';
import Product from './Pages/Product'
import Cart from './Pages/Cart'
import Login from './Pages/LoginSignUp'

function App() {
  return (             
    <div >      
      <BrowserRouter >          
        <Navbar />   
        <Routes>       
          <Route path='/' element={<Shop/>} />   
          <Route path='/mens' element={<ShopCatogory category="mens"/> } />
          <Route path='/womens' element={<ShopCatogory category="womens"/>} />
          <Route path='/kids' element={<ShopCatogory category="kids"/>} />
          <Route path='product' element={<Product />} >
            <Route path=':productId' element={<Product />} />
          </Route>
           <Route path='/cart' element={<Cart/>} />
            <Route path='/login' element={<Login/>} />
        </Routes> 
      </BrowserRouter>       
      
    </div>
  );    
}   

export default App;

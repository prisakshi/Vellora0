import { useEffect, useState } from 'react'
import './App.css'
import ProductList from './ProductList'
import CategoryFilter from './CategoryFilter'
import { BrowserRouter,Routes,Route,Link, useNavigate } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import ProductCatalog from './components/ProductCatalog'
import Cart from './components/AddToCart'
import ProductDetail from './components/ProductDetail'


function App() {
  const [isLoggedIn, setIsLoggedIn]=useState(localStorage.getItem("isLoggedIn")==="true");
  const navigate = useNavigate();

  useEffect(()=>{


    const loggedIn= localStorage.getItem("isLoggedIn");
    if(loggedIn) setIsLoggedIn(true)
  },[])
  
  const handleLogout=()=>{
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false)

  }

  return (
    <>
   
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/ProductCatalog">
            Velora
          </Link>

          <div>
            {!isLoggedIn ? (
              <>
                <Link className="btn btn-outline-light me-2" to="/register">
                  Register
                </Link>
                <Link className="btn btn-outline-light" to="/login">
                  Login
                </Link>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light me-2" to="/cart">
                  Cart
                </Link>
                <button className="btn btn-danger" onClick={()=>{handleLogout(); navigate("/")}}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>
           
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ProductCatalog" element={<ProductCatalog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    
    </>
  )
}

export default App

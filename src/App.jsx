import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import { CartProvider } from "./CartContext";
import Login from './components/Login';
import Navbar from "./components/Navbar";
import Signup from './components/Signup';
import Cart from './pages/Cart';
import Contact from './pages/Contact';
import Items from './pages/Items';
import Logout from './components/Logout';



const ScrollToTop = () => {
  const { pathname } = window.location;
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const App = () => {
const [isAuthenticated, setIsAuthenticated] = React.useState(Boolean(localStorage.getItem('authToken')));

useEffect(() => {
  const handler=() => {
    setIsAuthenticated(Boolean(localStorage.getItem('authToken')));
  }
  window.addEventListener('authStateChanged', handler);
  return () => {
    window.removeEventListener('authStateChanged', handler);
  };
}, []);

  return (
    <CartProvider>
      <ScrollToTop/>
      <Navbar isAuthenticated={isAuthenticated}/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/items' element={<Items/>}/>

      <Route path='/cart' element={isAuthenticated ? <Cart/> : <Navigate replace to="/login"/>}/>

      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/logout' element={<Logout/>}/>
      
{/* 
hoing to home */}
<Route path='*' element={<Navigate replace to="/"/>}/>
      </Routes>
      </CartProvider>
  )
}

export default App
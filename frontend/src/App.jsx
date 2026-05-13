import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import Header from './Components/layout/Header'
import Footer from './Components/layout/Footer'
import Menu from './Components/Menu'
import { loadUser } from './redux/actions/userActions'
import { useEffect } from 'react'
import store from "./redux/store.js";
import Login from './Components/user/Login'
import Signup from './Components/user/Register'
import Profile from './Components/user/Profile'
import UpdateProfile from './Components/user/UpdateProfile'
import Cart from './Components/cart/Cart'
import OrderSuccess from './Components/cart/OrderSuccess.jsx'
import OrderDetails from './Components/order/OrderDetails'
import ListOrders from './Components/order/ListOrders'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';

function App() {
  useEffect(() => {
    store.dispatch(loadUser());
  },[]);
  return (
    <>
    <ToastContainer />
      <Router>
        <div className="App">
          <Header />
          <div className="container container-fluids">
            <Routes>
              <Route path="/" element={<Home />} exact />
              <Route path="/users/me" element={<Profile />} />
              <Route path="/eats/stores/search/:keyword" element={<Home />} exact />
              <Route path="/eats/stores/:id/menus" element={<Menu/>}/>
              <Route path="/users/login" element={<Login />} />
              <Route path="/users/signup" element={<Signup />} />
              <Route path="/users/profile" element={<Profile />} />
              <Route path="/users/me/update" element={<UpdateProfile />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/eats/orders/:id" element={<OrderDetails />} />
              <Route path="/success" element={<OrderSuccess />} />
              <Route path="/eats/orders/me/myOrders" element={<ListOrders />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </>
  )
}

export default App

// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Home from './components/Home';
// import Login from './components/Login';

// import Signup from './components/Signup';
// import Cart from './components/Cart';
// import CategoryCarousel from './components/CategoryCarousel';
// import ProductDetail from './components/ProductDetail';
// import { CartProvider } from './components/CartContext';
// import Navbar from './components/Navbar';


// const App = () => {
//   return (
//     <CartProvider>
      
//         <Navbar />
//     <Routes>
//        <Route path="/login" element={<Login />} />
//        <Route path="/signup" element={<Signup />} />
//        <Route path="/cart" element={<Cart />}/>
//        <Route path="/" element={<Home />} />
//       <Route path="/" element={<CategoryCarousel />} />
//     <Route path="/product/:productId" element={<ProductDetail />} />
//    {/* <Route path="/product/:productId" element={<ProductDetails />} /> */}
//     </Routes>
  
//     </CartProvider>
//   );
// };

// export default App;


import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Cart from './components/Cart';
import CategoryCarousel from './components/CategoryCarousel';
import ProductDetail from './components/ProductDetail';
import Navbar from './components/Navbar';
import { CartProvider } from './components/CartContext';
import { UserProvider } from './components/UserContext'; // ✅ import UserProvider
import CategoryProducts from './components/CategoryProducts';
import OrderSummary from './components/OrderSummary';
import RazorpayPayment from './components/RazorpayPayment';


const App = () => {
  return (
    // <UserProvider> {/* ✅ Wrap everything in UserProvider */}
      <CartProvider>
        <UserProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<CategoryCarousel />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/category/:id" element={<CategoryProducts />} />
          <Route path="/" element={<h2>Welcome! Please select a category.</h2>} />
          <Route path="/payment" element={<RazorpayPayment />} /> 

          {/* dynamic route for order by id (this is the one you should navigate to) */}
          <Route path="/order-summary/:placeOrderId" element={<OrderSummary />} />

        </Routes>
        </UserProvider>
      </CartProvider>
    // </UserProvider>
  );
};

export default App;

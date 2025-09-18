
// // import React, { createContext, useContext, useState } from 'react';

// // const CartContext = createContext();

// // export const useCart = () => useContext(CartContext);

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);

// //   const addToCart = (product) => {
// //     setCartItems((prevItems) => {
// //       const existingItem = prevItems.find(item => item.id === product.id);
// //       if (existingItem) {
// //         return prevItems.map(item =>
// //           item.id === product.id
// //             ? { ...item, quantity: item.quantity + 1 }
// //             : item
// //         );
// //       }
// //       return [...prevItems, { ...product, quantity: 1 }];
// //     });
// //   };

// //   const removeFromCart = (id) => {
// //     setCartItems(prev => prev.filter(item => item.id !== id));
// //   };

// //   const increaseQuantity = (id) => {
// //     setCartItems(prev =>
// //       prev.map(item =>
// //         item.id === id ? { ...item, quantity: item.quantity + 1 } : item
// //       )
// //     );
// //   };

// //   const decreaseQuantity = (id) => {
// //     setCartItems(prev =>
// //       prev.map(item =>
// //         item.id === id
// //           ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
// //           : item
// //       )
// //     );
// //   };

// //   return (
// //     <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity }}>
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// // // import React, { createContext, useContext, useEffect, useState } from 'react';
// // // import { addCart, deleteCartById, retriveCartElements } from './API/CartApi';

// // // const CartContext = createContext();
// // // export const useCart = () => useContext(CartContext);

// // // export const CartProvider = ({ children }) => {
// // //   const [cartItems, setCartItems] = useState([]);
// // //   const customerId = localStorage.getItem('customerId');

// // //   // Load cart from backend
// // //   const fetchCart = async () => {
// // //     if (!customerId) return;
// // //     try {
// // //       const data = await retriveCartElements(customerId);
// // //       setCartItems(data || []);
// // //     } catch (err) {
// // //       console.error("Failed to fetch cart:", err);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchCart();
// // //   }, [customerId]);

// // //   const addToCartHandler = async (product) => {
// // //     if (!customerId) return;
// // //     try {
// // //       const payload = {
// // //         customerId: parseInt(customerId),
// // //         productId: product.id,
// // //         quantity: 1,
// // //       };
// // //       await addCart(payload);
// // //       fetchCart(); // refresh cart
// // //     } catch (err) {
// // //       console.error("Add to cart failed:", err);
// // //     }
// // //   };

// // //   const removeFromCartHandler = async (cartId) => {
// // //     try {
// // //       await deleteCartById(cartId);
// // //       fetchCart(); // refresh cart
// // //     } catch (err) {
// // //       console.error("Remove from cart failed:", err);
// // //     }
// // //   };

// // //   return (
// // //     <CartContext.Provider
// // //       value={{
// // //         cartItems,
// // //         addToCart: addToCartHandler,
// // //         removeFromCart: removeFromCartHandler,
// // //         reloadCart: fetchCart
// // //       }}
// // //     >
// // //       {children}
// // //     </CartContext.Provider>
// // //   );
// // // };




// // import React, { createContext, useContext, useState, useEffect } from 'react';
// // import { addCart, retriveCartElements, deleteCartById } from './API/CartApi';

// // const CartContext = createContext();

// // export const useCart = () => useContext(CartContext);

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);

// //   const customerId = localStorage.getItem("customerId");

// //   // Fetch cart from backend on mount
// //   useEffect(() => {
// //     if (customerId) {
// //       fetchCart();
// //     }
// //   }, [customerId]);

// //   const fetchCart = async () => {
// //     try {
// //       const data = await retriveCartElements(customerId);
// //       setCartItems(data || []);
// //     } catch (err) {
// //       console.error("Error fetching cart:", err);
// //     }
// //   };

// //   // Add to cart API
// //   const addToCartHandler = async (product) => {
// //     try {
// //       await addCart({
// //         customerId: customerId,
// //         productId: product.id,
// //         productName: product.name,
// //         quantity: 1,
// //         sellingCost: product.price,
// //         productPicPath: product.image,
// //       });
// //       // Refresh cart from backend after adding
// //       fetchCart();
// //     } catch (err) {
// //       console.error("Add to cart failed:", err);
// //     }
// //   };

// //   // Remove item
// //   const removeFromCartHandler = async (id) => {
// //     try {
// //       await deleteCartById(id);
// //       fetchCart();
// //     } catch (err) {
// //       console.error("Delete cart failed:", err);
// //     }
// //   };

// //   // Optional: increase/decrease quantity logic can be done with backend API calls if supported
// //   const increaseQuantity = (id) => {
// //     // implement backend API call if available
// //   };
// //   const decreaseQuantity = (id) => {
// //     // implement backend API call if available
// //   };

// //   return (
// //     <CartContext.Provider value={{
// //       cartItems,
// //       addToCart: addToCartHandler,
// //       removeFromCart: removeFromCartHandler,
// //       increaseQuantity,
// //       decreaseQuantity
// //     }}>
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };
// // import React, { createContext, useContext, useState, useEffect } from "react";
// // import {
// //   addCart,
// //   deleteCartById,
// //   retriveCartElements,
// // } from "./API/CartApi"; // adjust path if needed

// // const CartContext = createContext();

// // export const useCart = () => useContext(CartContext);

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);

// //   const customerId = localStorage.getItem("customerId"); // assume stored on login

// //   // Load cart from backend
// //   const fetchCart = async () => {
// //     if (!customerId) return;
// //     try {
// //       const response = await retriveCartElements(customerId);
// //       setCartItems(response?.data || []); // backend returns data array
// //     } catch (error) {
// //       console.error("Error fetching cart:", error);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchCart();
// //   }, [customerId]);

// //   // Add to cart and refresh
// //   const addToCart = async (product) => {
// //     try {
// //       const cartData = {
// //         customerId: parseInt(customerId),
// //         productId: product.productId,
// //         quantity: 1,
// //       };
// //       await addCart(cartData);
// //       fetchCart();
// //     } catch (error) {
// //       console.error("Error adding to cart:", error);
// //     }
// //   };

// //   // Remove from cart
// //   const removeFromCart = async (cartId) => {
// //     try {
// //       await deleteCartById(cartId);
// //       fetchCart();
// //     } catch (error) {
// //       console.error("Error removing from cart:", error);
// //     }
// //   };

// //   return (
// //     <CartContext.Provider
// //       value={{ cartItems, addToCart, removeFromCart, fetchCart }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// // src/context/CartContext.jsx
// // import React, { createContext, useContext, useState, useEffect } from "react";
// // import {
// //   addCart,
// //   retriveCartElements,
// //   deleteCartById,
// // } from "./API/CartApi"; // 👈 make sure path is correct

// // const CartContext = createContext();
// // export const useCart = () => useContext(CartContext);

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const [customerId, setCustomerId] = useState(null);

// //   // Load customerId from localStorage (set after login)
// //   useEffect(() => {
// //     const storedId = localStorage.getItem("customerId");
// //     if (storedId) {
// //       setCustomerId(storedId);
// //       fetchCart(storedId);
// //     }
// //   }, []);

// //   // ✅ Fetch cart from backend
// //   const fetchCart = async (custId = customerId) => {
// //     if (!custId) return;
// //     try {
// //       const data = await retriveCartElements(custId);
// //       setCartItems(data || []);
// //     } catch (err) {
// //       console.error("Error fetching cart:", err);
// //     }
// //   };

// //   // ✅ Add to cart (backend call)
// //   const addToCart = async (product) => {
// //     if (!customerId) {
// //       console.error("No customerId found. Please login first.");
// //       return;
// //     }
// //     try {
// //       const payload = {
// //         customerId: parseInt(customerId),
// //         productId: product.id, // 👈 from your ProductDetail
// //         quantity: 1,
// //       };
// //       await addCart(payload); // backend call
// //       await fetchCart(); // refresh
// //     } catch (err) {
// //       console.error("Error adding to cart:", err);
// //     }
// //   };

// //   // ✅ Remove from cart
// //   const removeFromCart = async (cartId) => {
// //     try {
// //       await deleteCartById(cartId);
// //       await fetchCart();
// //     } catch (err) {
// //       console.error("Error removing from cart:", err);
// //     }
// //   };

// //   return (
// //     <CartContext.Provider
// //       value={{ cartItems, addToCart, removeFromCart, fetchCart }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// // Working code add to cart src/context/CartContext.jsx 
// // import React, { createContext, useContext, useState, useEffect } from "react";
// // import {
// //   addCart,
// //   retriveCartElements,
// //   deleteCartById,
// // } from "./API/CartApi"; // 👈 adjust the path as needed

// // const CartContext = createContext();
// // export const useCart = () => useContext(CartContext);

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const [customerId, setCustomerId] = useState(null);

// //   // Load customerId from localStorage (set after login)
// //   useEffect(() => {
// //     const storedId = localStorage.getItem("customerId");
// //     if (storedId) {
// //       setCustomerId(storedId);
// //       fetchCart(storedId);
// //     }
// //   }, []);

// //   // ✅ Fetch cart from backend
// //   const fetchCart = async (custId = customerId) => {
// //     if (!custId) return;
// //     try {
// //       const data = await retriveCartElements(custId);
// //       setCartItems(data || []);
// //     } catch (err) {
// //       console.error("Error fetching cart:", err);
// //     }
// //   };

// //   // ✅ Add to cart (backend call with correct payload)
// //   const addToCart = async (product) => {
// //     if (!customerId) {
// //       console.error("No customerId found. Please login first.");
// //       return;
// //     }
// //     try {
// //       const payload = {
// //         cartId: 0, // new cart item
// //         customerDtoList: {
// //           customerId: parseInt(customerId),
// //           email: localStorage.getItem("email") || "",
// //           fullName: localStorage.getItem("fullName") || "",
// //           mobileNumber: localStorage.getItem("mobileNumber") || "",
// //           userName: localStorage.getItem("userName") || "",
// //         },
// //         productCartDto: {
// //           discount: product.discount || 0,
// //           productId: product.id,
// //           productMrp: product.productMrp || 0,
// //           productName: product.name,
// //           productPic: product.image || "",
// //           productPicPath: product.image || "",
// //           sellingcost: product.price,
// //           specification: product.specification || "",
// //         },
// //       };

// //       await addCart(payload); // backend call
// //       await fetchCart(); // refresh UI from backend
// //     } catch (err) {
// //       console.error("Error adding to cart:", err);
// //     }
// //   };

// //   // ✅ Remove from cart
// //   const removeFromCart = async (cartId) => {
// //     try {
// //       await deleteCartById(cartId);
// //       await fetchCart();
// //     } catch (err) {
// //       console.error("Error removing from cart:", err);
// //     }
// //   };

// //   return (
// //     <CartContext.Provider
// //       value={{ cartItems, addToCart, removeFromCart, fetchCart }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };


// // import React, { createContext, useContext, useState, useEffect } from "react";
// // import {
// //   addCart,
// //   retriveCartElements,
// //   deleteCartById,
// // } from "./API/CartApi"; // 👈 adjust path if needed

// // const CartContext = createContext();
// // export const useCart = () => useContext(CartContext);

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const [customerId, setCustomerId] = useState(null);

// //   // Load customerId from localStorage (set after login)
// //   useEffect(() => {
// //     const storedId = localStorage.getItem("customerId");
// //     if (storedId) {
// //       setCustomerId(storedId);
// //       fetchCart(storedId);
// //     }
// //   }, []);

// //   // 📦 Fetch cart from backend
// //   const fetchCart = async (custId = customerId) => {
// //     if (!custId) return;
// //     try {
// //       const data = await retriveCartElements(custId);
// //       setCartItems(data || []);
// //     } catch (err) {
// //       console.error("Error fetching cart:", err);
// //     }
// //   };

// //   // ➕ Add to cart
// //   const addToCart = async (product) => {
// //     if (!customerId) {
// //       console.error("No customerId found. Please login first.");
// //       return;
// //     }
// //     try {
// //       const payload = {
// //         cartId: 0, // new cart item
// //         customerDtoList: {
// //           customerId: parseInt(customerId),
// //           email: localStorage.getItem("email") || "",
// //           fullName: localStorage.getItem("fullName") || "",
// //           mobileNumber: localStorage.getItem("mobileNumber") || "",
// //           userName: localStorage.getItem("userName") || "",
// //         },
// //         productCartDto: {
// //           discount: product.discount || 0,
// //           productId: product.id,
// //           productMrp: product.productMrp || 0,
// //           productName: product.name,
// //           productPic: product.image || "",
// //           productPicPath: product.image || "",
// //           sellingcost: product.price,
// //           specification: product.specification || "",
// //         },
// //       };

// //       await addCart(payload); // call API
// //       await fetchCart(); // refresh cart items
// //     } catch (err) {
// //       console.error("Error adding to cart:", err);
// //     }
// //   };

// //   // ❌ Remove from cart
// //   const removeFromCart = async (cartId) => {
// //     try {
// //       await deleteCartById(cartId);
// //       await fetchCart();
// //     } catch (err) {
// //       console.error("Error removing from cart:", err);
// //     }
// //   };

// //   return (
// //     <CartContext.Provider
// //       value={{ cartItems, addToCart, removeFromCart, fetchCart }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// // import React, { createContext, useContext, useState, useEffect } from "react";
// // import {
// //   addCart,
// //   retriveCartElements,
// //   deleteCartById,
// //   getProductByCartId,
// // } from "./API/CartApi"; // 👈 adjust path if needed

// // const CartContext = createContext();
// // export const useCart = () => useContext(CartContext);

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const [customerId, setCustomerId] = useState(null);

// //   // Load customerId (set after login)
// //   useEffect(() => {
// //     const storedId = localStorage.getItem("customerId");
// //     if (storedId) {
// //       setCustomerId(storedId);
// //       fetchCart();
// //     }
// //   }, []);

// //   // 📦 Fetch cart from backend
// //   const fetchCart = async () => {
// //     try {
// //       const cartId = localStorage.getItem("cartId");
// //       if (cartId) {
// //         const data = await getProductByCartId(cartId);
// //         setCartItems(data || []);
// //       } else if (customerId) {
// //         const data = await retriveCartElements(customerId);
// //         setCartItems(data || []);
// //       }
// //     } catch (err) {
// //       console.error("Error fetching cart:", err);
// //     }
// //   };

// //   // ➕ Add to cart
// //   const addToCart = async (product) => {
// //     if (!customerId) {
// //       console.error("No customerId found. Please login first.");
// //       return;
// //     }

// //     try {
// //       const payload = {
// //         cartId: 0, // new cart item
// //         customerDtoList: {
// //           customerId: parseInt(customerId),
// //           email: localStorage.getItem("email") || "",
// //           fullName: localStorage.getItem("fullName") || "",
// //           mobileNumber: localStorage.getItem("mobileNumber") || "",
// //           userName: localStorage.getItem("userName") || "",
// //         },
// //         productCartDto: {
// //           discount: product.discount || 0,
// //           productId: product.id,
// //           productMrp: product.productMrp || 0,
// //           productName: product.name,
// //           productPic: product.image || "",
// //           productPicPath: product.image || "",
// //           sellingcost: product.price,
// //           specification: product.specification || "",
// //         },
// //       };

// //       const res = await addCart(payload);

// //       // 🛑 Save cartId from response
// //       if (res?.cartId) {
// //         localStorage.setItem("cartId", res.cartId);
// //       }

// //       await fetchCart(); // refresh
// //     } catch (err) {
// //       console.error("Error adding to cart:", err);
// //     }
// //   };

// //   // ❌ Remove from cart
// //   const removeFromCart = async (cartId) => {
// //     try {
// //       await deleteCartById(cartId);
// //       await fetchCart();
// //     } catch (err) {
// //       console.error("Error removing from cart:", err);
// //     }
// //   };

// //   return (
// //     <CartContext.Provider
// //       value={{ cartItems, addToCart, removeFromCart, fetchCart }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// import React, { createContext, useContext, useState, useEffect } from "react";
// import {
//   addCart,
//   retriveCartElements,
//   deleteCartById,
//   getProductByCartId,
// } from "./API/CartApi"; // 👈 adjust path if needed

// const CartContext = createContext();
// export const useCart = () => useContext(CartContext);

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);
//   const [customerId, setCustomerId] = useState(null);

//   // Load customerId (set after login)
//   useEffect(() => {
//     const storedId = localStorage.getItem("customerId");
//     if (storedId) {
//       setCustomerId(storedId);
//       fetchCart(storedId);
//     }
//   }, []);

//   // 📦 Fetch cart from backend
//   const fetchCart = async (custId = customerId) => {
//     try {
//       if (!custId) return;

//       const data = await retriveCartElements(custId);
//       setCartItems(data || []);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//     }
//   };

//   // ➕ Add to cart
//   const addToCart = async (product) => {
//     if (!customerId) {
//       console.error("No customerId found. Please login first.");
//       return;
//     }

//     try {
//       const payload = {
//         cartId: 0, // new cart item
//         customerDtoList: {
//           customerId: parseInt(customerId),
//           email: localStorage.getItem("email") || "",
//           fullName: localStorage.getItem("fullName") || "",
//           mobileNumber: localStorage.getItem("mobileNumber") || "",
//           userName: localStorage.getItem("userName") || "",
//         },
//         productCartDto: {
//           discount: product.discount || 0,
//           productId: product.id,
//           productMrp: product.productMrp || 0,
//           productName: product.name,
//           productPic: product.image || "",
//           productPicPath: product.image || "",
//           sellingcost: product.price,
//           specification: product.specification || "",
//         },
//       };

//       const res = await addCart(payload);

//       if (res?.cartId) {
//         localStorage.setItem("cartId", res.cartId);
//       }

//       await fetchCart();
//     } catch (err) {
//       console.error("Error adding to cart:", err);
//     }
//   };

//   // ❌ Remove from cart
//   const removeFromCart = async (cartId) => {
//     try {
//       await deleteCartById(cartId);
//       await fetchCart();
//     } catch (err) {
//       console.error("Error removing from cart:", err);
//     }
//   };

//   return (
//     <CartContext.Provider
//       value={{ cartItems, addToCart, removeFromCart, fetchCart }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };
import React, { createContext, useContext, useState, useEffect } from "react";
import {
  addCart,
  retriveCartElements,
  deleteCartById,
} from "./API/CartApi"; // 👈 adjust path if needed

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [customerId, setCustomerId] = useState(null);
  
  // Load customerId (set after login)
  useEffect(() => {
    const storedId = localStorage.getItem("customerId");
    if (storedId) {
      setCustomerId(storedId);
      fetchCart(storedId);
    }
  }, []);

  // 📦 Fetch cart from backend
  const fetchCart = async (custId = customerId) => {
    try {
      if (!custId) return;
      const data = await retriveCartElements(custId);
      setCartItems(data || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  // ➕ Add to cart
  const addToCart = async (product) => {
    if (!customerId) {
      console.error("No customerId found. Please login first.");
      return;
    }

    try {
      const payload = {
        cartId: 0,
        customerDtoList: {
          customerId: parseInt(customerId),
          email: localStorage.getItem("email") || "",
          fullName: localStorage.getItem("fullName") || "",
          mobileNumber: localStorage.getItem("mobileNumber") || "",
          userName: localStorage.getItem("userName") || "",
        },
        productCartDto: {
          discount: product.discount || 0,
          productId: product.id,
          productMrp: product.productMrp || 0,
          productName: product.name,
          productPic: product.image || "",
          productPicPath: product.image || "",
          sellingcost: product.price,
          specification: product.specification || "",
        },
      };

      const res = await addCart(payload);
      if (res?.cartId) {
        localStorage.setItem("cartId", res.cartId);
      }
      await fetchCart();
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  // ❌ Remove from cart
  const removeFromCart = async (cartId) => {
    try {
      await deleteCartById(cartId);
      await fetchCart();
    } catch (err) {
      console.error("Error removing from cart:", err);
    }
  };

  // 🧹 Clear cart (used on logout)
  const clearCart = () => {
    setCartItems([]);
    setCustomerId(null);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, fetchCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

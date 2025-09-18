
// // // // // // // // // import React from 'react';
// // // // // // // // // import { Box, Grid, Card, CardContent, Typography, Button, IconButton } from '@mui/material';
// // // // // // // // // import { Add, Remove, Delete } from '@mui/icons-material';
// // // // // // // // // import { useCart } from '../components/CartContext';

// // // // // // // // // const Cart = () => {
// // // // // // // // //   const { cartItems, addToCart, removeFromCart, decreaseQty } = useCart();

// // // // // // // // //   const calculateTotal = () => {
// // // // // // // // //     let total = 0;
// // // // // // // // //     cartItems.forEach(item => {
// // // // // // // // //       total += item.price * item.quantity;
// // // // // // // // //     });
// // // // // // // // //     return total;
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <Box sx={{ flexGrow: 1, p: 2,mt:12 }}>
// // // // // // // // //       <Grid container spacing={4} justifyContent="center" alignItems="flex-start">
// // // // // // // // //         {/* Product List */}
// // // // // // // // //         <Grid item xs={12} md={8}>
// // // // // // // // //           {cartItems.map(item => (
// // // // // // // // //             <Card key={item.id} sx={{ mb: 3 }}>
// // // // // // // // //               <CardContent>
// // // // // // // // //                 <Grid container spacing={2} alignItems="center">
// // // // // // // // //                   {/* Image on the left */}
// // // // // // // // //                   <Grid item xs={12} sm={4} textAlign="center">
// // // // // // // // //                     <Box
// // // // // // // // //                       component="img"
// // // // // // // // //                       src={item.image}
// // // // // // // // //                       alt={item.name}
// // // // // // // // //                       sx={{
// // // // // // // // //                         width: { xs: 100, sm: 120 },
// // // // // // // // //                         height: { xs: 100, sm: 120 },
// // // // // // // // //                         objectFit: 'contain',
// // // // // // // // //                         mx: 'auto'
// // // // // // // // //                       }}
// // // // // // // // //                     />
// // // // // // // // //                   </Grid>

// // // // // // // // //                   {/* Details on the right */}
// // // // // // // // //                   <Grid item xs={12} sm={8}>
// // // // // // // // //                     <Typography variant="h6">{item.name}</Typography>
// // // // // // // // //                     <Typography>₹{item.price}</Typography>

// // // // // // // // //                     <Box
// // // // // // // // //                       sx={{
// // // // // // // // //                         display: 'flex',
// // // // // // // // //                         alignItems: 'center',
// // // // // // // // //                         mt: 1,
// // // // // // // // //                       }}
// // // // // // // // //                     >
// // // // // // // // //                       <IconButton onClick={() => decreaseQty(item.id)}>
// // // // // // // // //                         <Remove />
// // // // // // // // //                       </IconButton>
// // // // // // // // //                       <Typography sx={{ mx: 1 }}>{item.quantity}</Typography>
// // // // // // // // //                       <IconButton onClick={() => addToCart(item)}>
// // // // // // // // //                         <Add />
// // // // // // // // //                       </IconButton>
// // // // // // // // //                     </Box>

// // // // // // // // //                     <Button
// // // // // // // // //                       color="error"
// // // // // // // // //                       startIcon={<Delete />}
// // // // // // // // //                       onClick={() => removeFromCart(item.id)}
// // // // // // // // //                       sx={{ mt: 1 }}
// // // // // // // // //                     >
// // // // // // // // //                       REMOVE
// // // // // // // // //                     </Button>
// // // // // // // // //                   </Grid>
// // // // // // // // //                 </Grid>
// // // // // // // // //               </CardContent>
// // // // // // // // //             </Card>
// // // // // // // // //           ))}
// // // // // // // // //         </Grid>

// // // // // // // // //         {/* Price Details */}
// // // // // // // // //         <Grid item xs={12} md={4}>
// // // // // // // // //           <Card sx={{ p: 2 }}>
// // // // // // // // //             <Typography variant="h6" gutterBottom>
// // // // // // // // //               PRICE DETAILS
// // // // // // // // //             </Typography>
// // // // // // // // //             <Box display="flex" justifyContent="space-between">
// // // // // // // // //               <Typography>Price ({cartItems.length} item)</Typography>
// // // // // // // // //               <Typography>₹{calculateTotal()}</Typography>
// // // // // // // // //             </Box>
// // // // // // // // //             <Box display="flex" justifyContent="space-between">
// // // // // // // // //               <Typography>Discount</Typography>
// // // // // // // // //               <Typography sx={{ color: 'green' }}>−₹0</Typography>
// // // // // // // // //             </Box>
// // // // // // // // //             <Box display="flex" justifyContent="space-between">
// // // // // // // // //               <Typography>Platform Fee</Typography>
// // // // // // // // //               <Typography>₹4</Typography>
// // // // // // // // //             </Box>
// // // // // // // // //             <Box display="flex" justifyContent="space-between" sx={{ mt: 1, fontWeight: 'bold' }}>
// // // // // // // // //               <Typography>Total Amount</Typography>
// // // // // // // // //               <Typography>₹{calculateTotal() + 4}</Typography>
// // // // // // // // //             </Box>
// // // // // // // // //             <Typography variant="caption" sx={{ color: 'green', mt: 1 }}>
// // // // // // // // //               You will save ₹0 on this order
// // // // // // // // //             </Typography>
// // // // // // // // //             <Button variant="contained" color="warning" fullWidth sx={{ mt: 2 }}>
// // // // // // // // //               PLACE ORDER
// // // // // // // // //             </Button>
// // // // // // // // //           </Card>
// // // // // // // // //         </Grid>
// // // // // // // // //       </Grid>
// // // // // // // // //     </Box>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default Cart;


// // // // // // // // // import React, { createContext, useContext, useState, useEffect } from 'react';
// // // // // // // // // import axios from 'axios';

// // // // // // // // // const CartContext = createContext();
// // // // // // // // // export const useCart = () => useContext(CartContext);

// // // // // // // // // const BASE_URL = "https://wsproducts.cloudjiffy.net/ecommercecustomer/cart/v1";

// // // // // // // // // export const CartProvider = ({ children }) => {
// // // // // // // // //   const [cartItems, setCartItems] = useState([]);
// // // // // // // // //   const customerId = localStorage.getItem("customerId"); // assume you store logged-in customerId

// // // // // // // // //   // Fetch cart items from backend
// // // // // // // // //   const fetchCart = async () => {
// // // // // // // // //     if (!customerId) return;
// // // // // // // // //     try {
// // // // // // // // //       const response = await axios.get(`${BASE_URL}/retriveCartElements/${customerId}`);
// // // // // // // // //       setCartItems(response.data || []);
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error fetching cart items:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // Add product to cart
// // // // // // // // //   const addToCart = async (product) => {
// // // // // // // // //     if (!customerId) return;
// // // // // // // // //     try {
// // // // // // // // //       const payload = {
// // // // // // // // //         customerId: parseInt(customerId),
// // // // // // // // //         productId: product.id,
// // // // // // // // //         quantity: 1
// // // // // // // // //       };
// // // // // // // // //       await axios.post(`${BASE_URL}/addCart`, payload, {
// // // // // // // // //         headers: { "Content-Type": "application/json" }
// // // // // // // // //       });
// // // // // // // // //       fetchCart(); // refresh cart after adding
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error adding to cart:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // Remove product from cart
// // // // // // // // //   const removeFromCart = async (cartId) => {
// // // // // // // // //     try {
// // // // // // // // //       await axios.delete(`${BASE_URL}/deleteCart/${cartId}`);
// // // // // // // // //       fetchCart(); // refresh cart after removing
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error removing from cart:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // Reload cart manually
// // // // // // // // //   const reloadCart = () => {
// // // // // // // // //     fetchCart();
// // // // // // // // //   };

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     fetchCart();
// // // // // // // // //   }, [customerId]);

// // // // // // // // //   return (
// // // // // // // // //     <CartContext.Provider value={{
// // // // // // // // //       cartItems,
// // // // // // // // //       addToCart,
// // // // // // // // //       removeFromCart,
// // // // // // // // //       reloadCart
// // // // // // // // //     }}>
// // // // // // // // //       {children}
// // // // // // // // //     </CartContext.Provider>
// // // // // // // // //   );
// // // // // // // // // };



// // // // // // import React, { useEffect } from "react";
// // // // // // import {
// // // // // //   Box,
// // // // // //   Grid,
// // // // // //   Card,
// // // // // //   CardContent,
// // // // // //   Typography,
// // // // // //   IconButton,
// // // // // //   Button,
// // // // // //   Divider,
// // // // // // } from "@mui/material";
// // // // // // import { Delete } from "@mui/icons-material";
// // // // // // import { useCart } from "./CartContext"; // 👈 adjust path if needed

// // // // // // const Cart = () => {
// // // // // //   const { cartItems, fetchCart, removeFromCart } = useCart();

// // // // // //   useEffect(() => {
// // // // // //     const customerId = localStorage.getItem("customerId");
// // // // // //     if (customerId) {
// // // // // //       fetchCart(customerId);
// // // // // //     }
// // // // // //   }, [fetchCart]);

// // // // // //   // calculate total
// // // // // //   const total = cartItems.reduce(
// // // // // //     (acc, item) => acc + (item.productCartDto?.sellingcost || 0),
// // // // // //     0
// // // // // //   );

// // // // // //   return (
// // // // // //     <Box sx={{ p: 3 }}>
// // // // // //       <Typography variant="h4" gutterBottom>
// // // // // //         🛒 My Cart
// // // // // //       </Typography>
// // // // // //       <Divider sx={{ mb: 2 }} />

// // // // // //       {cartItems.length === 0 ? (
// // // // // //         <Typography variant="h6" color="text.secondary">
// // // // // //           Your cart is empty.
// // // // // //         </Typography>
// // // // // //       ) : (
// // // // // //         <>
// // // // // //           <Grid container spacing={2}>
// // // // // //             {cartItems.map((item) => (
// // // // // //               <Grid item xs={12} key={item.cartId}>
// // // // // //                 <Card sx={{ display: "flex", alignItems: "center", p: 2 }}>
// // // // // //                   <img
// // // // // //                     src={item.productCartDto?.productPicPath || ""}
// // // // // //                     alt={item.productCartDto?.productName}
// // // // // //                     style={{
// // // // // //                       width: 100,
// // // // // //                       height: 100,
// // // // // //                       objectFit: "cover",
// // // // // //                       borderRadius: 8,
// // // // // //                       marginRight: 16,
// // // // // //                     }}
// // // // // //                   />
// // // // // //                   <CardContent sx={{ flex: 1 }}>
// // // // // //                     <Typography variant="h6">
// // // // // //                       {item.productCartDto?.productName}
// // // // // //                     </Typography>
// // // // // //                     <Typography variant="body2" color="text.secondary">
// // // // // //                       {item.productCartDto?.specification || ""}
// // // // // //                     </Typography>
// // // // // //                     <Typography variant="subtitle1" sx={{ mt: 1 }}>
// // // // // //                       ₹ {item.productCartDto?.sellingcost}
// // // // // //                     </Typography>
// // // // // //                   </CardContent>
// // // // // //                   <IconButton
// // // // // //                     color="error"
// // // // // //                     onClick={() => removeFromCart(item.cartId)}
// // // // // //                   >
// // // // // //                     <Delete />
// // // // // //                   </IconButton>
// // // // // //                 </Card>
// // // // // //               </Grid>
// // // // // //             ))}
// // // // // //           </Grid>

// // // // // //           <Box
// // // // // //             sx={{
// // // // // //               mt: 3,
// // // // // //               p: 2,
// // // // // //               border: "1px solid #ddd",
// // // // // //               borderRadius: 2,
// // // // // //               textAlign: "right",
// // // // // //             }}
// // // // // //           >
// // // // // //             <Typography variant="h6">Total: ₹ {total}</Typography>
// // // // // //             <Button variant="contained" color="primary" sx={{ mt: 1 }}>
// // // // // //               Proceed to Checkout
// // // // // //             </Button>
// // // // // //           </Box>
// // // // // //         </>
// // // // // //       )}
// // // // // //     </Box>
// // // // // //   );
// // // // // // };

// // // // // // export default Cart;

// // // // // // import React, { useEffect } from "react";
// // // // // // import {
// // // // // //   Box,
// // // // // //   Grid,
// // // // // //   Card,
// // // // // //   CardContent,
// // // // // //   Typography,
// // // // // //   IconButton,
// // // // // //   Button,
// // // // // //   Divider,
// // // // // // } from "@mui/material";
// // // // // // import { Delete } from "@mui/icons-material";
// // // // // // import { useCart } from "./CartContext"; // 👈 adjust path if needed

// // // // // // const Cart = () => {
// // // // // //   const { cartItems, fetchCart, removeFromCart } = useCart();

// // // // // //   useEffect(() => {
// // // // // //     const customerId = localStorage.getItem("customerId");
// // // // // //     if (customerId) {
// // // // // //       fetchCart(customerId);
// // // // // //     }
// // // // // //   }, [fetchCart]);

// // // // // //   // calculate totals
// // // // // //   const totalMrp = cartItems.reduce(
// // // // // //     (acc, item) => acc + (item.productCartDto?.productMrp || 0),
// // // // // //     0
// // // // // //   );
// // // // // //   const totalSelling = cartItems.reduce(
// // // // // //     (acc, item) => acc + (item.productCartDto?.sellingcost || 0),
// // // // // //     0
// // // // // //   );
// // // // // //   const discount = totalMrp - totalSelling;

// // // // // //   return (
// // // // // //     <Box sx={{ p: 3, backgroundColor: "#f1f3f6", minHeight: "100vh" }}>
// // // // // //       <Grid container spacing={2}>
// // // // // //         {/* LEFT SIDE - Cart Items */}
// // // // // //         <Grid item xs={12} md={8}>
// // // // // //           <Card sx={{ p: 2 }}>
// // // // // //             <Typography variant="h5" gutterBottom>
// // // // // //               My Cart ({cartItems.length})
// // // // // //             </Typography>
// // // // // //             <Divider sx={{ mb: 2 }} />

// // // // // //             {cartItems.length === 0 ? (
// // // // // //               <Typography variant="h6" color="text.secondary" sx={{ p: 2 }}>
// // // // // //                 Your cart is empty.
// // // // // //               </Typography>
// // // // // //             ) : (
// // // // // //               cartItems.map((item) => (
// // // // // //                 <Box
// // // // // //                   key={item.cartId}
// // // // // //                   sx={{
// // // // // //                     display: "flex",
// // // // // //                     alignItems: "center",
// // // // // //                     borderBottom: "1px solid #eee",
// // // // // //                     py: 2,
// // // // // //                   }}
// // // // // //                 >
// // // // // //                   {/* Product Image */}
// // // // // //                   <img
// // // // // //                     src={item.productCartDto?.productPicPath || ""}
// // // // // //                     alt={item.productCartDto?.productName}
// // // // // //                     style={{
// // // // // //                       width: 120,
// // // // // //                       height: 120,
// // // // // //                       objectFit: "contain",
// // // // // //                       marginRight: 16,
// // // // // //                     }}
// // // // // //                   />

// // // // // //                   {/* Product Details */}
// // // // // //                   <Box sx={{ flex: 1 }}>
// // // // // //                     <Typography variant="h6">
// // // // // //                       {item.productCartDto?.productName}
// // // // // //                     </Typography>
// // // // // //                     <Typography variant="body2" color="text.secondary">
// // // // // //                       {item.productCartDto?.specification || ""}
// // // // // //                     </Typography>

// // // // // //                     <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
// // // // // //                       <Typography
// // // // // //                         variant="subtitle1"
// // // // // //                         sx={{ fontWeight: 600, mr: 1 }}
// // // // // //                       >
// // // // // //                         ₹ {item.productCartDto?.sellingcost}
// // // // // //                       </Typography>
// // // // // //                       <Typography
// // // // // //                         variant="body2"
// // // // // //                         sx={{ textDecoration: "line-through", color: "gray" }}
// // // // // //                       >
// // // // // //                         ₹ {item.productCartDto?.productMrp}
// // // // // //                       </Typography>
// // // // // //                       {item.productCartDto?.discount > 0 && (
// // // // // //                         <Typography
// // // // // //                           variant="body2"
// // // // // //                           sx={{ color: "green", ml: 1 }}
// // // // // //                         >
// // // // // //                           {item.productCartDto.discount}% Off
// // // // // //                         </Typography>
// // // // // //                       )}
// // // // // //                     </Box>

// // // // // //                     {/* Quantity Controls (future expansion) */}
// // // // // //                     <Box sx={{ mt: 1 }}>
// // // // // //                       <Button size="small" variant="outlined">
// // // // // //                         -
// // // // // //                       </Button>
// // // // // //                       <Button size="small" sx={{ mx: 1 }}>
// // // // // //                         1
// // // // // //                       </Button>
// // // // // //                       <Button size="small" variant="outlined">
// // // // // //                         +
// // // // // //                       </Button>
// // // // // //                     </Box>
// // // // // //                   </Box>

// // // // // //                   {/* Delete Button */}
// // // // // //                   <IconButton
// // // // // //                     color="error"
// // // // // //                     onClick={() => removeFromCart(item.cartId)}
// // // // // //                   >
// // // // // //                     <Delete />
// // // // // //                   </IconButton>
// // // // // //                 </Box>
// // // // // //               ))
// // // // // //             )}

// // // // // //             {/* Place Order Button */}
// // // // // //             {cartItems.length > 0 && (
// // // // // //               <Box sx={{ textAlign: "right", mt: 2 }}>
// // // // // //                 <Button
// // // // // //                   variant="contained"
// // // // // //                   color="primary"
// // // // // //                   size="large"
// // // // // //                   sx={{ px: 5 }}
// // // // // //                 >
// // // // // //                   Place Order
// // // // // //                 </Button>
// // // // // //               </Box>
// // // // // //             )}
// // // // // //           </Card>
// // // // // //         </Grid>

// // // // // //         {/* RIGHT SIDE - Price Details */}
// // // // // //         <Grid item xs={12} md={4}>
// // // // // //           <Card sx={{ p: 2 }}>
// // // // // //             <Typography variant="h6" gutterBottom>
// // // // // //               PRICE DETAILS
// // // // // //             </Typography>
// // // // // //             <Divider sx={{ mb: 2 }} />

// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography>Price ({cartItems.length} items)</Typography>
// // // // // //               <Typography>₹ {totalMrp}</Typography>
// // // // // //             </Box>
// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography>Discount</Typography>
// // // // // //               <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// // // // // //             </Box>
// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography>Delivery Charges</Typography>
// // // // // //               <Typography sx={{ color: "green" }}>FREE</Typography>
// // // // // //             </Box>
// // // // // //             <Divider sx={{ my: 1 }} />
// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography variant="h6">Total Amount</Typography>
// // // // // //               <Typography variant="h6">₹ {totalSelling}</Typography>
// // // // // //             </Box>
// // // // // //             <Divider sx={{ my: 1 }} />
// // // // // //             <Typography sx={{ color: "green" }}>
// // // // // //               You will save ₹ {discount} on this order
// // // // // //             </Typography>
// // // // // //           </Card>
// // // // // //         </Grid>
// // // // // //       </Grid>
// // // // // //     </Box>
// // // // // //   );
// // // // // // };

// // // // // // export default Cart;
// // // // // // //working code
// // // // // // import React, { useEffect } from "react";
// // // // // // import {
// // // // // //   Box,
// // // // // //   Grid,
// // // // // //   Card,
// // // // // //   Typography,
// // // // // //   IconButton,
// // // // // //   Button,
// // // // // //   Divider,
// // // // // // } from "@mui/material";
// // // // // // import { Delete } from "@mui/icons-material";
// // // // // // import { useCart } from "./CartContext";

// // // // // // const Cart = () => {
// // // // // //   const { cartItems, fetchCart, removeFromCart } = useCart();

// // // // // //   useEffect(() => {
// // // // // //     const customerId = localStorage.getItem("customerId");
// // // // // //     if (customerId) {
// // // // // //       fetchCart(customerId);
// // // // // //     }
// // // // // //   }, [fetchCart]);

// // // // // //   // calculate totals
// // // // // //   const totalMrp = cartItems.reduce(
// // // // // //     (acc, item) => acc + (item.productDto?.productMrp || 0),
// // // // // //     0
// // // // // //   );
// // // // // //   const totalSelling = cartItems.reduce(
// // // // // //     (acc, item) => acc + (item.productDto?.sellingcost || 0),
// // // // // //     0
// // // // // //   );
// // // // // //   const discount = totalMrp - totalSelling;

// // // // // //   return (
// // // // // //     <Box sx={{ p: 3, backgroundColor: "#f1f3f6", minHeight: "100vh" }}>
// // // // // //       <Grid container spacing={2}>
// // // // // //         {/* LEFT SIDE - Cart Items */}
// // // // // //         <Grid item xs={12} md={8}>
// // // // // //           <Card sx={{ p: 2 }}>
// // // // // //             <Typography variant="h5" gutterBottom>
// // // // // //               My Cart ({cartItems.length})
// // // // // //             </Typography>
// // // // // //             <Divider sx={{ mb: 2 }} />

// // // // // //             {cartItems.length === 0 ? (
// // // // // //               <Typography variant="h6" color="text.secondary" sx={{ p: 2 }}>
// // // // // //                 Your cart is empty.
// // // // // //               </Typography>
// // // // // //             ) : (
// // // // // //               cartItems.map((item) => (
// // // // // //                 <Box
// // // // // //                   key={item.cartId}
// // // // // //                   sx={{
// // // // // //                     display: "flex",
// // // // // //                     alignItems: "center",
// // // // // //                     borderBottom: "1px solid #eee",
// // // // // //                     py: 2,
// // // // // //                   }}
// // // // // //                 >
// // // // // //                   {/* Product Image */}
// // // // // //                   <img
// // // // // //                     src={item.productDto?.productPicPath || ""}
// // // // // //                     alt={item.productDto?.productName}
// // // // // //                     style={{
// // // // // //                       width: 120,
// // // // // //                       height: 120,
// // // // // //                       objectFit: "contain",
// // // // // //                       marginRight: 16,
// // // // // //                     }}
// // // // // //                   />

// // // // // //                   {/* Product Details */}
// // // // // //                   <Box sx={{ flex: 1 }}>
// // // // // //                     <Typography variant="h6">
// // // // // //                       {item.productDto?.productName}
// // // // // //                     </Typography>
// // // // // //                     <Typography variant="body2" color="text.secondary">
// // // // // //                       {item.productDto?.specification || ""}
// // // // // //                     </Typography>

// // // // // //                     <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
// // // // // //                       <Typography
// // // // // //                         variant="subtitle1"
// // // // // //                         sx={{ fontWeight: 600, mr: 1 }}
// // // // // //                       >
// // // // // //                         ₹ {item.productDto?.sellingcost}
// // // // // //                       </Typography>
// // // // // //                       <Typography
// // // // // //                         variant="body2"
// // // // // //                         sx={{ textDecoration: "line-through", color: "gray" }}
// // // // // //                       >
// // // // // //                         ₹ {item.productDto?.productMrp}
// // // // // //                       </Typography>
// // // // // //                       {item.productDto?.discount > 0 && (
// // // // // //                         <Typography
// // // // // //                           variant="body2"
// // // // // //                           sx={{ color: "green", ml: 1 }}
// // // // // //                         >
// // // // // //                           {item.productDto.discount}% Off
// // // // // //                         </Typography>
// // // // // //                       )}
// // // // // //                     </Box>

// // // // // //                     {/* Quantity Controls (future expansion) */}
// // // // // //                     <Box sx={{ mt: 1 }}>
// // // // // //                       <Button size="small" variant="outlined">
// // // // // //                         -
// // // // // //                       </Button>
// // // // // //                       <Button size="small" sx={{ mx: 1 }}>
// // // // // //                         1
// // // // // //                       </Button>
// // // // // //                       <Button size="small" variant="outlined">
// // // // // //                         +
// // // // // //                       </Button>
// // // // // //                     </Box>
// // // // // //                   </Box>

// // // // // //                   {/* Delete Button */}
// // // // // //                   <IconButton
// // // // // //                     color="error"
// // // // // //                     onClick={() => removeFromCart(item.cartId)}
// // // // // //                   >
// // // // // //                     <Delete />
// // // // // //                   </IconButton>
// // // // // //                 </Box>
// // // // // //               ))
// // // // // //             )}

// // // // // //             {/* Place Order Button */}
// // // // // //             {cartItems.length > 0 && (
// // // // // //               <Box sx={{ textAlign: "right", mt: 2 }}>
// // // // // //                 <Button
// // // // // //                   variant="contained"
// // // // // //                   color="primary"
// // // // // //                   size="large"
// // // // // //                   sx={{ px: 5 }}
// // // // // //                 >
// // // // // //                   Place Order
// // // // // //                 </Button>
// // // // // //               </Box>
// // // // // //             )}
// // // // // //           </Card>
// // // // // //         </Grid>

// // // // // //         {/* RIGHT SIDE - Price Details */}
// // // // // //         <Grid item xs={12} md={4}>
// // // // // //           <Card sx={{ p: 2 }}>
// // // // // //             <Typography variant="h6" gutterBottom>
// // // // // //               PRICE DETAILS
// // // // // //             </Typography>
// // // // // //             <Divider sx={{ mb: 2 }} />

// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography>Price ({cartItems.length} items)</Typography>
// // // // // //               <Typography>₹ {totalMrp}</Typography>
// // // // // //             </Box>
// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography>Discount</Typography>
// // // // // //               <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// // // // // //             </Box>
// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography>Delivery Charges</Typography>
// // // // // //               <Typography sx={{ color: "green" }}>FREE</Typography>
// // // // // //             </Box>
// // // // // //             <Divider sx={{ my: 1 }} />
// // // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // // //               <Typography variant="h6">Total Amount</Typography>
// // // // // //               <Typography variant="h6">₹ {totalSelling}</Typography>
// // // // // //             </Box>
// // // // // //             <Divider sx={{ my: 1 }} />
// // // // // //             <Typography sx={{ color: "green" }}>
// // // // // //               You will save ₹ {discount} on this order
// // // // // //             </Typography>
// // // // // //           </Card>
// // // // // //         </Grid>
// // // // // //       </Grid>
// // // // // //     </Box>
// // // // // //   );
// // // // // // };

// // // // // // export default Cart;
// // // // // import React, { useEffect } from "react";
// // // // // import {
// // // // //   Box,
// // // // //   Grid,
// // // // //   Card,
// // // // //   Typography,
// // // // //   Button,
// // // // //   Divider,
// // // // // } from "@mui/material";
// // // // // import { Delete } from "@mui/icons-material";
// // // // // import { useCart } from "./CartContext";

// // // // // const Cart = () => {
// // // // //   const { cartItems, fetchCart, removeFromCart } = useCart();

// // // // //   useEffect(() => {
// // // // //     const customerId = localStorage.getItem("customerId");
// // // // //     if (customerId) {
// // // // //       fetchCart(customerId);
// // // // //     }
// // // // //   }, [fetchCart]);

// // // // //   // calculate totals
// // // // //   const totalMrp = cartItems.reduce(
// // // // //     (acc, item) => acc + (item.productDto?.productMrp || 0),
// // // // //     0
// // // // //   );
// // // // //   const totalSelling = cartItems.reduce(
// // // // //     (acc, item) => acc + (item.productDto?.sellingcost || 0),
// // // // //     0
// // // // //   );
// // // // //   const discount = totalMrp - totalSelling;

// // // // //   return (
// // // // //     <Box sx={{ p: { xs: 1, sm: 2, md: 4 }, backgroundColor: "#f1f3f6", minHeight: "100vh" }}>
// // // // //       <Grid container spacing={2} justifyContent="center">
// // // // //         {/* LEFT SIDE - Cart Items */}
// // // // //         <Grid item xs={12} md={4} mt={8}>
// // // // //           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
// // // // //             {cartItems.length === 0 ? (
// // // // //               <Typography
// // // // //                 variant="h6"
// // // // //                 color="text.secondary"
// // // // //                 sx={{ p: 4, textAlign: "center" }}
// // // // //               >
// // // // //                 Your cart is empty.
// // // // //               </Typography>
// // // // //             ) : (
// // // // //               <>
// // // // //                 {cartItems.map((item) => (
// // // // //                   <Box
// // // // //                     key={item.cartId}
// // // // //                     sx={{
// // // // //                       display: "flex",
// // // // //                       flexDirection: { xs: "column", sm: "row" },
// // // // //                       alignItems: { xs: "flex-start", sm: "center" },
// // // // //                       borderBottom: "1px solid #eee",
// // // // //                       p: 2,
// // // // //                     }}
// // // // //                   >
// // // // //                     {/* Product Image */}
// // // // //                     <Box sx={{ textAlign: "center", mr: { sm: 2 } }}>
// // // // //                       <img
// // // // //                         src={item.productDto?.productPicPath || ""}
// // // // //                         alt={item.productDto?.productName}
// // // // //                         style={{
// // // // //                           width: "100%",
// // // // //                           maxWidth: 120,
// // // // //                           height: "auto",
// // // // //                           objectFit: "contain",
// // // // //                         }}
// // // // //                       />
// // // // //                     </Box>

// // // // //                     {/* Product Details */}
// // // // //                     <Box sx={{ flex: 1 }}>
// // // // //                       <Typography variant="subtitle1" fontWeight={500}>
// // // // //                         {item.productDto?.productName}
// // // // //                       </Typography>
// // // // //                       <Typography
// // // // //                         variant="body2"
// // // // //                         color="text.secondary"
// // // // //                         sx={{ mb: 1 }}
// // // // //                       >
// // // // //                         {/* {item.productDto?.specification || ""} */}
// // // // //                       </Typography>

// // // // //                       <Box sx={{ display: "flex", alignItems: "center", mb: 1, flexWrap: "wrap" }}>
// // // // //                         <Typography variant="h6" sx={{ fontWeight: 600, mr: 1 }}>
// // // // //                           ₹ {item.productDto?.sellingcost}
// // // // //                         </Typography>
// // // // //                         <Typography
// // // // //                           variant="body2"
// // // // //                           sx={{ textDecoration: "line-through", color: "gray", mr: 1 }}
// // // // //                         >
// // // // //                           ₹ {item.productDto?.productMrp}
// // // // //                         </Typography>
// // // // //                         {item.productDto?.discount > 0 && (
// // // // //                           <Typography variant="body2" sx={{ color: "green" }}>
// // // // //                             {item.productDto.discount}% Off
// // // // //                           </Typography>
// // // // //                         )}
// // // // //                       </Box>

// // // // //                       {/* Save for later & Remove */}
// // // // //                       <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
// // // // //                         <Button size="small" sx={{ fontWeight: 600 }}>
// // // // //                           SAVE FOR LATER
// // // // //                         </Button>
// // // // //                         <Button
// // // // //                           size="small"
// // // // //                           sx={{ fontWeight: 600, color: "red" }}
// // // // //                           onClick={() => removeFromCart(item.cartId)}
// // // // //                           startIcon={<Delete />}
// // // // //                         >
// // // // //                           REMOVE
// // // // //                         </Button>
// // // // //                       </Box>
// // // // //                     </Box>
// // // // //                   </Box>
// // // // //                 ))}
// // // // //               </>
// // // // //             )}
// // // // //           </Card>
// // // // //         </Grid>

// // // // //         {/* RIGHT SIDE - Price Details */}
// // // // //         <Grid item xs={12} md={4}>
// // // // //           <Card sx={{ p: 2, borderRadius: 1, boxShadow: 1, position: "sticky", top: 80 }}>
// // // // //             <Typography variant="h6" gutterBottom>
// // // // //               PRICE DETAILS
// // // // //             </Typography>
// // // // //             <Divider sx={{ mb: 2 }} />

// // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // //               <Typography>Price ({cartItems.length} items)</Typography>
// // // // //               <Typography>₹ {totalMrp}</Typography>
// // // // //             </Box>
// // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // //               <Typography>Discount</Typography>
// // // // //               <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// // // // //             </Box>
// // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // //               <Typography>Delivery Charges</Typography>
// // // // //               <Typography sx={{ color: "green" }}>FREE</Typography>
// // // // //             </Box>
// // // // //             <Divider sx={{ my: 1 }} />

// // // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // // //               <Typography variant="h6">Total Amount</Typography>
// // // // //               <Typography variant="h6">₹ {totalSelling}</Typography>
// // // // //             </Box>
// // // // //             <Divider sx={{ my: 1 }} />
// // // // //             <Typography sx={{ color: "green", mb: 2 }}>
// // // // //               You will save ₹ {discount} on this order
// // // // //             </Typography>

// // // // //             {/* Place Order button (on right card bottom like Flipkart) */}
// // // // //             {cartItems.length > 0 && (
// // // // //               <Button
// // // // //                 fullWidth
// // // // //                 variant="contained"
// // // // //                 color="warning"
// // // // //                 size="large"
// // // // //                 sx={{
// // // // //                   fontWeight: "bold",
// // // // //                   borderRadius: 0,
// // // // //                 }}
// // // // //               >
// // // // //                 PLACE ORDER
// // // // //               </Button>
// // // // //             )}
// // // // //           </Card>
// // // // //         </Grid>
// // // // //       </Grid>
// // // // //     </Box>
// // // // //   );
// // // // // };

// // // // // export default Cart;
// // // // // import React, { useEffect } from "react";
// // // // // import {
// // // // //   Box,
// // // // //   Grid,
// // // // //   Card,
// // // // //   Typography,
// // // // //   Button,
// // // // //   Divider,
// // // // // } from "@mui/material";
// // // // // import { Delete } from "@mui/icons-material";
// // // // // import { useCart } from "./CartContext";
// // // // // import { BaseUrl } from "./Baseurl"; // ✅ import BaseUrl

// // // // // const Cart = () => {
// // // // //   const { cartItems, fetchCart, removeFromCart } = useCart();

// // // // //   useEffect(() => {
// // // // //     const customerId = localStorage.getItem("customerId");
// // // // //     if (customerId) {
// // // // //       fetchCart(customerId);
// // // // //     }
// // // // //   }, [fetchCart]);

// // // // //   // calculate totals
// // // // //   const totalMrp = cartItems.reduce(
// // // // //     (acc, item) => acc + (item.productDto?.productMrp || 0),
// // // // //     0
// // // // //   );
// // // // //   const totalSelling = cartItems.reduce(
// // // // //     (acc, item) => acc + (item.productDto?.sellingcost || 0),
// // // // //     0
// // // // //   );
// // // // //   const discount = totalMrp - totalSelling;

// // // // //   return (
// // // // //     <Box
// // // // //       sx={{
// // // // //         p: { xs: 1, sm: 2, md: 4},
// // // // //         backgroundColor: "#f1f3f6",
// // // // //         minHeight: "100vh",
// // // // //       }}
// // // // //     >
// // // // //       <Grid container spacing={2} justifyContent="center">
// // // // //         {/* LEFT SIDE - Cart Items */}
// // // // //         <Grid item xs={12} md={4} mt={10}>
// // // // //           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
// // // // //             {cartItems.length === 0 ? (
// // // // //               <Typography
// // // // //                 variant="h6"
// // // // //                 color="text.secondary"
// // // // //                 sx={{ p: 4, textAlign: "center" }}
                
// // // // //               >
// // // // //                 Your cart is empty.
// // // // //               </Typography>
// // // // //             ) : (
// // // // //               <>
// // // // //                 {cartItems.map((item) => {
// // // // //                   const imageUrl = item.productDto?.productPicPath
// // // // //                     ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
// // // // //                         item.productDto.productPicPath
// // // // //                       )}`
// // // // //                     : "/placeholder.png"; // ✅ fallback image

// // // // //                   return (
// // // // //                     <Box
// // // // //                       key={item.cartId}
// // // // //                       sx={{
// // // // //                         display: "flex",
// // // // //                         flexDirection: { xs: "column", sm: "row" },
// // // // //                         alignItems: { xs: "flex-start", sm: "center" },
// // // // //                         borderBottom: "1px solid #eee",
// // // // //                         p: 2,
                        
// // // // //                       }}
// // // // //                     >
// // // // //                       {/* Product Image */}
// // // // //                       <Box sx={{ textAlign: "center", mr: { sm: 2 } }}>
// // // // //                         <img
// // // // //                           src={imageUrl}
// // // // //                           alt={item.productDto?.productName}
// // // // //                           style={{
// // // // //                             width: "100%",
// // // // //                             maxWidth: 120,
// // // // //                             height: "auto",
// // // // //                             objectFit: "contain",
// // // // //                           }}
// // // // //                         />
// // // // //                       </Box>

// // // // //                       {/* Product Details */}
// // // // //                       <Box sx={{ flex: 1 }}>
// // // // //                         <Typography variant="subtitle1" fontWeight={500}>
// // // // //                           {item.productDto?.productName}
// // // // //                         </Typography>
// // // // //                         <Typography
// // // // //                           variant="body2"
// // // // //                           color="text.secondary"
// // // // //                           sx={{ mb: 1 }}
// // // // //                         >
// // // // //                           {/* {item.productDto?.specification || ""} */}
// // // // //                         </Typography>

// // // // //                         <Box
// // // // //                           sx={{
// // // // //                             display: "flex",
// // // // //                             alignItems: "center",
// // // // //                             mb: 1,
// // // // //                             flexWrap: "wrap",
// // // // //                           }}
// // // // //                         >
// // // // //                           <Typography
// // // // //                             variant="h6"
// // // // //                             sx={{ fontWeight: 600, mr: 1 }}
// // // // //                           >
// // // // //                             ₹ {item.productDto?.sellingcost}
// // // // //                           </Typography>
// // // // //                           <Typography
// // // // //                             variant="body2"
// // // // //                             sx={{
// // // // //                               textDecoration: "line-through",
// // // // //                               color: "gray",
// // // // //                               mr: 1,
// // // // //                             }}
// // // // //                           >
// // // // //                             ₹ {item.productDto?.productMrp}
// // // // //                           </Typography>
// // // // //                           {item.productDto?.discount > 0 && (
// // // // //                             <Typography variant="body2" sx={{ color: "green" }}>
// // // // //                               {item.productDto.discount}% Off
// // // // //                             </Typography>
// // // // //                           )}
// // // // //                         </Box>

// // // // //                         {/* Save for later & Remove */}
// // // // //                         <Box
// // // // //                           sx={{
// // // // //                             display: "flex",
// // // // //                             flexWrap: "wrap",
// // // // //                             gap: 2,
// // // // //                           }}
// // // // //                         >
// // // // //                           <Button size="small" sx={{ fontWeight: 600 }}>
// // // // //                             SAVE FOR LATER
// // // // //                           </Button>
// // // // //                           <Button
// // // // //                             size="small"
// // // // //                             sx={{ fontWeight: 600, color: "red" }}
// // // // //                             onClick={() => removeFromCart(item.cartId)}
// // // // //                             startIcon={<Delete />}
// // // // //                           >
// // // // //                             REMOVE
// // // // //                           </Button>
// // // // //                         </Box>
// // // // //                       </Box>
// // // // //                     </Box>
// // // // //                   );
// // // // //                 })}
// // // // //               </>
// // // // //             )}
// // // // //           </Card>
// // // // //         </Grid>

// // // // //         {/* RIGHT SIDE - Price Details */}
// // // // //         <Grid item xs={12} md={4} mt={6}>
// // // // //           <Card
// // // // //             sx={{
// // // // //               p: 2,
// // // // //               borderRadius: 1,
// // // // //               boxShadow: 1,
// // // // //               position: "sticky",
// // // // //               top: 80,
// // // // //                zIndex: 1,
               
// // // // //             }}
// // // // //           >
// // // // //             <Typography variant="h6" gutterBottom>
// // // // //               PRICE DETAILS
// // // // //             </Typography>
// // // // //             <Divider sx={{ mb: 2 }} />

// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography>Price ({cartItems.length} items)</Typography>
// // // // //               <Typography>₹ {totalMrp}</Typography>
// // // // //             </Box>
// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography>Discount</Typography>
// // // // //               <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// // // // //             </Box>
// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography>Delivery Charges</Typography>
// // // // //               <Typography sx={{ color: "green" }}>FREE</Typography>
// // // // //             </Box>
// // // // //             <Divider sx={{ my: 1 }} />

// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography variant="h6">Total Amount</Typography>
// // // // //               <Typography variant="h6">₹ {totalSelling}</Typography>
// // // // //             </Box>
// // // // //             <Divider sx={{ my: 1 }} />
// // // // //             <Typography sx={{ color: "green", mb: 2 }}>
// // // // //               You will save ₹ {discount} on this order
// // // // //             </Typography>

// // // // //             {/* Place Order button (on right card bottom like Flipkart) */}
// // // // //             {cartItems.length > 0 && (
// // // // //               <Button
// // // // //                 fullWidth
// // // // //                 variant="contained"
// // // // //                 color="warning"
// // // // //                 size="large"
// // // // //                 sx={{
// // // // //                   fontWeight: "bold",
// // // // //                   borderRadius: 0,
// // // // //                 }}
// // // // //               >
// // // // //                 PLACE ORDER
// // // // //               </Button>
// // // // //             )}
// // // // //           </Card>
// // // // //         </Grid>
// // // // //       </Grid>
// // // // //     </Box>
// // // // //   );
// // // // // };

// // // // // export default Cart;

// // // // // import React, { useEffect } from "react";
// // // // // import {
// // // // //   Box,
// // // // //   Grid,
// // // // //   Card,
// // // // //   Typography,
// // // // //   Button,
// // // // //   Divider,
// // // // // } from "@mui/material";
// // // // // import { Delete } from "@mui/icons-material";
// // // // // import { useCart } from "./CartContext";
// // // // // import { BaseUrl } from "./Baseurl"; // ✅ import BaseUrl

// // // // // const Cart = () => {
// // // // //   const { cartItems, fetchCart, removeFromCart } = useCart();

// // // // //   useEffect(() => {
// // // // //     const customerId = localStorage.getItem("customerId");
// // // // //     if (customerId) {
// // // // //       fetchCart(customerId);
// // // // //     }
// // // // //   }, [fetchCart]);

// // // // //   // calculate totals
// // // // //   const totalMrp = cartItems.reduce(
// // // // //     (acc, item) => acc + (item.productDto?.productMrp || 0),
// // // // //     0
// // // // //   );
// // // // //   const totalSelling = cartItems.reduce(
// // // // //     (acc, item) => acc + (item.productDto?.sellingcost || 0),
// // // // //     0
// // // // //   );
// // // // //   const discount = totalMrp - totalSelling;

// // // // //   return (
// // // // //     <Box
// // // // //       sx={{
// // // // //         p: { xs: 1, sm: 2, md: 4 },
// // // // //         backgroundColor: "#f1f3f6",
// // // // //         minHeight: "100vh",
// // // // //       }}
// // // // //     >
// // // // //       <Grid container spacing={2} justifyContent="center">
// // // // //         {/* LEFT SIDE - Cart Items */}
// // // // //         <Grid item xs={12} md={4} mt={10}>
// // // // //           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
// // // // //             {cartItems.length === 0 ? (
// // // // //               <Typography
// // // // //                 variant="h6"
// // // // //                 color="text.secondary"
// // // // //                 sx={{ p: 4, textAlign: "center" }}
// // // // //               >
// // // // //                 Your cart is empty.
// // // // //               </Typography>
// // // // //             ) : (
// // // // //               <>
// // // // //                 {cartItems.map((item) => {
// // // // //                   const imageUrl = item.productDto?.productPicPath
// // // // //                     ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
// // // // //                         item.productDto.productPicPath
// // // // //                       )}`
// // // // //                     : "/placeholder.png"; // ✅ fallback image

// // // // //                   return (
// // // // //                     <Box
// // // // //                       key={item.cartId}
// // // // //                       sx={{
// // // // //                         display: "flex",
// // // // //                         flexDirection: { xs: "column", sm: "row" },
// // // // //                         alignItems: { xs: "center", sm: "center" }, // ✅ center image on mobile
// // // // //                         borderBottom: "1px solid #eee",
// // // // //                         p: 2,
// // // // //                       }}
// // // // //                     >
// // // // //                       {/* Product Image */}
// // // // //                       <Box
// // // // //                         sx={{
// // // // //                           textAlign: "center",
// // // // //                           mr: { sm: 2 },
// // // // //                           mb: { xs: 2, sm: 0 }, // ✅ add spacing below image on mobile
// // // // //                         }}
// // // // //                       >
// // // // //                         <img
// // // // //                           src={imageUrl}
// // // // //                           alt={item.productDto?.productName}
// // // // //                           style={{
// // // // //                             width: "100%",
// // // // //                             maxWidth: 120,
// // // // //                             height: "auto",
// // // // //                             objectFit: "contain",
// // // // //                           }}
// // // // //                         />
// // // // //                       </Box>

// // // // //                       {/* Product Details */}
// // // // //                       <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
// // // // //                         <Typography variant="subtitle1" fontWeight={500}>
// // // // //                           {item.productDto?.productName}
// // // // //                         </Typography>
// // // // //                         <Typography
// // // // //                           variant="body2"
// // // // //                           color="text.secondary"
// // // // //                           sx={{ mb: 1 }}
// // // // //                         >
// // // // //                           {/* {item.productDto?.specification || ""} */}
// // // // //                         </Typography>

// // // // //                         <Box
// // // // //                           sx={{
// // // // //                             display: "flex",
// // // // //                             alignItems: "center",
// // // // //                             mb: 1,
// // // // //                             flexWrap: "wrap",
// // // // //                             justifyContent: { xs: "center", sm: "flex-start" }, // ✅ center price info on mobile
// // // // //                           }}
// // // // //                         >
// // // // //                           <Typography
// // // // //                             variant="h6"
// // // // //                             sx={{ fontWeight: 600, mr: 1 }}
// // // // //                           >
// // // // //                             ₹ {item.productDto?.sellingcost}
// // // // //                           </Typography>
// // // // //                           <Typography
// // // // //                             variant="body2"
// // // // //                             sx={{
// // // // //                               textDecoration: "line-through",
// // // // //                               color: "gray",
// // // // //                               mr: 1,
// // // // //                             }}
// // // // //                           >
// // // // //                             ₹ {item.productDto?.productMrp}
// // // // //                           </Typography>
// // // // //                           {item.productDto?.discount > 0 && (
// // // // //                             <Typography variant="body2" sx={{ color: "green" }}>
// // // // //                               {item.productDto.discount}% Off
// // // // //                             </Typography>
// // // // //                           )}
// // // // //                         </Box>

// // // // //                         {/* Save for later & Remove */}
// // // // //                         <Box
// // // // //                           sx={{
// // // // //                             display: "flex",
// // // // //                             flexWrap: "wrap",
// // // // //                             gap: 2,
// // // // //                             justifyContent: { xs: "center", sm: "flex-start" }, // ✅ center buttons on mobile
// // // // //                           }}
// // // // //                         >
// // // // //                           <Button size="small" sx={{ fontWeight: 600 }}>
// // // // //                             SAVE FOR LATER
// // // // //                           </Button>
// // // // //                           <Button
// // // // //                             size="small"
// // // // //                             sx={{ fontWeight: 600, color: "red" }}
// // // // //                             onClick={() => removeFromCart(item.cartId)}
// // // // //                             startIcon={<Delete />}
// // // // //                           >
// // // // //                             REMOVE
// // // // //                           </Button>
// // // // //                         </Box>
// // // // //                       </Box>
// // // // //                     </Box>
// // // // //                   );
// // // // //                 })}
// // // // //               </>
// // // // //             )}
// // // // //           </Card>
// // // // //         </Grid>

// // // // //         {/* RIGHT SIDE - Price Details */}
// // // // //         <Grid item xs={12} md={4} mt={6}>
// // // // //           <Card
// // // // //             sx={{
// // // // //               p: 2,
// // // // //               borderRadius: 1,
// // // // //               boxShadow: 1,
// // // // //               position: "sticky",
// // // // //               top: 80,
// // // // //               zIndex: 1,
// // // // //             }}
// // // // //           >
// // // // //             <Typography variant="h6" gutterBottom>
// // // // //               PRICE DETAILS
// // // // //             </Typography>
// // // // //             <Divider sx={{ mb: 2 }} />

// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography>Price ({cartItems.length} items)</Typography>
// // // // //               <Typography>₹ {totalMrp}</Typography>
// // // // //             </Box>
// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography>Discount</Typography>
// // // // //               <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// // // // //             </Box>
// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography>Delivery Charges</Typography>
// // // // //               <Typography sx={{ color: "green" }}>FREE</Typography>
// // // // //             </Box>
// // // // //             <Divider sx={{ my: 1 }} />

// // // // //             <Box
// // // // //               sx={{
// // // // //                 display: "flex",
// // // // //                 justifyContent: "space-between",
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             >
// // // // //               <Typography variant="h6">Total Amount</Typography>
// // // // //               <Typography variant="h6">₹ {totalSelling}</Typography>
// // // // //             </Box>
// // // // //             <Divider sx={{ my: 1 }} />
// // // // //             <Typography sx={{ color: "green", mb: 2 }}>
// // // // //               You will save ₹ {discount} on this order
// // // // //             </Typography>

// // // // //             {/* Place Order button */}
// // // // //             {cartItems.length > 0 && (
// // // // //               <Button
// // // // //                 fullWidth
// // // // //                 variant="contained"
// // // // //                 color="warning"
// // // // //                 size="large"
// // // // //                 sx={{
// // // // //                   fontWeight: "bold",
// // // // //                   borderRadius: 0,
// // // // //                 }}
// // // // //               >
// // // // //                 PLACE ORDER
// // // // //               </Button>
// // // // //             )}
// // // // //           </Card>
// // // // //         </Grid>
// // // // //       </Grid>
// // // // //     </Box>
// // // // //   );
// // // // // };

// // // // // export default Cart;
// // // // import React, { useEffect } from "react";
// // // // import {
// // // //   Box,
// // // //   Grid,
// // // //   Card,
// // // //   Typography,
// // // //   Button,
// // // //   Divider,
// // // // } from "@mui/material";
// // // // import { Delete } from "@mui/icons-material";
// // // // import { useCart } from "./CartContext";
// // // // import { BaseUrl } from "./Baseurl"; // ✅ import BaseUrl

// // // // const Cart = () => {
// // // //   const { cartItems, fetchCart, removeFromCart } = useCart();

// // // //   useEffect(() => {
// // // //     const customerId = localStorage.getItem("customerId");
// // // //     if (customerId) {
// // // //       fetchCart(customerId);
// // // //     }
// // // //   }, [fetchCart]);

// // // //   // calculate totals
// // // //   const totalMrp = cartItems.reduce(
// // // //     (acc, item) => acc + (item.productDto?.productMrp || 0),
// // // //     0
// // // //   );
// // // //   const totalSelling = cartItems.reduce(
// // // //     (acc, item) => acc + (item.productDto?.sellingcost || 0),
// // // //     0
// // // //   );
// // // //   const discount = totalMrp - totalSelling;

// // // //   return (
// // // //     <Box
// // // //       sx={{
// // // //         p: { xs: 1, sm: 2, md: 4},
// // // //         backgroundColor: "#f1f3f6",
// // // //         minHeight: "100vh",
// // // //          mt: { xs: 8, md: 10 },
// // // //       }}
// // // //     >
// // // //       <Grid
// // // //         container
// // // //         spacing={2}
// // // //         justifyContent="center"
// // // //         alignItems="flex-start" // ✅ align top
// // // //       >
// // // //         {/* LEFT SIDE - Cart Items */}
// // // //         <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
// // // //           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
// // // //             {cartItems.length === 0 ? (
// // // //               <Typography
// // // //                 variant="h6"
// // // //                 color="text.secondary"
// // // //                 sx={{ p: 4, textAlign: "center" }}
// // // //               >
// // // //                 Your cart is empty.
// // // //               </Typography>
// // // //             ) : (
// // // //               <>
// // // //                 {cartItems.map((item) => {
// // // //                   const imageUrl = item.productDto?.productPicPath
// // // //                     ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
// // // //                         item.productDto.productPicPath
// // // //                       )}`
// // // //                     : "/placeholder.png"; // ✅ fallback image

// // // //                   return (
// // // //                     <Box
// // // //                       key={item.cartId}
// // // //                       sx={{
// // // //                         display: "flex",
// // // //                         flexDirection: { xs: "column", sm: "row" },
// // // //                         alignItems: { xs: "center", sm: "center" },
// // // //                         borderBottom: "1px solid #eee",
// // // //                         p: 2,
// // // //                       }}
// // // //                     >
// // // //                       {/* Product Image */}
// // // //                       <Box
// // // //                         sx={{
// // // //                           textAlign: "center",
// // // //                           mr: { sm: 2 },
// // // //                           mb: { xs: 2, sm: 0 },
// // // //                         }}
// // // //                       >
// // // //                         <img
// // // //                           src={imageUrl}
// // // //                           alt={item.productDto?.productName}
// // // //                           style={{
// // // //                             width: "100%",
// // // //                             maxWidth: 120,
// // // //                             height: "auto",
// // // //                             objectFit: "contain",
// // // //                           }}
// // // //                         />
// // // //                       </Box>

// // // //                       {/* Product Details */}
// // // //                       <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
// // // //                         <Typography variant="subtitle1" fontWeight={500}>
// // // //                           {item.productDto?.productName}
// // // //                         </Typography>

// // // //                         <Box
// // // //                           sx={{
// // // //                             display: "flex",
// // // //                             alignItems: "center",
// // // //                             mb: 1,
// // // //                             flexWrap: "wrap",
// // // //                             justifyContent: { xs: "center", sm: "flex-start" },
// // // //                           }}
// // // //                         >
// // // //                           <Typography variant="h6" sx={{ fontWeight: 600, mr: 1 }}>
// // // //                             ₹ {item.productDto?.sellingcost}
// // // //                           </Typography>
// // // //                           <Typography
// // // //                             variant="body2"
// // // //                             sx={{
// // // //                               textDecoration: "line-through",
// // // //                               color: "gray",
// // // //                               mr: 1,
// // // //                             }}
// // // //                           >
// // // //                             ₹ {item.productDto?.productMrp}
// // // //                           </Typography>
// // // //                           {item.productDto?.discount > 0 && (
// // // //                             <Typography variant="body2" sx={{ color: "green" }}>
// // // //                               {item.productDto.discount}% Off
// // // //                             </Typography>
// // // //                           )}
// // // //                         </Box>

// // // //                         {/* Save for later & Remove */}
// // // //                         <Box
// // // //                           sx={{
// // // //                             display: "flex",
// // // //                             flexWrap: "wrap",
// // // //                             gap: 2,
// // // //                             justifyContent: { xs: "center", sm: "flex-start" },
// // // //                           }}
// // // //                         >
// // // //                           <Button size="small" sx={{ fontWeight: 600 }}>
// // // //                             SAVE FOR LATER
// // // //                           </Button>
// // // //                           <Button
// // // //                             size="small"
// // // //                             sx={{ fontWeight: 600, color: "red" }}
// // // //                             onClick={() => removeFromCart(item.cartId)}
// // // //                             startIcon={<Delete />}
// // // //                           >
// // // //                             REMOVE
// // // //                           </Button>
// // // //                         </Box>
// // // //                       </Box>
// // // //                     </Box>
// // // //                   );
// // // //                 })}
// // // //               </>
// // // //             )}
// // // //           </Card>
// // // //         </Grid>

// // // //         {/* RIGHT SIDE - Price Details */}
// // // //         <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
// // // //           <Card
// // // //             sx={{
// // // //               p: 2,
// // // //               borderRadius: 1,
// // // //               boxShadow: 1,
// // // //               position: { xs: "static", md: "sticky" }, // ✅ only sticky on desktop
// // // //               top: 80,
// // // //               zIndex: 1,
// // // //             }}
// // // //           >
// // // //             <Typography variant="h6" gutterBottom>
// // // //               PRICE DETAILS
// // // //             </Typography>
// // // //             <Divider sx={{ mb: 2 }} />

// // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // //               <Typography>Price ({cartItems.length} items)</Typography>
// // // //               <Typography>₹ {totalMrp}</Typography>
// // // //             </Box>
// // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // //               <Typography>Discount</Typography>
// // // //               <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// // // //             </Box>
// // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // //               <Typography>Delivery Charges</Typography>
// // // //               <Typography sx={{ color: "green" }}>FREE</Typography>
// // // //             </Box>
// // // //             <Divider sx={{ my: 1 }} />

// // // //             <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // // //               <Typography variant="h6">Total Amount</Typography>
// // // //               <Typography variant="h6">₹ {totalSelling}</Typography>
// // // //             </Box>
// // // //             <Divider sx={{ my: 1 }} />
// // // //             <Typography sx={{ color: "green", mb: 2 }}>
// // // //               You will save ₹ {discount} on this order
// // // //             </Typography>

// // // //             {/* Place Order button */}
// // // //             {cartItems.length > 0 && (
// // // //               <Button
// // // //                 fullWidth
// // // //                 variant="contained"
// // // //                 color="warning"
// // // //                 size="large"
// // // //                 sx={{ fontWeight: "bold", borderRadius: 0 }}
// // // //               >
// // // //                 PLACE ORDER
// // // //               </Button>
// // // //             )}
// // // //           </Card>
// // // //         </Grid>
// // // //       </Grid>
// // // //     </Box>
// // // //   );
// // // // };

// // // // export default Cart;

// // // import React, { useEffect } from "react";
// // // import {
// // //   Box,
// // //   Grid,
// // //   Card,
// // //   Typography,
// // //   Button,
// // //   Divider,
// // // } from "@mui/material";
// // // import { Delete } from "@mui/icons-material";
// // // import { useCart } from "./CartContext";
// // // import { useUser } from "./UserContext";
// // // import { BaseUrl } from "./Baseurl";

// // // const Cart = () => {
// // //   const { cartItems, fetchCart, removeFromCart } = useCart();
// // //   const { user } = useUser();

// // //   useEffect(() => {
// // //     if (user?.customerId) {
// // //       fetchCart(user.customerId);
// // //     }
// // //   }, [user, fetchCart]);

// // //   // calculate totals
// // //   const totalMrp = cartItems.reduce(
// // //     (acc, item) => acc + (item.productDto?.productMrp || 0),
// // //     0
// // //   );
// // //   const totalSelling = cartItems.reduce(
// // //     (acc, item) => acc + (item.productDto?.sellingcost || 0),
// // //     0
// // //   );
// // //   const discount = totalMrp - totalSelling;

// // //   return (
// // //     <Box
// // //       sx={{
// // //         p: { xs: 1, sm: 2, md: 4 },
// // //         backgroundColor: "#f1f3f6",
// // //         minHeight: "100vh",
// // //         mt: { xs: 8, md: 10 },
// // //       }}
// // //     >
// // //       <Grid container spacing={2} justifyContent="center" alignItems="flex-start">
// // //         {/* LEFT SIDE - Cart Items */}
// // //         <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
// // //           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
// // //             {!user ? (
// // //               <Typography
// // //                 variant="h6"
// // //                 color="text.secondary"
// // //                 sx={{ p: 4, textAlign: "center" }}
// // //               >
// // //                 Please login to view your cart.
// // //               </Typography>
// // //             ) : cartItems.length === 0 ? (
// // //               <Typography
// // //                 variant="h6"
// // //                 color="text.secondary"
// // //                 sx={{ p: 4, textAlign: "center" }}
// // //               >
// // //                 Your cart is empty.
// // //               </Typography>
// // //             ) : (
// // //               <>
// // //                 {cartItems.map((item) => {
// // //                   const imageUrl = item.productDto?.productPicPath
// // //                     ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
// // //                         item.productDto.productPicPath
// // //                       )}`
// // //                     : "/placeholder.png";

// // //                   return (
// // //                     <Box
// // //                       key={item.cartId}
// // //                       sx={{
// // //                         display: "flex",
// // //                         flexDirection: { xs: "column", sm: "row" },
// // //                         alignItems: { xs: "center", sm: "center" },
// // //                         borderBottom: "1px solid #eee",
// // //                         p: 2,
// // //                       }}
// // //                     >
// // //                       {/* Product Image */}
// // //                       <Box
// // //                         sx={{
// // //                           textAlign: "center",
// // //                           mr: { sm: 2 },
// // //                           mb: { xs: 2, sm: 0 },
// // //                         }}
// // //                       >
// // //                         <img
// // //                           src={imageUrl}
// // //                           alt={item.productDto?.productName}
// // //                           style={{
// // //                             width: "100%",
// // //                             maxWidth: 120,
// // //                             height: "auto",
// // //                             objectFit: "contain",
// // //                           }}
// // //                         />
// // //                       </Box>

// // //                       {/* Product Details */}
// // //                       <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
// // //                         <Typography variant="subtitle1" fontWeight={500}>
// // //                           {item.productDto?.productName}
// // //                         </Typography>

// // //                         <Box
// // //                           sx={{
// // //                             display: "flex",
// // //                             alignItems: "center",
// // //                             mb: 1,
// // //                             flexWrap: "wrap",
// // //                             justifyContent: { xs: "center", sm: "flex-start" },
// // //                           }}
// // //                         >
// // //                           <Typography variant="h6" sx={{ fontWeight: 600, mr: 1 }}>
// // //                             ₹ {item.productDto?.sellingcost}
// // //                           </Typography>
// // //                           <Typography
// // //                             variant="body2"
// // //                             sx={{
// // //                               textDecoration: "line-through",
// // //                               color: "gray",
// // //                               mr: 1,
// // //                             }}
// // //                           >
// // //                             ₹ {item.productDto?.productMrp}
// // //                           </Typography>
// // //                           {item.productDto?.discount > 0 && (
// // //                             <Typography variant="body2" sx={{ color: "green" }}>
// // //                               {item.productDto.discount}% Off
// // //                             </Typography>
// // //                           )}
// // //                         </Box>

// // //                         {/* Save for later & Remove */}
// // //                         <Box
// // //                           sx={{
// // //                             display: "flex",
// // //                             flexWrap: "wrap",
// // //                             gap: 2,
// // //                             justifyContent: { xs: "center", sm: "flex-start" },
// // //                           }}
// // //                         >
// // //                           <Button size="small" sx={{ fontWeight: 600 }}>
// // //                             SAVE FOR LATER
// // //                           </Button>
// // //                           <Button
// // //                             size="small"
// // //                             sx={{ fontWeight: 600, color: "red" }}
// // //                             onClick={() => removeFromCart(item.cartId)}
// // //                             startIcon={<Delete />}
// // //                           >
// // //                             REMOVE
// // //                           </Button>
// // //                         </Box>
// // //                       </Box>
// // //                     </Box>
// // //                   );
// // //                 })}
// // //               </>
// // //             )}
// // //           </Card>
// // //         </Grid>

// // //         {/* RIGHT SIDE - Price Details */}
// // //         {user && cartItems.length > 0 && (
// // //           <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
// // //             <Card
// // //               sx={{
// // //                 p: 2,
// // //                 borderRadius: 1,
// // //                 boxShadow: 1,
// // //                 position: { xs: "static", md: "sticky" },
// // //                 top: 80,
// // //                 zIndex: 1,
// // //               }}
// // //             >
// // //               <Typography variant="h6" gutterBottom>
// // //                 PRICE DETAILS
// // //               </Typography>
// // //               <Divider sx={{ mb: 2 }} />

// // //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // //                 <Typography>Price ({cartItems.length} items)</Typography>
// // //                 <Typography>₹ {totalMrp}</Typography>
// // //               </Box>
// // //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // //                 <Typography>Discount</Typography>
// // //                 <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// // //               </Box>
// // //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // //                 <Typography>Delivery Charges</Typography>
// // //                 <Typography sx={{ color: "green" }}>FREE</Typography>
// // //               </Box>
// // //               <Divider sx={{ my: 1 }} />

// // //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// // //                 <Typography variant="h6">Total Amount</Typography>
// // //                 <Typography variant="h6">₹ {totalSelling}</Typography>
// // //               </Box>
// // //               <Divider sx={{ my: 1 }} />
// // //               <Typography sx={{ color: "green", mb: 2 }}>
// // //                 You will save ₹ {discount} on this order
// // //               </Typography>

// // //               <Button
// // //                 fullWidth
// // //                 variant="contained"
// // //                 color="warning"
// // //                 size="large"
// // //                 sx={{ fontWeight: "bold", borderRadius: 0 }}
// // //               >
// // //                 PLACE ORDER
// // //               </Button>
// // //             </Card>
// // //           </Grid>
// // //         )}
// // //       </Grid>
// // //     </Box>
// // //   );
// // // };
// // // export default Cart;
// // import React, { useEffect } from "react";
// // import {
// //   Box,
// //   Grid,
// //   Card,
// //   Typography,
// //   Button,
// //   Divider,
// // } from "@mui/material";
// // import { Delete } from "@mui/icons-material";
// // import { useCart } from "./CartContext";
// // import { useUser } from "./UserContext";
// // import { BaseUrl } from "./Baseurl";
// // import { useNavigate } from "react-router-dom";

// // const Cart = () => {
// //   const { cartItems, fetchCart, removeFromCart } = useCart();
// //   const { user } = useUser();
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     if (user?.customerId) {
// //       fetchCart(user.customerId);
// //     }
// //   }, [user, fetchCart]);

// //   // calculate totals
// //   const totalMrp = cartItems.reduce(
// //     (acc, item) => acc + (item.productDto?.productMrp || 0),
// //     0
// //   );
// //   const totalSelling = cartItems.reduce(
// //     (acc, item) => acc + (item.productDto?.sellingcost || 0),
// //     0
// //   );
// //   const discount = totalMrp - totalSelling;

// //   return (
// //     <Box
// //       sx={{
// //         p: { xs: 1, sm: 2, md: 4 },
// //         backgroundColor: "#f1f3f6",
// //         minHeight: "100vh",
// //         mt: { xs: 8, md: 10 },
// //       }}
// //     >
// //       <Grid container spacing={2} justifyContent="center" alignItems="flex-start">
// //         {/* LEFT SIDE - Cart Items */}
// //         <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
// //           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
// //             {!user ? (
// //               <Box
// //                 sx={{
// //                   display: "flex",
// //                   flexDirection: "column",
// //                   alignItems: "center",
// //                   justifyContent: "center",
// //                   p: 6,
// //                   textAlign: "center",
// //                 }}
// //               >
// //                 {/* Illustration */}
// //                 <img
// //                   src="https://media.istockphoto.com/id/1938070533/vector/shopping-cart.jpg?s=612x612&w=0&k=20&c=JW2aKUbyeYN6Hc0ba-6jI19dQNmoVpnvAmliwqMuKRU=" // 👉 replace with your actual image path
// //                   alt="Empty cart"
// //                   style={{ width: 200, marginBottom: 20 }}
// //                 />

// //                 {/* Heading */}
// //                 <Typography variant="h6" gutterBottom>
// //                   Missing Cart items?
// //                 </Typography>

// //                 {/* Subtext */}
// //                 <Typography variant="body2" color="text.secondary" gutterBottom>
// //                   Login to see the items you added previously
// //                 </Typography>

// //                 {/* Login Button */}
// //                 <Button
// //                   variant="contained"
// //                   sx={{
// //                     mt: 2,
// //                     backgroundColor: "#ff6600",
// //                     "&:hover": { backgroundColor: "#e65c00" },
// //                     px: 4,
// //                   }}
// //                   onClick={() => navigate("/login")}
// //                 >
// //                   Login
// //                 </Button>
// //               </Box>
// //             ) : cartItems.length === 0 ? (
// //               <Typography
// //                 variant="h6"
// //                 color="text.secondary"
// //                 sx={{ p: 4, textAlign: "center" }}
// //               >
// //                 Your cart is empty.
// //               </Typography>
// //             ) : (
// //               <>
// //                 {cartItems.map((item) => {
// //                   const imageUrl = item.productDto?.productPicPath
// //                     ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
// //                         item.productDto.productPicPath
// //                       )}`
// //                     : "/placeholder.png";

// //                   return (
// //                     <Box
// //                       key={item.cartId}
// //                       sx={{
// //                         display: "flex",
// //                         flexDirection: { xs: "column", sm: "row" },
// //                         alignItems: { xs: "center", sm: "center" },
// //                         borderBottom: "1px solid #eee",
// //                         p: 2,
// //                       }}
// //                     >
// //                       {/* Product Image */}
// //                       <Box
// //                         sx={{
// //                           textAlign: "center",
// //                           mr: { sm: 2 },
// //                           mb: { xs: 2, sm: 0 },
// //                         }}
// //                       >
// //                         <img
// //                           src={imageUrl}
// //                           alt={item.productDto?.productName}
// //                           style={{
// //                             width: "100%",
// //                             maxWidth: 120,
// //                             height: "auto",
// //                             objectFit: "contain",
// //                           }}
// //                         />
// //                       </Box>

// //                       {/* Product Details */}
// //                       <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
// //                         <Typography variant="subtitle1" fontWeight={500}>
// //                           {item.productDto?.productName}
// //                         </Typography>

// //                         <Box
// //                           sx={{
// //                             display: "flex",
// //                             alignItems: "center",
// //                             mb: 1,
// //                             flexWrap: "wrap",
// //                             justifyContent: { xs: "center", sm: "flex-start" },
// //                           }}
// //                         >
// //                           <Typography variant="h6" sx={{ fontWeight: 600, mr: 1 }}>
// //                             ₹ {item.productDto?.sellingcost}
// //                           </Typography>
// //                           <Typography
// //                             variant="body2"
// //                             sx={{
// //                               textDecoration: "line-through",
// //                               color: "gray",
// //                               mr: 1,
// //                             }}
// //                           >
// //                             ₹ {item.productDto?.productMrp}
// //                           </Typography>
// //                           {item.productDto?.discount > 0 && (
// //                             <Typography variant="body2" sx={{ color: "green" }}>
// //                               {item.productDto.discount}% Off
// //                             </Typography>
// //                           )}
// //                         </Box>

// //                         {/* Save for later & Remove */}
// //                         <Box
// //                           sx={{
// //                             display: "flex",
// //                             flexWrap: "wrap",
// //                             gap: 2,
// //                             justifyContent: { xs: "center", sm: "flex-start" },
// //                           }}
// //                         >
// //                           <Button size="small" sx={{ fontWeight: 600 }}>
// //                             SAVE FOR LATER
// //                           </Button>
// //                           <Button
// //                             size="small"
// //                             sx={{ fontWeight: 600, color: "red" }}
// //                             onClick={() => removeFromCart(item.cartId)}
// //                             startIcon={<Delete />}
// //                           >
// //                             REMOVE
// //                           </Button>
// //                         </Box>
// //                       </Box>
// //                     </Box>
// //                   );
// //                 })}
// //               </>
// //             )}
// //           </Card>
// //         </Grid>

// //         {/* RIGHT SIDE - Price Details */}
// //         {user && cartItems.length > 0 && (
// //           <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
// //             <Card
// //               sx={{
// //                 p: 2,
// //                 borderRadius: 1,
// //                 boxShadow: 1,
// //                 position: { xs: "static", md: "sticky" },
// //                 top: 80,
// //                 zIndex: 1,
// //               }}
// //             >
// //               <Typography variant="h6" gutterBottom>
// //                 PRICE DETAILS
// //               </Typography>
// //               <Divider sx={{ mb: 2 }} />

// //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// //                 <Typography>Price ({cartItems.length} items)</Typography>
// //                 <Typography>₹ {totalMrp}</Typography>
// //               </Box>
// //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// //                 <Typography>Discount</Typography>
// //                 <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
// //               </Box>
// //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// //                 <Typography>Delivery Charges</Typography>
// //                 <Typography sx={{ color: "green" }}>FREE</Typography>
// //               </Box>
// //               <Divider sx={{ my: 1 }} />

// //               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
// //                 <Typography variant="h6">Total Amount</Typography>
// //                 <Typography variant="h6">₹ {totalSelling}</Typography>
// //               </Box>
// //               <Divider sx={{ my: 1 }} />
// //               <Typography sx={{ color: "green", mb: 2 }}>
// //                 You will save ₹ {discount} on this order
// //               </Typography>

// //               <Button
// //                 fullWidth
// //                 variant="contained"
// //                 color="warning"
// //                 size="large"
// //                 sx={{ fontWeight: "bold", borderRadius: 0 }}
// //               >
// //                 PLACE ORDER
// //               </Button>
// //             </Card>
// //           </Grid>
// //         )}
// //       </Grid>
// //     </Box>
// //   );
// // };

// // export default Cart;
//below is working code
// import React, { useEffect,useState } from "react";
// import {
//   Box,
//   Grid,
//   Card,
//   Typography,
//   Button,
//   Divider,
// } from "@mui/material";
// import { Delete } from "@mui/icons-material";
// import { useCart } from "./CartContext";
// import { useUser } from "./UserContext";
// import { BaseUrl } from "./Baseurl";
// import { useNavigate } from "react-router-dom";
// import AddressDialog from "./AddressDialog";
// // 👉 import the API function

// const Cart = () => {
//   const { cartItems, fetchCart, removeFromCart } = useCart();
//   const { user } = useUser();
//   const [addressDialog, setAddressDialog] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (user?.customerId) {
//       fetchCart(user.customerId);
//     }
//   }, [user, fetchCart]);

//     //✅ When user confirms address
//   const handleConfirmAddress = (addressId) => {
//     setAddressDialog(false);
//     console.log("Selected Address ID:", addressId);
//     // 👉 here you can call PlaceOrder API with addressId + cartItems
//     navigate("/order-summary"); // or show payment screen
//   };
 

// // const handleConfirmAddress = async (addressId) => {
// //   setAddressDialog(false);
// //   console.log("Selected Address ID:", addressId);

// //   try {
// //     const payload = {
// //       grandTotal: totalSelling,
// //       orderedBy: {
// //         customerId: user.customerId,
// //         fullName: user.fullName,
// //         email: user.email,
// //         gender: user.gender,
// //         alterMobileNumber: user.mobileNumber,
// //         imeiNumber: "string",
// //         insertedDate: new Date().toISOString(),
// //         updatedDate: new Date().toISOString(),
// //       },
// //       addressId: addressId,
// //       orderItems: cartItems.map((item) => ({
// //         productId: item.productDto.productId,
// //         quantity: item.quantity || 1,
// //         price: item.productDto.sellingcost,
// //       })),
// //       insertedDate: new Date().toISOString(),
// //       updatedDate: new Date().toISOString(),
// //     };

// //     const res = await createPlaceOrder(payload, user?.token);

// //     console.log("✅ Order Placed:", res);

// //     navigate("/order-summary", { state: { order: res } });
// //   } catch (error) {
// //     console.error("❌ Error placing order:", error);
// //     alert("Failed to place order. Try again!");
// //   }
// // };


//   // calculate totals
//   const totalMrp = cartItems.reduce(
//     (acc, item) => acc + (item.productDto?.productMrp || 0),
//     0
//   );
//   const totalSelling = cartItems.reduce(
//     (acc, item) => acc + (item.productDto?.sellingcost || 0),
//     0
//   );
//   const discount = totalMrp - totalSelling;

//   return (
//     <Box
//       sx={{
//         p: { xs: 1, sm: 2, md: 4 },
//         backgroundColor: "#f1f3f6",
//         minHeight: "100vh",
//         mt: { xs: 8, md: 10 },
//       }}
//     >
//       <Grid container spacing={2} justifyContent="center" alignItems="flex-start">
//         {/* LEFT SIDE - Cart Items */}
//         <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
//           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
//             {!user ? (
//               <Box
//                 sx={{
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   p: 6,
//                   textAlign: "center",
//                 }}
//               >
//                 {/* Illustration */}
//                 <img
//                   src="https://media.istockphoto.com/id/1938070533/vector/shopping-cart.jpg?s=612x612&w=0&k=20&c=JW2aKUbyeYN6Hc0ba-6jI19dQNmoVpnvAmliwqMuKRU=" // 👉 replace with your actual image path
//                   alt="Empty cart"
//                   style={{ width: 200, marginBottom: 20 }}
//                 />

//                 {/* Heading */}
//                 <Typography variant="h6" gutterBottom>
//                   Missing Cart items?
//                 </Typography>

//                 {/* Subtext */}
//                 <Typography variant="body2" color="text.secondary" gutterBottom>
//                   Login to see the items you added previously
//                 </Typography>

//                 {/* Login Button */}
//                 <Button
//                   variant="contained"
//                   sx={{
//                     mt: 2,
//                     backgroundColor: "#ff6600",
//                     "&:hover": { backgroundColor: "#e65c00" },
//                     px: 4,
//                   }}
//                   onClick={() => navigate("/login")}
//                 >
//                   Login
//                 </Button>
//               </Box>
//             ) : cartItems.length === 0 ? (
//               <Typography
//                 variant="h6"
//                 color="text.secondary"
//                 sx={{ p: 4, textAlign: "center" }}
//               >
//                 Your cart is empty.
//               </Typography>
//             ) : (
//               <>
//                 {cartItems.map((item) => {
//                   const imageUrl = item.productDto?.productPicPath
//                     ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
//                         item.productDto.productPicPath
//                       )}`
//                     : "/placeholder.png";

//                   return (
//                     <Box
//                       key={item.cartId}
//                       sx={{
//                         display: "flex",
//                         flexDirection: { xs: "column", sm: "row" },
//                         alignItems: { xs: "center", sm: "center" },
//                         borderBottom: "1px solid #eee",
//                         p: 2,
//                       }}
//                     >
//                       {/* Product Image */}
//                       <Box
//                         sx={{
//                           textAlign: "center",
//                           mr: { sm: 2 },
//                           mb: { xs: 2, sm: 0 },
//                         }}
//                       >
//                         <img
//                           src={imageUrl}
//                           alt={item.productDto?.productName}
//                           style={{
//                             width: "100%",
//                             maxWidth: 120,
//                             height: "auto",
//                             objectFit: "contain",
//                           }}
//                         />
//                       </Box>

//                       {/* Product Details */}
//                       <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
//                         <Typography variant="subtitle1" fontWeight={500}>
//                           {item.productDto?.productName}
//                         </Typography>

//                         <Box
//                           sx={{
//                             display: "flex",
//                             alignItems: "center",
//                             mb: 1,
//                             flexWrap: "wrap",
//                             justifyContent: { xs: "center", sm: "flex-start" },
//                           }}
//                         >
//                           <Typography variant="h6" sx={{ fontWeight: 600, mr: 1 }}>
//                             ₹ {item.productDto?.sellingcost}
//                           </Typography>
//                           <Typography
//                             variant="body2"
//                             sx={{
//                               textDecoration: "line-through",
//                               color: "gray",
//                               mr: 1,
//                             }}
//                           >
//                             ₹ {item.productDto?.productMrp}
//                           </Typography>
//                           {item.productDto?.discount > 0 && (
//                             <Typography variant="body2" sx={{ color: "green" }}>
//                               {item.productDto.discount}% Off
//                             </Typography>
//                           )}
//                         </Box>

//                         {/* Save for later & Remove */}
//                         <Box
//                           sx={{
//                             display: "flex",
//                             flexWrap: "wrap",
//                             gap: 2,
//                             justifyContent: { xs: "center", sm: "flex-start" },
//                           }}
//                         >
//                           <Button size="small" sx={{ fontWeight: 600 }}>
//                             SAVE FOR LATER
//                           </Button>
//                           <Button
//                             size="small"
//                             sx={{ fontWeight: 600, color: "red" }}
//                             onClick={() => removeFromCart(item.cartId)}
//                             startIcon={<Delete />}
//                           >
//                             REMOVE
//                           </Button>
//                         </Box>
//                       </Box>
//                     </Box>
//                   );
//                 })}
//               </>
//             )}
//           </Card>
//         </Grid>

//         {/* RIGHT SIDE - Price Details */}
//         {user && cartItems.length > 0 && (
//           <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
//             <Card
//               sx={{
//                 p: 2,
//                 borderRadius: 1,
//                 boxShadow: 1,
//                 position: { xs: "static", md: "sticky" },
//                 top: 80,
//                 zIndex: 1,
//               }}
//             >
//               <Typography variant="h6" gutterBottom>
//                 PRICE DETAILS
//               </Typography>
//               <Divider sx={{ mb: 2 }} />

//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography>Price ({cartItems.length} items)</Typography>
//                 <Typography>₹ {totalMrp}</Typography>
//               </Box>
//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography>Discount</Typography>
//                 <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
//               </Box>
//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography>Delivery Charges</Typography>
//                 <Typography sx={{ color: "green" }}>FREE</Typography>
//               </Box>
//               <Divider sx={{ my: 1 }} />

//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography variant="h6">Total Amount</Typography>
//                 <Typography variant="h6">₹ {totalSelling}</Typography>
//               </Box>
//               <Divider sx={{ my: 1 }} />
//               <Typography sx={{ color: "green", mb: 2 }}>
//                 You will save ₹ {discount} on this order
//               </Typography>

//               <Button
//                 fullWidth
//                 variant="contained"
//                 color="warning"
//                 size="large"
//                 sx={{ fontWeight: "bold", borderRadius: 0 }}
//                 onClick={()=> setAddressDialog(true)} // Open address dialog on click
//               >
//                 PLACE ORDER
//               </Button>
//                {/* Address Dialog */}
//       <AddressDialog
//         open={addressDialog}
//         onClose={() => setAddressDialog(false)}
//         onConfirm={handleConfirmAddress}
//       />
//             </Card>
//           </Grid>
//         )}
//       </Grid>
//     </Box>
//   );
// };

// export default Cart;
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Grid,
//   Card,
//   Typography,
//   Button,
//   Divider,
// } from "@mui/material";
// import { Delete } from "@mui/icons-material";
// import { useCart } from "./CartContext";
// import { useUser } from "./UserContext";
// import { BaseUrl } from "./Baseurl";
// import { useNavigate } from "react-router-dom";
// import AddressDialog from "./AddressDialog";
// import { createPlaceOrder } from "./API/PlaceorderAPi"; // ✅ import API

// const Cart = () => {
//   const { cartItems, fetchCart, removeFromCart } = useCart();
//   const { user } = useUser();
//   const [addressDialog, setAddressDialog] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (user?.customerId) {
//       fetchCart(user.customerId);
//     }
//   }, [user, fetchCart]);

//   // ✅ Updated handleConfirmAddress with PlaceOrder API
//   const handleConfirmAddress = async (addressId) => {
//     setAddressDialog(false);
//     console.log("Selected Address ID:", addressId);

//     try {
//       const payload = {
//         grandTotal: totalSelling,
//         orderedBy: {
//           customerId: user.customerId,
//           fullName: user.fullName,
//           email: user.email,
//           gender: user.gender,
//           alterMobileNumber: user.mobileNumber,
//           imeiNumber: "string",
//           insertedDate: new Date().toISOString(),
//           updatedDate: new Date().toISOString(),
//         },
//         totalQuantity: cartItems.length,
//         orderItems: cartItems.map((item) => ({
//           productId: item.productDto.productId,
//           quantity: item.quantity || 1,
//           price: item.productDto.sellingcost,
//         })),
//       };

//       const res = await createPlaceOrder(payload, user?.token);
//       console.log("✅ Order Placed:", res);

//       const placeOrderId = res?.data?.placeOrderId;
//       if (placeOrderId) {
//         navigate(`/order-summary/${placeOrderId}`);
//       } else {
//         alert("Order created but no placeOrderId returned!");
//       }
//     } catch (error) {
//       console.error("❌ Error placing order:", error);
//       alert("Failed to place order. Try again!");
//     }
//   };

//   // calculate totals
//   const totalMrp = cartItems.reduce(
//     (acc, item) => acc + (item.productDto?.productMrp || 0),
//     0
//   );
//   const totalSelling = cartItems.reduce(
//     (acc, item) => acc + (item.productDto?.sellingcost || 0),
//     0
//   );
//   const discount = totalMrp - totalSelling;

//   return (
//     <Box
//       sx={{
//         p: { xs: 1, sm: 2, md: 4 },
//         backgroundColor: "#f1f3f6",
//         minHeight: "100vh",
//         mt: { xs: 8, md: 10 },
//       }}
//     >
//       <Grid container spacing={2} justifyContent="center" alignItems="flex-start">
//         {/* LEFT SIDE - Cart Items */}
//         <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
//           <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
//             {!user ? (
//               // ... unchanged code for login/cart empty UI ...
//               <>
//                 {/* your login/empty cart UI remains the same */}
//               </>
//             ) : cartItems.length === 0 ? (
//               <Typography
//                 variant="h6"
//                 color="text.secondary"
//                 sx={{ p: 4, textAlign: "center" }}
//               >
//                 Your cart is empty.
//               </Typography>
//             ) : (
//               <>
//                 {cartItems.map((item) => {
//                   const imageUrl = item.productDto?.productPicPath
//                     ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
//                         item.productDto.productPicPath
//                       )}`
//                     : "/placeholder.png";

//                   return (
//                     <Box
//                       key={item.cartId}
//                       sx={{
//                         display: "flex",
//                         flexDirection: { xs: "column", sm: "row" },
//                         alignItems: { xs: "center", sm: "center" },
//                         borderBottom: "1px solid #eee",
//                         p: 2,
//                       }}
//                     >
//                       {/* ... unchanged product details UI ... */}
//                     </Box>
//                   );
//                 })}
//               </>
//             )}
//           </Card>
//         </Grid>

//         {/* RIGHT SIDE - Price Details */}
//         {user && cartItems.length > 0 && (
//           <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
//             <Card
//               sx={{
//                 p: 2,
//                 borderRadius: 1,
//                 boxShadow: 1,
//                 position: { xs: "static", md: "sticky" },
//                 top: 80,
//                 zIndex: 1,
//               }}
//             >
//               <Typography variant="h6" gutterBottom>
//                 PRICE DETAILS
//               </Typography>
//               <Divider sx={{ mb: 2 }} />

//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography>Price ({cartItems.length} items)</Typography>
//                 <Typography>₹ {totalMrp}</Typography>
//               </Box>
//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography>Discount</Typography>
//                 <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
//               </Box>
//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography>Delivery Charges</Typography>
//                 <Typography sx={{ color: "green" }}>FREE</Typography>
//               </Box>
//               <Divider sx={{ my: 1 }} />

//               <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
//                 <Typography variant="h6">Total Amount</Typography>
//                 <Typography variant="h6">₹ {totalSelling}</Typography>
//               </Box>
//               <Divider sx={{ my: 1 }} />
//               <Typography sx={{ color: "green", mb: 2 }}>
//                 You will save ₹ {discount} on this order
//               </Typography>

//               <Button
//                 fullWidth
//                 variant="contained"
//                 color="warning"
//                 size="large"
//                 sx={{ fontWeight: "bold", borderRadius: 0 }}
//                 onClick={() => setAddressDialog(true)}
//               >
//                 PLACE ORDER
//               </Button>

//               {/* Address Dialog */}
//               <AddressDialog
//                 open={addressDialog}
//                 onClose={() => setAddressDialog(false)}
//                 onConfirm={handleConfirmAddress}
//               />
//             </Card>
//           </Grid>
//         )}
//       </Grid>
//     </Box>
//   );
// };

// export default Cart;

import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  Divider,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import { useCart } from "./CartContext";
import { useUser } from "./UserContext";
import { BaseUrl } from "./Baseurl";
import { useNavigate } from "react-router-dom";
import AddressDialog from "./AddressDialog";

const Cart = () => {
  const { cartItems, fetchCart, removeFromCart } = useCart();
  const { user } = useUser();
  const [addressDialog, setAddressDialog] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.customerId) {
      fetchCart(user.customerId);
    }
  }, [user, fetchCart]);

  // calculate totals
  const totalMrp = cartItems.reduce(
    (acc, item) => acc + (item.productDto?.productMrp || 0),
    0
  );
  const totalSelling = cartItems.reduce(
    (acc, item) => acc + (item.productDto?.sellingcost || 0),
    0
  );
  const discount = totalMrp - totalSelling;

  // ✅ When user confirms address
  const handleConfirmAddress = (addressId) => {
    setAddressDialog(false);
    console.log("Selected Address ID:", addressId);

    // 👉 Navigate to payment page with total amount & addressId
    navigate("/payment", { state: { addressId, totalAmount: totalSelling } });
  };

  return (
    <Box
      sx={{
        p: { xs: 1, sm: 2, md: 4 },
        backgroundColor: "#f1f3f6",
        minHeight: "100vh",
        mt: { xs: 8, md: 10 },
      }}
    >
      <Grid container spacing={2} justifyContent="center" alignItems="flex-start">
        {/* LEFT SIDE - Cart Items */}
        <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
          <Card sx={{ borderRadius: 1, boxShadow: 1 }}>
            {!user ? (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 6,
                  textAlign: "center",
                }}
              >
                <img
                  src="https://media.istockphoto.com/id/1938070533/vector/shopping-cart.jpg?s=612x612&w=0&k=20&c=JW2aKUbyeYN6Hc0ba-6jI19dQNmoVpnvAmliwqMuKRU="
                  alt="Empty cart"
                  style={{ width: 200, marginBottom: 20 }}
                />
                <Typography variant="h6" gutterBottom>
                  Missing Cart items?
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Login to see the items you added previously
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    mt: 2,
                    backgroundColor: "#ff6600",
                    "&:hover": { backgroundColor: "#e65c00" },
                    px: 4,
                  }}
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
              </Box>
            ) : cartItems.length === 0 ? (
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ p: 4, textAlign: "center" }}
              >
                Your cart is empty.
              </Typography>
            ) : (
              <>
                {cartItems.map((item) => {
                  const imageUrl = item.productDto?.productPicPath
                    ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
                        item.productDto.productPicPath
                      )}`
                    : "/placeholder.png";

                  return (
                    <Box
                      key={item.cartId}
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        alignItems: { xs: "center", sm: "center" },
                        borderBottom: "1px solid #eee",
                        p: 2,
                      }}
                    >
                      {/* Product Image */}
                      <Box
                        sx={{
                          textAlign: "center",
                          mr: { sm: 2 },
                          mb: { xs: 2, sm: 0 },
                        }}
                      >
                        <img
                          src={imageUrl}
                          alt={item.productDto?.productName}
                          style={{
                            width: "100%",
                            maxWidth: 120,
                            height: "auto",
                            objectFit: "contain",
                          }}
                        />
                      </Box>

                      {/* Product Details */}
                      <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
                        <Typography variant="subtitle1" fontWeight={500}>
                          {item.productDto?.productName}
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mb: 1,
                            flexWrap: "wrap",
                            justifyContent: { xs: "center", sm: "flex-start" },
                          }}
                        >
                          <Typography variant="h6" sx={{ fontWeight: 600, mr: 1 }}>
                            ₹ {item.productDto?.sellingcost}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              textDecoration: "line-through",
                              color: "gray",
                              mr: 1,
                            }}
                          >
                            ₹ {item.productDto?.productMrp}
                          </Typography>
                          {item.productDto?.discount > 0 && (
                            <Typography variant="body2" sx={{ color: "green" }}>
                              {item.productDto.discount}% Off
                            </Typography>
                          )}
                        </Box>

                        {/* Save for later & Remove */}
                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 2,
                            justifyContent: { xs: "center", sm: "flex-start" },
                          }}
                        >
                          <Button size="small" sx={{ fontWeight: 600 }}>
                            SAVE FOR LATER
                          </Button>
                          <Button
                            size="small"
                            sx={{ fontWeight: 600, color: "red" }}
                            onClick={() => removeFromCart(item.cartId)}
                            startIcon={<Delete />}
                          >
                            REMOVE
                          </Button>
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </>
            )}
          </Card>
        </Grid>

        {/* RIGHT SIDE - Price Details */}
        {user && cartItems.length > 0 && (
          <Grid item xs={12} md={4} mt={{ xs: 2, md: 0 }}>
            <Card
              sx={{
                p: 2,
                borderRadius: 1,
                boxShadow: 1,
                position: { xs: "static", md: "sticky" },
                top: 80,
                zIndex: 1,
              }}
            >
              <Typography variant="h6" gutterBottom>
                PRICE DETAILS
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography>Price ({cartItems.length} items)</Typography>
                <Typography>₹ {totalMrp}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography>Discount</Typography>
                <Typography sx={{ color: "green" }}>- ₹ {discount}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography>Delivery Charges</Typography>
                <Typography sx={{ color: "green" }}>FREE</Typography>
              </Box>
              <Divider sx={{ my: 1 }} />

              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography variant="h6">Total Amount</Typography>
                <Typography variant="h6">₹ {totalSelling}</Typography>
              </Box>
              <Divider sx={{ my: 1 }} />
              <Typography sx={{ color: "green", mb: 2 }}>
                You will save ₹ {discount} on this order
              </Typography>

              <Button
                fullWidth
                variant="contained"
                color="warning"
                size="large"
                sx={{ fontWeight: "bold", borderRadius: 0 }}
                onClick={() => setAddressDialog(true)} // Open address dialog
              >
                PLACE ORDER
              </Button>

              {/* Address Dialog */}
              <AddressDialog
                open={addressDialog}
                onClose={() => setAddressDialog(false)}
                onConfirm={handleConfirmAddress}
                totalAmount={totalSelling} // ✅ pass total
              />
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default Cart;

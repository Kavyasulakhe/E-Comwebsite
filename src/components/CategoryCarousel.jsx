// // import React from 'react';
// // import {
// //   Box,
// //   Typography,
// //   useTheme,
// //   useMediaQuery,
// // } from '@mui/material';
// // import { Link } from 'react-router-dom';

// // import nescafe from '../Images/nescafe.jpg';
// // import espresso from '../Images/espresso.jpg';
// // import naturalcoffee from '../Images/naturalcoffee.jpg';
// // import StationeryPack from '../Images/StationeryPack.jpg';
// // import softtoys from '../Images/softtoys.jpg';
// // import RemoteControlCar from '../Images/RemoteControlCar.jpeg';
// // import ActionToys from '../Images/ActionToys.jpg';

// // export const categoryProducts = [
// //   { id: 1, img: nescafe, title: 'Coffee Powder', price: 199 },
// //   { id: 2, img: espresso, title: 'Espresso Powder', price: 249 },
// //   { id: 3, img: naturalcoffee, title: 'Organic Coffee', price: 299 },
// //   { id: 4, img: StationeryPack, title: 'Stationery Pack', price: 49 },
// //   { id: 5, img: softtoys, title: 'Soft Toys', price: 399 },
// //   { id: 6, img: RemoteControlCar, title: 'Remote Control Car', price: 999 },
// //   { id: 7, img: ActionToys, title: 'Action Toys', price: 599 },
// // ];

// // export default function CategoryCarousel() {
// //   const theme = useTheme();
// //   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

// //   const itemWidth = isSmall ? 120 : 160;
// //   const itemHeight = isSmall ? 100 : 140;

// //   return (
// //     <Box>
// //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// //         Beauty, Food, Toys & more
// //       </Typography>

// //       <Box
// //         sx={{
// //           display: 'flex',
// //           overflowX: 'auto',
// //           px: 2,
// //           gap: 6,
// //           scrollSnapType: 'x mandatory',
// //           '&::-webkit-scrollbar': { display: 'none' },
// //         }}
// //       >
// //         {categoryProducts.map((item) => (
// //           <Link
// //             to={`/product/${item.id}`}
// //             key={item.id}
// //             style={{ textDecoration: 'none', color: 'inherit' }}
// //           >
// //             <Box
// //               sx={{
// //                 flex: '0 0 auto',
// //                 width: itemWidth,
// //                 scrollSnapAlign: 'start',
// //                 '&:hover': {
// //                   transform: 'scale(1.05)',
// //                   boxShadow: 3,
// //                   cursor: 'pointer',
// //                 },
// //               }}
// //             >
// //               <Box
// //                 component="img"
// //                 src={item.img}
// //                 alt={item.title}
// //                 sx={{
// //                   width: '100%',
// //                   height: itemHeight,
// //                   objectFit: 'cover',
// //                   borderRadius: 2,
// //                 }}
// //               />
// //               <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// //                 {item.title}
// //               </Typography>
// //               <Typography align="center" color="text.secondary">
// //                 ₹{item.price}
// //               </Typography>
// //             </Box>
// //           </Link>
// //         ))}
// //       </Box>
// //     </Box>
// //   );
// // }
// // // // // // import React, { useEffect, useState } from 'react';
// // // // // // import {
// // // // // //   Box,
// // // // // //   Typography,
// // // // // //   useTheme,
// // // // // //   useMediaQuery,
// // // // // // } from '@mui/material';
// // // // // // import { Link } from 'react-router-dom';
// // // // // // import axios from 'axios';
// // // // // // import { BaseUrl } from './Baseurl';

// // // // // // export default function CategoryCarousel({ categoryId }) {
// // // // // //   const theme = useTheme();
// // // // // //   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
// // // // // //   const [products, setProducts] = useState([]);

// // // // // //   const itemWidth = isSmall ? 120 : 160;
// // // // // //   const itemHeight = isSmall ? 100 : 140;

// // // // // //   useEffect(() => {
// // // // // //     const fetchData = async () => {
// // // // // //       try {
// // // // // //         // DEBUG: Get ALL products, not just by category
// // // // // //         const res = await axios.get(`${BaseUrl}/product/v1/getAllProducts`);
// // // // // //         console.log("Fetched products:", res.data);
// // // // // //         setProducts(res.data || []);
// // // // // //       } catch (err) {
// // // // // //         console.error('Error fetching products:', err);
// // // // // //       }
// // // // // //     };

// // // // // //     fetchData();
// // // // // //   }, []);

// // // // // //   return (
// // // // // //     <Box>
// // // // // //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// // // // // //         Beauty, Food, Toys & more
// // // // // //       </Typography>

// // // // // //       <Box
// // // // // //         sx={{
// // // // // //           display: 'flex',
// // // // // //           overflowX: 'auto',
// // // // // //           px: 2,
// // // // // //           gap: 6,
// // // // // //           scrollSnapType: 'x mandatory',
// // // // // //           '&::-webkit-scrollbar': { display: 'none' },
// // // // // //         }}
// // // // // //       >
// // // // // //         {products.map((item) => (
// // // // // //           <Link
// // // // // //             to={`/product/${item.productId}`}
// // // // // //             key={item.productId}
// // // // // //             style={{ textDecoration: 'none', color: 'inherit' }}
// // // // // //           >
// // // // // //             <Box
// // // // // //               sx={{
// // // // // //                 flex: '0 0 auto',
// // // // // //                 width: itemWidth,
// // // // // //                 scrollSnapAlign: 'start',
// // // // // //                 '&:hover': {
// // // // // //                   transform: 'scale(1.05)',
// // // // // //                   boxShadow: 3,
// // // // // //                   cursor: 'pointer',
// // // // // //                 },
// // // // // //               }}
// // // // // //             >
// // // // // //               <Box
// // // // // //                 component="img"
// // // // // //                 src={item.productPicPath} // already full URL
// // // // // //                 alt={item.productName}
// // // // // //                 sx={{
// // // // // //                   width: '100%',
// // // // // //                   height: itemHeight,
// // // // // //                   objectFit: 'cover',
// // // // // //                   borderRadius: 2,
// // // // // //                 }}
// // // // // //               />
// // // // // //               <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// // // // // //                 {item.productName}
// // // // // //               </Typography>
// // // // // //               <Typography align="center" color="text.secondary">
// // // // // //                 ₹{item.sellingcost}
// // // // // //               </Typography>
// // // // // //             </Box>
// // // // // //           </Link>
// // // // // //         ))}
// // // // // //       </Box>
// // // // // //     </Box>
// // // // // //   );
// // // // // // }

// // // // // // import React, { useEffect, useState } from 'react';
// // // // // // import {
// // // // // //   Box,
// // // // // //   Typography,
// // // // // //   useTheme,
// // // // // //   useMediaQuery,
// // // // // // } from '@mui/material';
// // // // // // import { Link } from 'react-router-dom';
// // // // // // import axios from 'axios';
// // // // // // import { BaseUrl } from './Baseurl';

// // // // // // export default function CategoryCarousel({ categoryId }) {
// // // // // //   const theme = useTheme();
// // // // // //   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
// // // // // //   const [products, setProducts] = useState([]);

// // // // // //   const itemWidth = isSmall ? 120 : 160;
// // // // // //   const itemHeight = isSmall ? 100 : 140;

// // // // // //   useEffect(() => {
// // // // // //     const fetchData = async () => {
// // // // // //       try {
// // // // // //         let url;
// // // // // //         if (categoryId) {
// // // // // //           url = `${BaseUrl}/product/v1/getProductsByCategoryId/${categoryId}`;
// // // // // //         } else {
// // // // // //           url = `${BaseUrl}/product/v1/getAllProducts`;
// // // // // //         }

// // // // // //         console.log("Fetching from:", url);
// // // // // //         const res = await axios.get(url);
// // // // // //         console.log("Response data:", res.data);

// // // // // //         setProducts(res.data || []);
// // // // // //       } catch (err) {
// // // // // //         console.error('Error fetching products:', err);
// // // // // //       }
// // // // // //     };

// // // // // //     fetchData();
// // // // // //   }, [categoryId]);

// // // // // //   return (
// // // // // //     <Box>
// // // // // //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// // // // // //         Beauty, Food, Toys & more
// // // // // //       </Typography>

// // // // // //       <Box
// // // // // //         sx={{
// // // // // //           display: 'flex',
// // // // // //           overflowX: 'auto',
// // // // // //           px: 2,
// // // // // //           gap: 6,
// // // // // //           scrollSnapType: 'x mandatory',
// // // // // //           '&::-webkit-scrollbar': { display: 'none' },
// // // // // //         }}
// // // // // //       >
// // // // // //         {products.length === 0 && (
// // // // // //           <Typography sx={{ p: 2, color: 'gray' }}>
// // // // // //             No products found
// // // // // //           </Typography>
// // // // // //         )}

// // // // // //         {products.map((item) => (
// // // // // //           <Link
// // // // // //             to={`/product/${item.productId}`}
// // // // // //             key={item.productId}
// // // // // //             style={{ textDecoration: 'none', color: 'inherit' }}
// // // // // //           >
// // // // // //             <Box
// // // // // //               sx={{
// // // // // //                 flex: '0 0 auto',
// // // // // //                 width: itemWidth,
// // // // // //                 scrollSnapAlign: 'start',
// // // // // //                 '&:hover': {
// // // // // //                   transform: 'scale(1.05)',
// // // // // //                   boxShadow: 3,
// // // // // //                   cursor: 'pointer',
// // // // // //                 },
// // // // // //               }}
// // // // // //             >
// // // // // //               <Box
// // // // // //                 component="img"
// // // // // //                 src={item.productPicPath?.startsWith('http')
// // // // // //                   ? item.productPicPath
// // // // // //                   : `${BaseUrl}/file/${item.productPicPath}`}
// // // // // //                 alt={item.productName}
// // // // // //                 sx={{
// // // // // //                   width: '100%',
// // // // // //                   height: itemHeight,
// // // // // //                   objectFit: 'cover',
// // // // // //                   borderRadius: 2,
// // // // // //                 }}
// // // // // //               />
// // // // // //               <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// // // // // //                 {item.productName}
// // // // // //               </Typography>
// // // // // //               <Typography align="center" color="text.secondary">
// // // // // //                 ₹{item.sellingcost}
// // // // // //               </Typography>
// // // // // //             </Box>
// // // // // //           </Link>
// // // // // //         ))}
// // // // // //       </Box>
// // // // // //     </Box>
// // // // // //   );
// // // // // // }


// // // // // // import React, { useEffect, useState } from 'react';
// // // // // // import {
// // // // // //   Box,
// // // // // //   Typography,
// // // // // //   useTheme,
// // // // // //   useMediaQuery,
// // // // // // } from '@mui/material';
// // // // // // import { Link } from 'react-router-dom';
// // // // // // import { getProductsByCategoryId } from '../components/API/CustomerProductApi';
// // // // // // import { BaseUrl } from './Baseurl';

// // // // // // export default function CategoryCarousel({ categoryId }) {
// // // // // //   const theme = useTheme();
// // // // // //   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
// // // // // //   const [products, setProducts] = useState([]);
// // // // // //   const [rawData, setRawData] = useState(null);

// // // // // //   const itemWidth = isSmall ? 120 : 160;
// // // // // //   const itemHeight = isSmall ? 100 : 140;

// // // // // //   useEffect(() => {
// // // // // //     if (!categoryId) {
// // // // // //       console.warn("⚠ No categoryId provided to CategoryCarousel");
// // // // // //       return;
// // // // // //     }

// // // // // //     const fetchData = async () => {
// // // // // //       try {
// // // // // //         console.log("📌 categoryId being used:", categoryId);

// // // // // //         const data = await getProductsByCategoryId(categoryId);
// // // // // //         console.log("✅ API Response:", data);

// // // // // //         setRawData(data); // store raw API data for UI debug

// // // // // //         if (Array.isArray(data)) {
// // // // // //           setProducts(data);
// // // // // //         } else if (data) {
// // // // // //           setProducts([data]);
// // // // // //         } else {
// // // // // //           setProducts([]);
// // // // // //         }
// // // // // //       } catch (err) {
// // // // // //         console.error("❌ Error fetching products:", err);
// // // // // //       }
// // // // // //     };

// // // // // //     fetchData();
// // // // // //   }, [categoryId]);

// // // // // //   return (
// // // // // //     <Box>
// // // // // //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// // // // // //         Beauty, Food, Toys & more
// // // // // //       </Typography>

// // // // // //       {/* Debug Output */}
// // // // // //       <Box sx={{ background: '#f2f2f2', p: 2, mb: 2 }}>
// // // // // //         <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
// // // // // //           Debug Data:
// // // // // //         </Typography>
// // // // // //         <pre>{JSON.stringify(rawData, null, 2)}</pre>
// // // // // //       </Box>

// // // // // //       <Box
// // // // // //         sx={{
// // // // // //           display: 'flex',
// // // // // //           overflowX: 'auto',
// // // // // //           px: 2,
// // // // // //           gap: 6,
// // // // // //           scrollSnapType: 'x mandatory',
// // // // // //           '&::-webkit-scrollbar': { display: 'none' },
// // // // // //         }}
// // // // // //       >
// // // // // //         {products.map((item) => (
// // // // // //           <Link
// // // // // //             to={`/product/${item.productId}`}
// // // // // //             key={item.productId}
// // // // // //             style={{ textDecoration: 'none', color: 'inherit' }}
// // // // // //           >
// // // // // //             <Box
// // // // // //               sx={{
// // // // // //                 flex: '0 0 auto',
// // // // // //                 width: itemWidth,
// // // // // //                 scrollSnapAlign: 'start',
// // // // // //                 '&:hover': {
// // // // // //                   transform: 'scale(1.05)',
// // // // // //                   boxShadow: 3,
// // // // // //                   cursor: 'pointer',
// // // // // //                 },
// // // // // //               }}
// // // // // //             >
// // // // // //               <Box
// // // // // //                 component="img"
// // // // // //                 src={
// // // // // //                   item.productPicPath?.startsWith('http')
// // // // // //                     ? item.productPicPath
// // // // // //                     : `${BaseUrl}/file/${item.productPicPath}`
// // // // // //                 }
// // // // // //                 alt={item.productName}
// // // // // //                 sx={{
// // // // // //                   width: '100%',
// // // // // //                   height: itemHeight,
// // // // // //                   objectFit: 'cover',
// // // // // //                   borderRadius: 2,
// // // // // //                 }}
// // // // // //               />
// // // // // //               <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// // // // // //                 {item.productName}
// // // // // //               </Typography>
// // // // // //               <Typography align="center" color="text.secondary">
// // // // // //                 ₹{item.sellingcost}
// // // // // //               </Typography>
// // // // // //             </Box>
// // // // // //           </Link>
// // // // // //         ))}
// // // // // //       </Box>
// // // // // //     </Box>
// // // // // //   );
// // // // // // }


// // // // // import React, { useEffect, useState } from 'react';
// // // // // import {
// // // // //   Box,
// // // // //   Typography,
// // // // //   useTheme,
// // // // //   useMediaQuery,
// // // // // } from '@mui/material';
// // // // // import { Link } from 'react-router-dom';
// // // // // import { getProductsByCategoryId } from '../components/API/CustomerProductApi';
// // // // // import { BaseUrl } from './Baseurl';

// // // // // export default function CategoryCarousel({ categoryId }) {
// // // // //   const theme = useTheme();
// // // // //   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
// // // // //   const [products, setProducts] = useState([]);
// // // // //   const [rawData, setRawData] = useState(null);

// // // // //   const itemWidth = isSmall ? 120 : 160;
// // // // //   const itemHeight = isSmall ? 100 : 140;

// // // // //   useEffect(() => {
// // // // //     if (!categoryId) {
// // // // //       console.warn("⚠ No categoryId provided to CategoryCarousel");
// // // // //       return;
// // // // //     }

// // // // //     const fetchData = async () => {
// // // // //       try {
// // // // //         const data = await getProductsByCategoryId(categoryId);
// // // // //         setRawData(data); // for debugging

// // // // //         if (!data) {
// // // // //           setProducts([]);
// // // // //         } else if (Array.isArray(data)) {
// // // // //           setProducts(data);
// // // // //         } else {
// // // // //           setProducts([data]); // wrap single object into array
// // // // //         }
// // // // //       } catch (err) {
// // // // //         console.error("❌ Error fetching products:", err);
// // // // //         setProducts([]);
// // // // //       }
// // // // //     };

// // // // //     fetchData();
// // // // //   }, [categoryId]);

// // // // //   return (
// // // // //     <Box>
// // // // //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// // // // //         Beauty, Food, Toys & more
// // // // //       </Typography>

// // // // //       {/* Debug output */}
// // // // //       <Box sx={{ background: '#f2f2f2', p: 2, mb: 2 }}>
// // // // //         <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
// // // // //           Debug Data:
// // // // //         </Typography>
// // // // //         <pre>{JSON.stringify(rawData, null, 2)}</pre>
// // // // //       </Box>

// // // // //       <Box
// // // // //         sx={{
// // // // //           display: 'flex',
// // // // //           overflowX: 'auto',
// // // // //           px: 2,
// // // // //           gap: 6,
// // // // //           scrollSnapType: 'x mandatory',
// // // // //           '&::-webkit-scrollbar': { display: 'none' },
// // // // //         }}
// // // // //       >
// // // // //         {products.length > 0 ? (
// // // // //           products.map((item) => (
// // // // //             <Link
// // // // //               to={`/product/${item.productId}`}
// // // // //               key={item.productId}
// // // // //               style={{ textDecoration: 'none', color: 'inherit' }}
// // // // //             >
// // // // //               <Box
// // // // //                 sx={{
// // // // //                   flex: '0 0 auto',
// // // // //                   width: itemWidth,
// // // // //                   scrollSnapAlign: 'start',
// // // // //                   '&:hover': {
// // // // //                     transform: 'scale(1.05)',
// // // // //                     boxShadow: 3,
// // // // //                     cursor: 'pointer',
// // // // //                   },
// // // // //                 }}
// // // // //               >
// // // // //                 <Box
// // // // //                   component="img"
// // // // //                   src={
// // // // //                     item.productPicPath?.startsWith('http')
// // // // //                       ? item.productPicPath
// // // // //                       : `${BaseUrl}/file/${item.productPicPath}`
// // // // //                   }
// // // // //                   alt={item.productName}
// // // // //                   sx={{
// // // // //                     width: '100%',
// // // // //                     height: itemHeight,
// // // // //                     objectFit: 'cover',
// // // // //                     borderRadius: 2,
// // // // //                   }}
// // // // //                 />
// // // // //                 <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// // // // //                   {item.productName}
// // // // //                 </Typography>
// // // // //                 <Typography align="center" color="text.secondary">
// // // // //                   ₹{item.sellingcost}
// // // // //                 </Typography>
// // // // //               </Box>
// // // // //             </Link>
// // // // //           ))
// // // // //         ) : (
// // // // //           <Typography sx={{ pl: 2 }}>No products found</Typography>
// // // // //         )}
// // // // //       </Box>
// // // // //     </Box>
// // // // //   );
// // // // // }


// // // // import React, { useEffect, useState } from "react";
// // // // import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
// // // // import { Link } from "react-router-dom";
// // // // import { getProductsByCategoryId, getProductByProductId } from "../components/API/CustomerProductApi"; // Adjust path as needed
// // // // import { BaseUrl } from "./Baseurl"; // Adjust path as needed

// // // // export default function CategoryCarousel({ categoryId }) {
// // // //   const theme = useTheme();
// // // //   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
// // // //   const [products, setProducts] = useState([]);
// // // //   const [rawData, setRawData] = useState(null);

// // // //   const itemWidth = isSmall ? 120 : 160;
// // // //   const itemHeight = isSmall ? 100 : 140;

// // // //   useEffect(() => {
// // // //     if (!categoryId) {
// // // //       console.warn("⚠ No categoryId provided to CategoryCarousel");
// // // //       setProducts([]);
// // // //       return;
// // // //     }

// // // //     const fetchData = async () => {
// // // //       try {
// // // //         const data = await getProductsByCategoryId(categoryId);
// // // //         setRawData(data); // debug

// // // //         if (!data) {
// // // //           setProducts([]);
// // // //         } else if (Array.isArray(data)) {
// // // //           setProducts(data);
// // // //         } else {
// // // //           setProducts([data]);
// // // //         }
// // // //       } catch (err) {
// // // //         console.error("❌ Error fetching products:", err);
// // // //         setProducts([]);
// // // //       }
// // // //     };

// // // //     fetchData();
// // // //   }, [categoryId]);

// // // //   return (
// // // //     <Box>
// // // //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// // // //         Products in Category
// // // //       </Typography>

// // // //       {/* Debug output */}
// // // //       <Box sx={{ background: "#f2f2f2", p: 2, mb: 2 }}>
// // // //         <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
// // // //           Debug Data:
// // // //         </Typography>
// // // //         <pre>{JSON.stringify(rawData, null, 2)}</pre>
// // // //       </Box>

// // // //       <Box
// // // //         sx={{
// // // //           display: "flex",
// // // //           overflowX: "auto",
// // // //           px: 2,
// // // //           gap: 3,
// // // //           scrollSnapType: "x mandatory",
// // // //           "&::-webkit-scrollbar": { display: "none" },
// // // //         }}
// // // //       >
// // // //         {products.length > 0 ? (
// // // //           products.map((item) => (
// // // //             <Link
// // // //               to={`/product/${item.productId}`}
// // // //               key={item.productId}
// // // //               style={{ textDecoration: "none", color: "inherit" }}
// // // //             >
// // // //               <Box
// // // //                 sx={{
// // // //                   flex: "0 0 auto",
// // // //                   width: itemWidth,
// // // //                   scrollSnapAlign: "start",
// // // //                   "&:hover": {
// // // //                     transform: "scale(1.05)",
// // // //                     boxShadow: 3,
// // // //                     cursor: "pointer",
// // // //                   },
// // // //                 }}
// // // //               >
// // // //                 <Box
// // // //                   component="img"
// // // //                   src={
// // // //                     item.productPicPath?.startsWith("http")
// // // //                       ? item.productPicPath
// // // //                       : `${BaseUrl}/file/${item.productPicPath}`
// // // //                   }
// // // //                   alt={item.productName}
// // // //                   sx={{
// // // //                     width: "100%",
// // // //                     height: itemHeight,
// // // //                     objectFit: "cover",
// // // //                     borderRadius: 2,
// // // //                   }}
// // // //                 />
// // // //                 <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// // // //                   {item.productName}
// // // //                 </Typography>
// // // //                 <Typography align="center" color="text.secondary">
// // // //                   ₹{item.sellingcost}
// // // //                 </Typography>
// // // //               </Box>
// // // //             </Link>
// // // //           ))
// // // //         ) : (
// // // //           <Typography sx={{ pl: 2 }}>No products found</Typography>
// // // //         )}
// // // //       </Box>
// // // //     </Box>
// // // //   );
// // // // }


// // // // import React, { useEffect, useState } from "react";
// // // // import { Box, Typography, useTheme, useMediaQuery, CircularProgress } from "@mui/material";
// // // // import { Link } from "react-router-dom";
// // // // import { getProductsByCategoryId } from "../components/API/CustomerProductApi"; // Adjust path
// // // // import { BaseUrl } from "./Baseurl"; // Adjust path

// // // // export default function CategoryCarousel({ categoryId }) {
// // // //   const theme = useTheme();
// // // //   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

// // // //   const [products, setProducts] = useState([]);
// // // //   const [rawData, setRawData] = useState(null);
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState(null);

// // // //   const itemWidth = isSmall ? 120 : 160;
// // // //   const itemHeight = isSmall ? 100 : 140;

// // // //   useEffect(() => {
// // // //     if (!categoryId) {
// // // //       console.warn("⚠ No categoryId provided to CategoryCarousel");
// // // //       setProducts([]);
// // // //       return;
// // // //     }

// // // //     const fetchData = async () => {
// // // //       setLoading(true);
// // // //       setError(null);
// // // //       try {
// // // //         const data = await getProductsByCategoryId(categoryId);
// // // //         setRawData(data);

// // // //         console.log("Full API response:", data);

// // // //         // Adjust parsing here depending on your API response shape:
// // // //         // Try common wrappers like data.data or data.products
// // // //         const productsArray = data.products || data.data || data;

// // // //         if (!productsArray) {
// // // //           setProducts([]);
// // // //         } else if (Array.isArray(productsArray)) {
// // // //           setProducts(productsArray);
// // // //         } else {
// // // //           setProducts([productsArray]);
// // // //         }
// // // //       } catch (err) {
// // // //         console.error("❌ Error fetching products:", err);
// // // //         setError("Failed to load products");
// // // //         setProducts([]);
// // // //       } finally {
// // // //         setLoading(false);
// // // //       }
// // // //     };

// // // //     fetchData();
// // // //   }, [categoryId]);

// // // //   return (
// // // //     <Box>
// // // //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// // // //         Products in Category
// // // //       </Typography>

// // // //       {/* Debug output */}
// // // //       <Box
// // // //         sx={{
// // // //           background: "#f2f2f2",
// // // //           p: 2,
// // // //           mb: 2,
// // // //           fontSize: "0.8rem",
// // // //           maxHeight: 200,
// // // //           overflow: "auto",
// // // //           whiteSpace: "pre-wrap",
// // // //         }}
// // // //       >
// // // //         <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
// // // //           Debug Data:
// // // //         </Typography>
// // // //         <pre>{JSON.stringify(rawData, null, 2)}</pre>
// // // //       </Box>

// // // //       {loading ? (
// // // //         <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
// // // //           <CircularProgress />
// // // //         </Box>
// // // //       ) : error ? (
// // // //         <Typography color="error" sx={{ pl: 2 }}>
// // // //           {error}
// // // //         </Typography>
// // // //       ) : products.length === 0 ? (
// // // //         <Typography sx={{ pl: 2 }}>No products found</Typography>
// // // //       ) : (
// // // //         <Box
// // // //           sx={{
// // // //             display: "flex",
// // // //             overflowX: "auto",
// // // //             px: 2,
// // // //             gap: 3,
// // // //             scrollSnapType: "x mandatory",
// // // //             "&::-webkit-scrollbar": { display: "none" },
// // // //           }}
// // // //         >
// // // //           {products.map((item) => {
// // // //             // Defensive checks on productId
// // // //             const key = item.productId || item.id || item._id || Math.random();

// // // //             console.log("Rendering product:", item);

// // // //             return (
// // // //               <Link
// // // //                 to={`/product/${key}`}
// // // //                 key={key}
// // // //                 style={{ textDecoration: "none", color: "inherit" }}
// // // //               >
// // // //                 <Box
// // // //                   sx={{
// // // //                     flex: "0 0 auto",
// // // //                     width: itemWidth,
// // // //                     scrollSnapAlign: "start",
// // // //                     transition: "transform 0.2s ease",
// // // //                     "&:hover": {
// // // //                       transform: "scale(1.05)",
// // // //                       boxShadow: 3,
// // // //                       cursor: "pointer",
// // // //                     },
// // // //                   }}
// // // //                 >
// // // //                   <Box
// // // //                     component="img"
// // // //                     src={
// // // //                       item.productPicPath
// // // //                         ? item.productPicPath.startsWith("http")
// // // //                           ? item.productPicPath
// // // //                           : `${BaseUrl}/file/${item.productPicPath}`
// // // //                         : "https://via.placeholder.com/160x140?text=No+Image"
// // // //                     }
// // // //                     alt={item.productName || "Product Image"}
// // // //                     sx={{
// // // //                       width: "100%",
// // // //                       height: itemHeight,
// // // //                       objectFit: "cover",
// // // //                       borderRadius: 2,
// // // //                     }}
// // // //                   />
// // // //                   <Typography align="center" sx={{ mt: 1, fontWeight: 600 }} noWrap>
// // // //                     {item.productName || "Unnamed Product"}
// // // //                   </Typography>
// // // //                   <Typography align="center" color="text.secondary">
// // // //                     ₹{item.sellingcost ?? "N/A"}
// // // //                   </Typography>
// // // //                 </Box>
// // // //               </Link>
// // // //             );
// // // //           })}
// // // //         </Box>
// // // //       )}
// // // //     </Box>
// // // //   );
// // // // }

// // // import React, { useEffect, useState } from "react";
// // // import {
// // //   Box,
// // //   Typography,
// // //   useTheme,
// // //   useMediaQuery,
// // //   Card,
// // //   CardContent,
// // //   CardMedia,
// // // } from "@mui/material";
// // // import { Link } from "react-router-dom";
// // // import { getProductsByCategoryId } from "../components/API/CustomerProductApi";
// // // import { BaseUrl } from "../components/Baseurl";

// // // export default function CategoryCarousel({ categoryId }) {
// // //   const [products, setProducts] = useState([]);
// // //   const theme = useTheme();
// // //   const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

// // //   useEffect(() => {
// // //     if (!categoryId) return;

// // //     const fetchProducts = async () => {
// // //       try {
// // //         const data = await getProductsByCategoryId(categoryId);
// // //         console.log("Full API response:", data);

// // //         // Adjust this according to your API response structure
// // //         let productsArray = [];
// // //         if (Array.isArray(data)) {
// // //           productsArray = data;
// // //         } else if (Array.isArray(data.products)) {
// // //           productsArray = data.products;
// // //         } else if (Array.isArray(data.data)) {
// // //           productsArray = data.data;
// // //         } else if (Array.isArray(data.content)) {
// // //           productsArray = data.content;
// // //         } else if (Array.isArray(data.data?.content)) {
// // //           productsArray = data.data.content;
// // //         }

// // //         setProducts(productsArray);
// // //       } catch (error) {
// // //         console.error("Error loading products:", error);
// // //         setProducts([]);
// // //       }
// // //     };

// // //     fetchProducts();
// // //   }, [categoryId]);

// // //   return (
// // //     <Box sx={{ p: 2 }}>
// // //       <Typography variant="h5" gutterBottom>
// // //         Products in Selected Category
// // //       </Typography>

// // //       {products.length === 0 ? (
// // //         <Typography>No products found</Typography>
// // //       ) : (
// // //         <Box
// // //           sx={{
// // //             display: "flex",
// // //             overflowX: "auto",
// // //             gap: 2,
// // //           }}
// // //         >
// // //           {products.map((product) => (
// // //             <Card
// // //               key={product.productId}
// // //               sx={{
// // //                 minWidth: isSmallScreen ? 200 : 250,
// // //                 flex: "0 0 auto",
// // //                 boxShadow: 3,
// // //               }}
// // //             >
// // //               <CardMedia
// // //                 component="img"
// // //                 height="140"
// // //                 image={product.productPicPath}
// // //                 alt={product.productName}
// // //                 onError={(e) => {
// // //                   e.target.src =
// // //                     "https://via.placeholder.com/150?text=No+Image";
// // //                 }}
// // //               />
// // //               <CardContent>
// // //                 <Typography variant="h6">{product.productName}</Typography>
// // //                 <Typography variant="body2" color="text.secondary">
// // //                   ₹{product.sellingcost}
// // //                 </Typography>
// // //                 <Link to={`/product/${product.productId}`}>View Details</Link>
// // //               </CardContent>
// // //             </Card>
// // //           ))}
// // //         </Box>
// // //       )}
// // //     </Box>
// // //   );
// // // }


// //working code for product Id
// // import React, { useEffect, useState } from 'react';
// // import {
// //   Box,
// //   Typography,
// //   useTheme,
// //   useMediaQuery,
// // } from '@mui/material';
// // import { Link } from 'react-router-dom';
// // import { getProductByProductId } from '../components/API/CustomerProductApi';

// // export default function CategoryCarousel() {
// //   const theme = useTheme();
// //   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
// //   const [products, setProducts] = useState([]);

// //   const itemWidth = isSmall ? 120 : 160;
// //   const itemHeight = isSmall ? 100 : 140;

// //   useEffect(() => {
// //     // Example: Fetch multiple products by their IDs
// //     const productIds = [1];
// //     Promise.all(productIds.map((id) => getProductByProductId(id)))
// //       .then((data) => {
// //         setProducts(data); // data will be an array of product objects
// //       })
// //       .catch((err) => {
// //         console.error('Error fetching products:', err);
// //       });
// //   }, []);

// //   return (
// //     <Box>
// //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// //         Beauty, Food, Toys & more
// //       </Typography>

// //       <Box
// //         sx={{
// //           display: 'flex',
// //           overflowX: 'auto',
// //           px: 2,
// //           gap: 6,
// //           scrollSnapType: 'x mandatory',
// //           '&::-webkit-scrollbar': { display: 'none' },
// //         }}
// //       >
// //         {products.map((item) => (
// //           <Link
// //             to={`/product/${item.productId}`}
// //             key={item.productId}
// //             style={{ textDecoration: 'none', color: 'inherit' }}
// //           >
// //             <Box
// //               sx={{
// //                 flex: '0 0 auto',
// //                 width: itemWidth,
// //                 scrollSnapAlign: 'start',
// //                 '&:hover': {
// //                   transform: 'scale(1.05)',
// //                   boxShadow: 3,
// //                   cursor: 'pointer',
// //                 },
// //               }}
// //             >
// //               <Box
// //                 component="img"
// //                 src={item.productPicPath}
// //                 alt={item.productName}
// //                 sx={{
// //                   width: '100%',
// //                   height: itemHeight,
// //                   objectFit: 'cover',
// //                   borderRadius: 2,
// //                 }}
// //               />
// //               <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// //                 {item.productName}
// //               </Typography>
// //               <Typography align="center" color="text.secondary">
// //                 ₹{item.sellingcost}
// //               </Typography>
// //             </Box>
// //           </Link>
// //         ))}
// //       </Box>
// //     </Box>
// //   );
// // }

// //working code category
// // import React, { useEffect, useState } from "react";
// // import {
// //   Box,
// //   Typography,
// //   useTheme,
// //   useMediaQuery,
// // } from "@mui/material";
// // import { Link } from "react-router-dom";
// // import { getProductsByCategoryId } from "../components/API/CustomerProductApi";

// // export default function CategoryCarousel({ categoryId }) {
// //   const theme = useTheme();
// //   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
// //   const [products, setProducts] = useState([]);

// //   const itemWidth = isSmall ? 120 : 160;
// //   const itemHeight = isSmall ? 100 : 140;

// //   useEffect(() => {
// //     if (!categoryId) return;

// //     getProductsByCategoryId(categoryId)
// //       .then((data) => {
// //         setProducts(Array.isArray(data) ? data : []);
// //       })
// //       .catch((err) => {
// //         console.error("Error fetching products:", err);
// //       });
// //   }, [categoryId]);

// //   return (
// //     <Box>
// //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// //         Products in Category {categoryId}
// //       </Typography>

// //       <Box
// //         sx={{
// //           display: "flex",
// //           overflowX: "auto",
// //           px: 2,
// //           gap: 6,
// //           scrollSnapType: "x mandatory",
// //           "&::-webkit-scrollbar": { display: "none" },
// //         }}
// //       >
// //         {products.length > 0 ? (
// //           products.map((item) => (
// //             <Link
// //               to={`/product/${item.productId}`}
// //               key={item.productId}
// //               style={{ textDecoration: "none", color: "inherit" }}
// //             >
// //               <Box
// //                 sx={{
// //                   flex: "0 0 auto",
// //                   width: itemWidth,
// //                   scrollSnapAlign: "start",
// //                   "&:hover": {
// //                     transform: "scale(1.05)",
// //                     boxShadow: 3,
// //                     cursor: "pointer",
// //                   },
// //                 }}
// //               >
// //                 <Box
// //                   component="img"
// //                   src={item.productPicPath}
// //                   alt={item.productName}
// //                   sx={{
// //                     width: "100%",
// //                     height: itemHeight,
// //                     objectFit: "cover",
// //                     borderRadius: 2,
// //                   }}
// //                 />
// //                 <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// //                   {item.productName}
// //                 </Typography>
// //                 <Typography align="center" color="text.secondary">
// //                   ₹{item.sellingcost}
// //                 </Typography>
// //               </Box>
// //             </Link>
// //           ))
// //         ) : (
// //           <Typography sx={{ px: 2 }}>No products found</Typography>
// //         )}
// //       </Box>
// //     </Box>
// //   );
// // }

// // import React, { useEffect, useState } from "react";
// // import { Box, Typography } from "@mui/material";
// // import { Link } from "react-router-dom";
// // import { getProductsByCategoryId } from "../components/API/CustomerProductApi";
// // import { BaseUrl } from "../components/Baseurl";

// // export default function CategoryCarousel10() {
// //   const [products, setProducts] = useState([]);

// //   useEffect(() => {
// //     getProductsByCategoryId(10) // hardcoded categoryId = 10
// //       .then((data) => setProducts(data))
// //       .catch((err) => console.error(err));
// //   }, []);

// //   return (
// //     <Box>
// //       <Typography variant="h6">Category 10 Products</Typography>
// //       <Box display="flex" gap={2} overflow="auto">
// //         {products.length > 0 ? (
// //           products.map((product) => (
// //             <Box
// //               key={product.productId}
// //               component={Link}
// //               to={`/product/${product.productId}`}
// //               sx={{
// //                 minWidth: 200,
// //                 border: "1px solid #ccc",
// //                 borderRadius: 2,
// //                 padding: 1,
// //                 textAlign: "center",
// //               }}
// //             >
// //               <img
// //                 src={`${BaseUrl}/productimages/${product.imageName}`}
// //                 alt={product.productName}
// //                 style={{ width: "100%", height: 150, objectFit: "cover" }}
// //               />
// //               <Typography>{product.productName}</Typography>
// //               <Typography>₹{product.price}</Typography>
// //             </Box>
// //           ))
// //         ) : (
// //           <Typography>No products found.</Typography>
// //         )}
// //       </Box>
// //     </Box>
// //   );
// // }

// // import React, { useEffect, useState } from "react";
// // import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
// // import { Link } from "react-router-dom";
// // import { getProductsByCategoryId } from "../components/API/CustomerProductApi";

// // export default function CategoryCarousel10() {
// //   const theme = useTheme();
// //   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
// //   const [products, setProducts] = useState([]);

// //   const itemWidth = isSmall ? 120 : 160;
// //   const itemHeight = isSmall ? 100 : 140;

// //   useEffect(() => {
// //     getProductsByCategoryId(10) // fixed category ID = 10
// //       .then((data) => {
// //         setProducts(Array.isArray(data) ? data : []);
// //       })
// //       .catch((err) => {
// //         console.error("Error fetching products:", err);
// //       });
// //   }, []);

// //   return (
// //     <Box>
// //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// //         Category 10 - Best Electronics
// //       </Typography>

// //       <Box
// //         sx={{
// //           display: "flex",
// //           overflowX: "auto",
// //           px: 2,
// //           gap: 6,
// //           scrollSnapType: "x mandatory",
// //           "&::-webkit-scrollbar": { display: "none" },
// //         }}
// //       >
// //         {products.length > 0 ? (
// //           products.map((item) => (
// //             <Link
// //               to={`/product/${item.productId}`}
// //               key={item.productId}
// //               style={{ textDecoration: "none", color: "inherit" }}
// //             >
// //               <Box
// //                 sx={{
// //                   flex: "0 0 auto",
// //                   width: itemWidth,
// //                   scrollSnapAlign: "start",
// //                   "&:hover": {
// //                     transform: "scale(1.05)",
// //                     boxShadow: 3,
// //                     cursor: "pointer",
// //                   },
// //                 }}
// //               >
// //                 <Box
// //                   component="img"
// //                   src={item.productPicPath}
// //                   alt={item.productName}
// //                   sx={{
// //                     width: "100%",
// //                     height: itemHeight,
// //                     objectFit: "cover",
// //                     borderRadius: 2,
// //                   }}
// //                 />
// //                 <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
// //                   {item.productName}
// //                 </Typography>
// //                 <Typography align="center" color="text.secondary">
// //                   ₹{item.sellingcost}
// //                 </Typography>
// //               </Box>
// //             </Link>
// //           ))
// //         ) : (
// //           <Typography sx={{ px: 2 }}>No products found</Typography>
// //         )}
// //       </Box>
// //     </Box>
// //   );
// // }

// // import React, { useEffect, useState } from "react";
// // import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
// // import { Link } from "react-router-dom";
// // import { getProductsByCategoryId } from "../components/API/CustomerProductApi";

// // export default function CategoryCarousel10() {
// //   const theme = useTheme();
// //   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
// //   const [products, setProducts] = useState([]);

// //   useEffect(() => {
// //     getProductsByCategoryId(10) // fixed category ID = 10
// //       .then((data) => {
// //         setProducts(Array.isArray(data) ? data : []);
// //       })
// //       .catch((err) => {
// //         console.error("Error fetching products:", err);
// //       });
// //   }, []);

// //   // ✅ fixed card + image sizes (different for mobile vs desktop)
// //   const cardWidth = isSmall ? 160 : 200;
// //   const cardHeight = isSmall ? 240 : 280;
// //   const imageHeight = isSmall ? 140 : 180;

// //   return (
// //     <Box>
// //       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
// //         Category 10 - Best Electronics
// //       </Typography>

// //       <Box
// //         sx={{
// //           display: "flex",
// //           overflowX: "auto",
// //           px: 2,
// //           gap: 3,
// //           scrollSnapType: "x mandatory",
// //           "&::-webkit-scrollbar": { display: "none" },
// //         }}
// //       >
// //         {products.length > 0 ? (
// //           products.map((item) => (
// //             <Link
// //               to={`/product/${item.productId}`}
// //               key={item.productId}
// //               style={{ textDecoration: "none", color: "inherit" }}
// //             >
// //               <Box
// //                 sx={{
// //                   flex: "0 0 auto",
// //                   width: cardWidth,
// //                   height: cardHeight, // ✅ fixed card height
// //                   scrollSnapAlign: "start",
// //                   borderRadius: 2,
// //                   bgcolor: "background.paper",
// //                   boxShadow: 1,
// //                   p: 1,
// //                   display: "flex",
// //                   flexDirection: "column",
// //                   justifyContent: "flex-start",
// //                   alignItems: "center",
// //                   "&:hover": {
// //                     transform: "scale(1.05)",
// //                     boxShadow: 4,
// //                     cursor: "pointer",
// //                   },
// //                 }}
// //               >
// //                 {/* Fixed image */}
// //                 <Box
// //                   component="img"
// //                   src={item.productPicPath}
// //                   alt={item.productName}
// //                   sx={{
// //                     width: "100%",
// //                     height: imageHeight, // ✅ fixed image height
// //                     objectFit: "cover",
// //                     borderRadius: 2,
// //                   }}
// //                 />

// //                 <Typography
// //                   align="center"
// //                   sx={{
// //                     mt: 1,
// //                     fontWeight: 600,
// //                     fontSize: isSmall ? 12 : 14,
// //                     whiteSpace: "nowrap",
// //                     overflow: "hidden",
// //                     textOverflow: "ellipsis",
// //                     maxWidth: "100%",
// //                   }}
// //                 >
// //                   {item.productName}
// //                 </Typography>

// //                 <Typography
// //                   align="center"
// //                   color="text.secondary"
// //                   sx={{ fontSize: isSmall ? 12 : 13 }}
// //                 >
// //                   ₹{item.sellingcost}
// //                 </Typography>
// //               </Box>
// //             </Link>
// //           ))
// //         ) : (
// //           <Typography sx={{ px: 2 }}>No products found</Typography>
// //         )}
// //       </Box>
// //     </Box>
// //   );
// // }
// import React, { useEffect, useState } from "react";
// import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
// import { Link } from "react-router-dom";
// import { getProductsByCategoryId } from "../components/API/CustomerProductApi";

// export default function CategoryCarousel10() {
//   const theme = useTheme();
//   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     getProductsByCategoryId(10) // fixed category ID = 10
//       .then((data) => {
//         setProducts(Array.isArray(data) ? data : []);
//       })
//       .catch((err) => {
//         console.error("Error fetching products:", err);
//       });
//   }, []);

//   // ✅ fixed card + image sizes (different for mobile vs desktop)
//   const cardWidth = isSmall ? 160 : 200;
//   const cardHeight = isSmall ? 230 : 260;
//   const imageHeight = isSmall ? 110 : 150; // smaller so full image shows

//   return (
//     <Box>
//       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
//         Category 10 - Best Electronics
//       </Typography>

//       <Box
//         sx={{
//           display: "flex",
//           overflowX: "auto",
//           px: 2,
//           gap: 3,
//           scrollSnapType: "x mandatory",
//           "&::-webkit-scrollbar": { display: "none" },
//         }}
//       >
//         {products.length > 0 ? (
//           products.map((item) => (
//             <Link
//               to={`/product/${item.productId}`}
//               key={item.productId}
//               style={{ textDecoration: "none", color: "inherit" }}
//             >
//               <Box
//                 sx={{
//                   flex: "0 0 auto",
//                   width: cardWidth,
//                   height: cardHeight,
//                   scrollSnapAlign: "start",
//                   borderRadius: 2,
//                   bgcolor: "background.paper",
//                   boxShadow: 1,
//                   p: 1,
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   "&:hover": {
//                     transform: "scale(1.05)",
//                     boxShadow: 4,
//                     cursor: "pointer",
//                   },
//                 }}
//               >
//                 {/* Image container */}
//                 <Box
//                   sx={{
//                     width: "100%",
//                     height: imageHeight,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     overflow: "hidden",
//                   }}
//                 >
//                   <Box
//                     component="img"
//                     src={item.productPicPath}
//                     alt={item.productName}
//                     sx={{
//                       maxWidth: "100%",
//                       maxHeight: "100%",
//                       objectFit: "contain", // ✅ show full image
//                     }}
//                   />
//                 </Box>

//                 {/* Product Name */}
//                 <Typography
//                   align="center"
//                   sx={{
//                     mt: 1,
//                     fontWeight: 600,
//                     fontSize: isSmall ? 12 : 14,
//                     whiteSpace: "nowrap",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                     maxWidth: "100%",
//                   }}
//                 >
//                   {item.productName}
//                 </Typography>

//                 {/* Price */}
//                 <Typography
//                   align="center"
//                   color="text.secondary"
//                   sx={{ fontSize: isSmall ? 12 : 13 }}
//                 >
//                   ₹{item.sellingcost}
//                 </Typography>
//               </Box>
//             </Link>
//           ))
//         ) : (
//           <Typography sx={{ px: 2 }}>No products found</Typography>
//         )}
//       </Box>
//     </Box>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
// import { Link } from "react-router-dom";
// import { getProductsByCategoryId } from "../components/API/CustomerProductApi";

// export default function CategoryCarousel10() {
//   const theme = useTheme();
//   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     getProductsByCategoryId(10) // fixed category ID = 10
//       .then((data) => {
//         setProducts(Array.isArray(data) ? data : []);
//       })
//       .catch((err) => {
//         console.error("Error fetching products:", err);
//       });
//   }, []);

//   // ✅ smaller card + image sizes
//   const cardWidth = isSmall ? 140 : 170;
//   const cardHeight = isSmall ? 140 : 220;
//   const imageHeight = isSmall ? 90 : 120;

//   return (
//     <Box>
//       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
//       Best Electronics
//       </Typography>

//       <Box
//         sx={{
//           display: "flex",
//           overflowX: "auto",
//           px: 2,
//           gap: 4,
//           scrollSnapType: "x mandatory",
//           "&::-webkit-scrollbar": { display: "none" },
//         }}
//       >
//         {products.length > 0 ? (
//           products.map((item) => (
//             <Link
//               to={`/product/${item.productId}`}
//               key={item.productId}
//               style={{ textDecoration: "none", color: "inherit" }}
//             >
//               <Box
//                 sx={{
//                   flex: "0 0 auto",
//                   width: cardWidth,
//                   height: cardHeight,
//                   scrollSnapAlign: "start",
//                   borderRadius: 2,
//                   bgcolor: "background.paper",
//                   boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
//                   p: 1,
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   transition: "transform 0.2s, box-shadow 0.2s",
//                   "&:hover": {
//                     transform: "scale(1.07)", // ✅ little pop effect
//                     boxShadow: "0px 6px 20px rgba(0,0,0,0.25)",
//                     cursor: "pointer",
//                   },
//                   "&:active": {
//                     transform: "scale(0.95)", // ✅ shrink slightly when clicked
//                     boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
//                   },
//                 }}
//               >
//                 {/* Image container */}
//                 <Box
//                   sx={{
//                     width: "100%",
//                     height: imageHeight,
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     overflow: "hidden",
//                   }}
//                 >
//                   <Box
//                     component="img"
//                     src={item.productPicPath}
//                     alt={item.productName}
//                     sx={{
//                       maxWidth: "100%",
//                       maxHeight: "100%",
//                       objectFit: "contain", // ✅ full image, no crop
//                     }}
//                   />
//                 </Box>

//                 {/* Product Name */}
//                 <Typography
//                   align="center"
//                   sx={{
//                     mt: 1,
//                     fontWeight: 600,
//                     fontSize: isSmall ? 11 : 13,
//                     whiteSpace: "nowrap",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                     maxWidth: "100%",
//                   }}
//                 >
//                   {item.productName}
//                 </Typography>

//                 {/* Price */}
//                 <Typography
//                   align="center"
//                   color="text.secondary"
//                   sx={{ fontSize: isSmall ? 11 : 12 }}
//                 >
//                   ₹{item.sellingcost}
//                 </Typography>
//               </Box>
//             </Link>
//           ))
//         ) : (
//           <Typography sx={{ px: 2 }}>No products found</Typography>
//         )}
//       </Box>
//     </Box>
//   );
// }

import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import { Link } from "react-router-dom";
import { getProductsByCategoryId } from "./API/CustomerProductApi";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { BaseUrl } from "./Baseurl";

export default function CategoryCarousel({ categoryId = 15}) {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const [products, setProducts] = useState([]);
  const scrollRef = useRef(null);

  // dynamic sizes for responsive design
  const cardWidth = isSmall ? 140 : 170;
  const cardHeight = isSmall ? 140 : 220;
  const imageHeight = isSmall ? 90 : 120;
  const gap = 32; // gap: 4 → 4 * 8px = 32px

  const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

  useEffect(() => {
    getProductsByCategoryId(categoryId)
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  }, [categoryId]);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -(cardWidth + gap),
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: cardWidth + gap,
        behavior: "smooth",
      });
    }
  };

  return (
    <Box sx={{ position: "relative", my: 4 }}>
      {/* <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
      Groceries
      </Typography> */}
<Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          pl: 1,
          pr: 2,
        }}
      >
        <Typography variant="h6">Groceries</Typography>
        <Link
          to={`/category/${categoryId}`}
          style={{
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 500,
            color: theme.palette.primary.main,
          }}
        >
          More
        </Link>
      </Box>

      {/* Left Button */}
      <IconButton
        onClick={scrollLeft}
        sx={{
          position: "absolute",
          top: "50%",
          left: 0,
          transform: "translateY(-50%)",
          bgcolor: "white",
          boxShadow: 2,
          zIndex: 2,
          "&:hover": { bgcolor: "grey.200" },
        }}
      >
        <ChevronLeft />
      </IconButton>

      {/* Right Button */}
      <IconButton
        onClick={scrollRight}
        sx={{
          position: "absolute",
          top: "50%",
          right: 0,
          transform: "translateY(-50%)",
          bgcolor: "white",
          boxShadow: 2,
          zIndex: 2,
          "&:hover": { bgcolor: "grey.200" },
        }}
      >
        <ChevronRight />
      </IconButton>

      {/* Scrollable Product List */}
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          overflowX: "hidden",
          px: 6, // prevent arrows overlapping items
          gap: 4,
          scrollSnapType: "x mandatory",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {products.length > 0 ? (
          products.map((item) => {
            const imageUrl = `${imageBaseUrl}${encodeURIComponent(
              item.productPicPath
            )}`;
            return (
              <Link
                to={`/product/${item.productId}`}
                key={item.productId}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Box
                  sx={{
                    flex: "0 0 auto",
                    width: cardWidth,
                    height: cardHeight,
                    scrollSnapAlign: "start",
                    borderRadius: 2,
                    bgcolor: "background.paper",
                    boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
                    p: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": {
                      transform: "scale(1.07)",
                      boxShadow: "0px 6px 20px rgba(0,0,0,0.25)",
                      cursor: "pointer",
                    },
                    "&:active": {
                      transform: "scale(0.95)",
                      boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  {/* Product Image */}
                  <Box
                    sx={{
                      width: "100%",
                      height: imageHeight,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      component="img"
                      src={imageUrl}
                      alt={item.productName}
                      sx={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  {/* Product Name */}
                  <Typography
                    align="center"
                    sx={{
                      mt: 1,
                      fontWeight: 600,
                      fontSize: isSmall ? 11 : 13,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "100%",
                    }}
                  >
                    {item.productName}
                  </Typography>

                  {/* Price */}
                  {/* <Typography
                    align="center"
                    color="text.secondary"
                    sx={{ fontSize: isSmall ? 11 : 12 }}
                  >
                    ₹{item.productMrp}
                    ₹{item.sellingcost}
                     ₹{item.discount}% off
                  </Typography> */}
                  {/* Price Section */}
<Box
  sx={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 0.8, // small gap between items
    mt: 0.5,
  }}
>
  {/* Offer Price */}
  <Typography
    sx={{
      fontSize: isSmall ? 12 : 14,
      fontWeight: 600,
      color: "black",
    }}
  >
    ₹{item.sellingcost}
  </Typography>
  
  {/* MRP (scratched) */}
  <Typography
    sx={{
      fontSize: isSmall ? 10 : 12,
      textDecoration: "line-through",
      color: "text.disabled",
    }}
  >
    ₹{item.productMrp}
  </Typography>

  

  {/* Discount */}
  {item.discount && (
    <Typography
      sx={{
        fontSize: isSmall ? 10 : 12,
        fontWeight: 500,
        color: "success.main",
      }}
    >
      {item.discount}% off
    </Typography>
  )}
</Box>

                </Box>
              </Link>
            );
          })
        ) : (
          <Typography sx={{ px: 2 }}>No products found</Typography>
        )}
      </Box>
    </Box>
  );
}

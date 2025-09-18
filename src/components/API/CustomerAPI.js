
// CustomerAPI.js
import axios from 'axios';
import { BaseUrl } from '../Baseurl';

export const getCustomerCarouselItems = async () => {
  try {
    const res = await axios.get(`${BaseUrl}/advertisement/v1/queryAllAdvertisement`);
    return res;
  } catch (err) {
    console.error("API error:", err);
    return { data: [] };
  }
};

//workingApi for product based on Id

// export const getProductByProductId = async (productId) => {
//   try {
//     const response = await fetch(`${BaseUrl}/product/v1/getProductByProductId/{productId}?productId=6`);
//     if (!response.ok) {
//       throw new Error(`Error fetching product with ID ${productId}: ${response.statusText}`);
//     }
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.error(`Error in getProductByProductId for ID ${productId}:`, error);
//     throw error; // Re-throw the error to be handled by the component
//   }
// };

//working code for product Id
// import React, { useEffect, useState } from 'react';
// import {
//   Box,
//   Typography,
//   useTheme,
//   useMediaQuery,
// } from '@mui/material';
// import { Link } from 'react-router-dom';
// import { getProductByProductId } from '../components/API/CustomerProductApi';

// export default function CategoryCarousel() {
//   const theme = useTheme();
//   const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
//   const [products, setProducts] = useState([]);

//   const itemWidth = isSmall ? 120 : 160;
//   const itemHeight = isSmall ? 100 : 140;

//   useEffect(() => {
//     // Example: Fetch multiple products by their IDs
//     const productIds = [1];
//     Promise.all(productIds.map((id) => getProductByProductId(id)))
//       .then((data) => {
//         setProducts(data); // data will be an array of product objects
//       })
//       .catch((err) => {
//         console.error('Error fetching products:', err);
//       });
//   }, []);

//   return (
//     <Box>
//       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
//         Beauty, Food, Toys & more
//       </Typography>

//       <Box
//         sx={{
//           display: 'flex',
//           overflowX: 'auto',
//           px: 2,
//           gap: 6,
//           scrollSnapType: 'x mandatory',
//           '&::-webkit-scrollbar': { display: 'none' },
//         }}
//       >
//         {products.map((item) => (
//           <Link
//             to={`/product/${item.productId}`}
//             key={item.productId}
//             style={{ textDecoration: 'none', color: 'inherit' }}
//           >
//             <Box
//               sx={{
//                 flex: '0 0 auto',
//                 width: itemWidth,
//                 scrollSnapAlign: 'start',
//                 '&:hover': {
//                   transform: 'scale(1.05)',
//                   boxShadow: 3,
//                   cursor: 'pointer',
//                 },
//               }}
//             >
//               <Box
//                 component="img"
//                 src={item.productPicPath}
//                 alt={item.productName}
//                 sx={{
//                   width: '100%',
//                   height: itemHeight,
//                   objectFit: 'cover',
//                   borderRadius: 2,
//                 }}
//               />
//               <Typography align="center" sx={{ mt: 1, fontWeight: 600 }}>
//                 {item.productName}
//               </Typography>
//               <Typography align="center" color="text.secondary">
//                 ₹{item.sellingcost}
//               </Typography>
//             </Box>
//           </Link>
//         ))}
//       </Box>
//     </Box>
//   );
// }

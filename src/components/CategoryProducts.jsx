// // // import React, { useEffect, useState } from "react";
// // // import { Box, Grid, Typography } from "@mui/material";
// // // import { useParams, Link } from "react-router-dom";
// // // import { getProductsByCategoryId } from "./API/CustomerProductApi";
// // // import { BaseUrl } from "./Baseurl";

// // // export default function CategoryProducts() {
// // //   const { id } = useParams(); // categoryId from route
// // //   const [products, setProducts] = useState([]);
// // //   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

// // //   useEffect(() => {
// // //     getProductsByCategoryId(id)
// // //       .then((data) => setProducts(Array.isArray(data) ? data : []))
// // //       .catch((err) => console.error("Error fetching products:", err));
// // //   }, [id]);

// // //   return (
// // //     <Box sx={{ p: 2 }}>
// // //       <Typography variant="h6" sx={{ mb: 2 }}>
// // //         All Products
// // //       </Typography>
// // //       <Grid container spacing={2}>
// // //         {products.length > 0 ? (
// // //           products.map((item) => {
// // //             const imageUrl = `${imageBaseUrl}${encodeURIComponent(item.productPicPath)}`;
// // //             return (
// // //               <Grid item xs={6} sm={4} md={3} key={item.productId}>
// // //                 <Link
// // //                   to={`/product/${item.productId}`}
// // //                   style={{ textDecoration: "none", color: "inherit" }}
// // //                 >
// // //                   <Box
// // //                     sx={{
// // //                       borderRadius: 2,
// // //                       boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
// // //                       p: 2,
// // //                       textAlign: "center",
// // //                       "&:hover": {
// // //                         boxShadow: "0px 6px 20px rgba(0,0,0,0.25)",
// // //                       },
// // //                     }}
// // //                   >
// // //                     <Box
// // //                       component="img"
// // //                       src={imageUrl}
// // //                       alt={item.productName}
// // //                       sx={{ maxWidth: "100%", height: 150, objectFit: "contain" }}
// // //                     />
// // //                     <Typography
// // //                       sx={{
// // //                         mt: 1,
// // //                         fontWeight: 600,
// // //                         fontSize: 13,
// // //                         overflow: "hidden",
// // //                         textOverflow: "ellipsis",
// // //                         whiteSpace: "nowrap",
// // //                       }}
// // //                     >
// // //                       {item.productName}
// // //                     </Typography>
// // //                     <Typography color="text.secondary">₹{item.sellingcost}</Typography>
// // //                   </Box>
// // //                 </Link>
// // //               </Grid>
// // //             );
// // //           })
// // //         ) : (
// // //           <Typography>No products found</Typography>
// // //         )}
// // //       </Grid>
// // //     </Box>
// // //   );
// // // }

// // import React, { useEffect, useState } from "react";
// // import {
// //   Box,
// //   Grid,
// //   Typography,
// //   Rating,
// //   Chip,
// // } from "@mui/material";
// // import { useParams, Link } from "react-router-dom";
// // import { getProductsByCategoryId } from "./API/CustomerProductApi";
// // import { BaseUrl } from "./Baseurl";

// // export default function CategoryProducts() {
// //   const { id } = useParams(); // categoryId from route
// //   const [products, setProducts] = useState([]);
// //   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

// //   useEffect(() => {
// //     getProductsByCategoryId(id)
// //       .then((data) => setProducts(Array.isArray(data) ? data : []))
// //       .catch((err) => console.error("Error fetching products:", err));
// //   }, [id]);

// //   return (
// //     <Box sx={{ p: 2 }}>
// //       <Typography variant="h6" sx={{ mb: 2 }}>
// //         All Products
// //       </Typography>
// //       <Grid container spacing={2}>
// //         {products.length > 0 ? (
// //           products.map((item) => {
// //             const imageUrl = `${imageBaseUrl}${encodeURIComponent(
// //               item.productPicPath
// //             )}`;
// //             return (
// //               <Grid item xs={12} sm={6} md={3} key={item.productId}>
// //                 <Link
// //                   to={`/product/${item.productId}`}
// //                   style={{ textDecoration: "none", color: "inherit" }}
// //                 >
// //                   <Box
// //                     sx={{
// //                       border: "1px solid #e0e0e0",
// //                       borderRadius: 2,
// //                       overflow: "hidden",
// //                       transition: "all 0.3s ease",
// //                       "&:hover": {
// //                         boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
// //                         transform: "scale(1.02)",
// //                       },
// //                       bgcolor: "#fff",
// //                     }}
// //                   >
// //                     {/* Product Image */}
// //                     <Box
// //                       component="img"
// //                       src={imageUrl}
// //                       alt={item.productName}
// //                       sx={{
// //                         width: "100%",
// //                         height: 180,
// //                         objectFit: "contain",
// //                         bgcolor: "#fafafa",
// //                       }}
// //                     />

// //                     {/* Product Info */}
// //                     <Box sx={{ p: 2 }}>
// //                       <Typography
// //                         sx={{
// //                           fontWeight: 600,
// //                           fontSize: 14,
// //                           overflow: "hidden",
// //                           textOverflow: "ellipsis",
// //                           whiteSpace: "nowrap",
// //                         }}
// //                       >
// //                         {item.productName}
// //                       </Typography>

// //                       {/* Rating */}
// //                       <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
// //                         <Chip
// //                           label={`${item.rating || 4} ★`}
// //                           size="small"
// //                           sx={{
// //                             bgcolor: "#388e3c",
// //                             color: "#fff",
// //                             fontSize: 12,
// //                             height: 20,
// //                           }}
// //                         />
// //                         <Typography
// //                           variant="body2"
// //                           color="text.secondary"
// //                           sx={{ ml: 0.5 }}
// //                         >
// //                           ({item.reviews || "500+"})
// //                         </Typography>
// //                       </Box>

// //                       {/* Price & Discount */}
// //                       <Box sx={{ mt: 1, display: "flex", alignItems: "center", gap: 1 }}>
// //                         <Typography sx={{ fontWeight: 600, fontSize: 15 }}>
// //                           ₹{item.sellingcost}
// //                         </Typography>
// //                         <Typography
// //                           sx={{
// //                             textDecoration: "line-through",
// //                             color: "text.secondary",
// //                             fontSize: 13,
// //                           }}
// //                         >
// //                           ₹{item.mrp || item.sellingcost + 2000}
// //                         </Typography>
// //                         <Typography sx={{ color: "green", fontSize: 13 }}>
// //                           {item.discount || "40% off"}
// //                         </Typography>
// //                       </Box>

// //                       {/* Offer Label */}
// //                       <Typography
// //                         sx={{ mt: 0.5, fontSize: 12, color: "#388e3c", fontWeight: 500 }}
// //                       >
// //                         Bank Offer
// //                       </Typography>
// //                     </Box>
// //                   </Box>
// //                 </Link>
// //               </Grid>
// //             );
// //           })
// //         ) : (
// //           <Typography>No products found</Typography>
// //         )}
// //       </Grid>
// //     </Box>
// //   );
// // }

// import React, { useEffect, useState } from "react";
// import { Box, Grid, Typography, Chip } from "@mui/material";
// import { useParams, Link } from "react-router-dom";
// import { getProductsByCategoryId } from "./API/CustomerProductApi";
// import { BaseUrl } from "./Baseurl";

// export default function CategoryProducts() {
//   const { id } = useParams(); // categoryId from route
//   const [products, setProducts] = useState([]);
//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

//   useEffect(() => {
//     getProductsByCategoryId(id)
//       .then((data) => setProducts(Array.isArray(data) ? data : []))
//       .catch((err) => console.error("Error fetching products:", err));
//   }, [id]);

//   return (
//     <Box sx={{ p: 2 }}>
//       <Typography variant="h6" sx={{ mb: 2 }}>
//         All Products
//       </Typography>
//       <Grid container spacing={2}>
//         {products.length > 0 ? (
//           products.map((item) => {
//             const imageUrl = `${imageBaseUrl}${encodeURIComponent(
//               item.productPicPath
//             )}`;
//             return (
//               <Grid item xs={12} sm={6} md={3} key={item.productId}>
//                 <Link
//                   to={`/product/${item.productId}`}
//                   style={{ textDecoration: "none", color: "inherit" }}
//                 >
//                   <Box
//                     sx={{
//                       border: "1px solid #e0e0e0",
//                       borderRadius: 2,
//                       overflow: "hidden",
//                       transition: "all 0.3s ease",
//                       "&:hover": {
//                         boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
//                         transform: "scale(1.02)",
//                       },
//                       bgcolor: "#fff",
//                       height: 360, // 🔹 same height for all cards
//                       display: "flex",
//                       flexDirection: "column",
//                     }}
//                   >
//                     {/* Product Image */}
//                     <Box
//                       sx={{
//                         height: 180, // 🔹 fixed image area
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         bgcolor: "#fafafa",
//                         borderBottom: "1px solid #eee",
//                       }}
//                     >
//                       <Box
//                         component="img"
//                         src={imageUrl}
//                         alt={item.productName}
//                         sx={{
//                           maxHeight: "100%",
//                           maxWidth: "100%",
//                           objectFit: "contain",
//                         }}
//                       />
//                     </Box>

//                     {/* Product Info */}
//                     <Box
//                       sx={{
//                         flexGrow: 1,
//                         p: 2,
//                         display: "flex",
//                         flexDirection: "column",
//                         justifyContent: "space-between",
//                       }}
//                     >
//                       {/* Product Name (max 2 lines) */}
//                       <Typography
//                         sx={{
//                           fontWeight: 600,
//                           fontSize: 14,
//                           overflow: "hidden",
//                           display: "-webkit-box",
//                           WebkitLineClamp: 2,
//                           WebkitBoxOrient: "vertical",
//                           minHeight: 36, // 🔹 keeps title area same height
//                         }}
//                       >
//                         {item.productName}
//                       </Typography>

//                       {/* Rating */}
//                       <Box
//                         sx={{
//                           display: "flex",
//                           alignItems: "center",
//                           mt: 0.5,
//                           minHeight: 24, // 🔹 equal space for rating
//                         }}
//                       >
//                         <Chip
//                           label={`${item.rating || 4} ★`}
//                           size="small"
//                           sx={{
//                             bgcolor: "#388e3c",
//                             color: "#fff",
//                             fontSize: 12,
//                             height: 20,
//                           }}
//                         />
//                         <Typography
//                           variant="body2"
//                           color="text.secondary"
//                           sx={{ ml: 0.5 }}
//                         >
//                           ({item.reviews || "500+"})
//                         </Typography>
//                       </Box>

//                       {/* Price & Discount */}
//                       <Box
//                         sx={{
//                           mt: 1,
//                           display: "flex",
//                           alignItems: "center",
//                           gap: 1,
//                           minHeight: 24, // 🔹 consistent price row height
//                         }}
//                       >
//                         <Typography sx={{ fontWeight: 600, fontSize: 15 }}>
//                           ₹{item.sellingcost}
//                         </Typography>
//                         <Typography
//                           sx={{
//                             textDecoration: "line-through",
//                             color: "text.secondary",
//                             fontSize: 13,
//                           }}
//                         >
//                           ₹{item.mrp || item.sellingcost + 2000}
//                         </Typography>
//                         <Typography sx={{ color: "green", fontSize: 13 }}>
//                           {item.discount || "40% off"}
//                         </Typography>
//                       </Box>

//                       {/* Offer Label */}
//                       <Typography
//                         sx={{
//                           mt: 0.5,
//                           fontSize: 12,
//                           color: "#388e3c",
//                           fontWeight: 500,
//                           minHeight: 18, // 🔹 keeps last line aligned
//                         }}
//                       >
//                         Bank Offer
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Link>
//               </Grid>
//             );
//           })
//         ) : (
//           <Typography>No products found</Typography>
//         )}
//       </Grid>
//     </Box>
//   );
// }
// import React, { useEffect, useState } from "react";
// import { Box, Grid, Typography, Chip } from "@mui/material";
// import { useParams, Link } from "react-router-dom";
// import { getProductsByCategoryId } from "./API/CustomerProductApi";
// import { BaseUrl } from "./Baseurl";

// export default function CategoryProducts() {
//   const { id } = useParams(); // categoryId from route
//   const [products, setProducts] = useState([]);
//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

//   useEffect(() => {
//     getProductsByCategoryId(id)
//       .then((data) => setProducts(Array.isArray(data) ? data : []))
//       .catch((err) => console.error("Error fetching products:", err));
//   }, [id]);

//   return (
//     <Box sx={{ p: 2 }}>
//       <Typography variant="h6" sx={{ mb: 2 }}>
//         All Products
//       </Typography>
//       <Grid container spacing={2}>
//         {products.length > 0 ? (
//           products.map((item) => {
//             const imageUrl = `${imageBaseUrl}${encodeURIComponent(
//               item.productPicPath
//             )}`;
//             return (
//               <Grid item xs={12} sm={6} md={3} key={item.productId}>
//                 <Link
//                   to={`/product/${item.productId}`}
//                   style={{ textDecoration: "none", color: "inherit" }}
//                 >
//                   <Box
//                     sx={{
//                       border: "1px solid #e0e0e0",
//                       borderRadius: 2,
//                       overflow: "hidden",
//                       transition: "all 0.3s ease",
//                       "&:hover": {
//                         boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
//                         transform: "scale(1.02)",
//                       },
//                       bgcolor: "#fff",
//                       height: 360,
//                       display: "flex",
//                       flexDirection: "column",
//                     }}
//                   >
//                     {/* Product Image */}
//                     <Box
//                       sx={{
//                         height: 180,
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         bgcolor: "#fafafa",
//                       }}
//                     >
//                       <Box
//                         component="img"
//                         src={imageUrl}
//                         alt={item.productName}
//                         sx={{
//                           maxHeight: "100%",
//                           maxWidth: "100%",
//                           objectFit: "contain",
//                         }}
//                       />
//                     </Box>

//                     {/* Product Info */}
//                     <Box
//                       sx={{
//                         flexGrow: 1,
//                         p: 2,
//                         display: "flex",
//                         flexDirection: "column",
//                         justifyContent: "space-between",
//                       }}
//                     >
//                       <Typography
//                         sx={{
//                           fontWeight: 600,
//                           fontSize: 14,
//                            lineHeight: "25px",
//                            height: 36, 
//                           overflow: "hidden",
//                           display: "-webkit-box",
//                           WebkitLineClamp: 2,
//                           WebkitBoxOrient: "vertical",
//                         }}
//                       >
//                         {item.productName}
//                       </Typography>

//                       {/* Rating */}
//                       <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
//                         <Chip
//                           label={`${item.rating || 4} ★`}
//                           size="small"
//                           sx={{
//                             bgcolor: "#388e3c",
//                             color: "#fff",
//                             fontSize: 12,
//                             height: 20,
//                           }}
//                         />
//                         <Typography
//                           variant="body2"
//                           color="text.secondary"
//                           sx={{ ml: 0.5 }}
//                         >
//                           ({item.reviews || "500+"})
//                         </Typography>
//                       </Box>

//                       {/* Price & Discount */}
//                       <Box
//                         sx={{
//                           mt: 1,
//                           display: "flex",
//                           alignItems: "center",
//                           gap: 1,
//                         }}
//                       >
//                         <Typography sx={{ fontWeight: 600, fontSize: 15 }}>
//                           ₹{item.sellingcost}
//                         </Typography>
//                         <Typography
//                           sx={{
//                             textDecoration: "line-through",
//                             color: "text.secondary",
//                             fontSize: 13,
//                           }}
//                         >
//                           ₹{item.mrp || item.sellingcost + 2000}
//                         </Typography>
//                         <Typography sx={{ color: "green", fontSize: 13 }}>
//                           {item.discount || "40% off"}
//                         </Typography>
//                       </Box>

//                       <Typography
//                         sx={{
//                           mt: 0.5,
//                           fontSize: 12,
//                           color: "#388e3c",
//                           fontWeight: 500,
//                         }}
//                       >
//                         Bank Offer
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Link>
//               </Grid>
//             );
//           })
//         ) : (
//           <Typography>No products found</Typography>
//         )}
//       </Grid>
//     </Box>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { Box, Grid, Typography, Chip, Tooltip } from "@mui/material";
// import { useParams, Link } from "react-router-dom";
// import { getProductsByCategoryId } from "./API/CustomerProductApi";
// import { BaseUrl } from "./Baseurl";

// export default function CategoryProducts() {
//   const { id } = useParams(); // categoryId from route
//   const [products, setProducts] = useState([]);
//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

//   useEffect(() => {
//     getProductsByCategoryId(id)
//       .then((data) => setProducts(Array.isArray(data) ? data : []))
//       .catch((err) => console.error("Error fetching products:", err));
//   }, [id]);

//   // Function to truncate long product names
//   const truncateProductName = (name, maxLength = 40) => {
//     if (name.length <= maxLength) return name;
//     return name.substring(0, maxLength) + '...';
//   };

//   return (
//     <Box sx={{ p: 2 }}>
//       <Typography variant="h6" sx={{ mb: 2 }}>
//         All Products
//       </Typography>
//       <Grid container spacing={2}>
//         {products.length > 0 ? (
//           products.map((item) => {
//             const imageUrl = `${imageBaseUrl}${encodeURIComponent(
//               item.productPicPath
//             )}`;
//             const truncatedName = truncateProductName(item.productName);
            
//             return (
//               <Grid item xs={12} sm={6} md={3} key={item.productId}>
//                 <Link
//                   to={`/product/${item.productId}`}
//                   style={{ textDecoration: "none", color: "inherit" }}
//                 >
//                   <Box
//                     sx={{
//                       border: "1px solid #e0e0e0",
//                       borderRadius: 2,
//                       overflow: "hidden",
//                       transition: "all 0.3s ease",
//                       "&:hover": {
//                         boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
//                         transform: "scale(1.02)",
//                       },
//                       bgcolor: "#fff",
//                       height: "100%", // Use full height of grid item
//                       display: "flex",
//                       flexDirection: "column",
//                     }}
//                   >
//                     {/* Product Image */}
//                     <Box
//                       sx={{
//                         height: 200, // Fixed image container height
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         bgcolor: "#fafafa",
//                         p: 1,
//                       }}
//                     >
//                       <Box
//                         component="img"
//                         src={imageUrl}
//                         alt={item.productName}
//                         sx={{
//                           maxWidth: "100%",
//                           maxHeight: "100%",
//                           objectFit: "contain", // Consistent sizing
//                         }}
//                       />
//                     </Box>

//                     {/* Product Info */}
//                     <Box
//                       sx={{
//                         flexGrow: 1,
//                         p: 2,
//                         display: "flex",
//                         flexDirection: "column",
//                         justifyContent: "space-between",
//                       }}
//                     >
//                       {/* Product Name with Tooltip for full text */}
//                       <Tooltip title={item.productName} placement="top" arrow>
//                         <Typography
//                           sx={{
//                             fontWeight: 600,
//                             fontSize: 14,
//                             lineHeight: "1.3",
//                             minHeight: "36px", // Fixed height for 2 lines
//                             overflow: "hidden",
//                             display: "-webkit-box",
//                             WebkitLineClamp: 2,
//                             WebkitBoxOrient: "vertical",
//                             textOverflow: "ellipsis",
//                             mb: 1,
//                             cursor: "pointer",
//                           }}
//                         >
//                           {truncatedName}
//                         </Typography>
//                       </Tooltip>

//                       {/* Rating */}
//                       <Box
//                         sx={{ display: "flex", alignItems: "center", mb: 1 }}
//                       >
//                         <Chip
//                           label={`${item.rating || 4} ★`}
//                           size="small"
//                           sx={{
//                             bgcolor: "#388e3c",
//                             color: "#fff",
//                             fontSize: 12,
//                             height: 20,
//                           }}
//                         />
//                         <Typography
//                           variant="body2"
//                           color="text.secondary"
//                           sx={{ ml: 0.5 }}
//                         >
//                           ({item.reviews || "500+"})
//                         </Typography>
//                       </Box>

//                       {/* Price & Discount */}
//                       <Box
//                         sx={{
//                           display: "flex",
//                           alignItems: "center",
//                           flexWrap: "wrap",
//                           gap: 0.5,
//                           mb: 0.5,
//                         }}
//                       >
//                         <Typography sx={{ fontWeight: 600, fontSize: 15 }}>
//                           ₹{item.sellingcost}
//                         </Typography>
//                         <Typography
//                           sx={{
//                             textDecoration: "line-through",
//                             color: "text.secondary",
//                             fontSize: 13,
//                           }}
//                         >
//                           ₹{item.mrp || item.sellingcost + 2000}
//                         </Typography>
//                         <Typography sx={{ color: "green", fontSize: 13 }}>
//                           {item.discount || "40% off"}
//                         </Typography>
//                       </Box>

//                       {/* Offer */}
//                       <Typography
//                         sx={{
//                           fontSize: 12,
//                           color: "#388e3c",
//                           fontWeight: 500,
//                         }}
//                       >
//                         Bank Offer
//                       </Typography>
//                     </Box>
//                   </Box>
//                 </Link>
//               </Grid>
//             );
//           })
//         ) : (
//           <Typography>No products found</Typography>
//         )}
//       </Grid>
//     </Box>
//   );
// }
import React, { useEffect, useState } from "react";
import { Box, Grid, Typography, Chip, Tooltip } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import { getProductsByCategoryId } from "./API/CustomerProductApi";
import { BaseUrl } from "./Baseurl";

export default function CategoryProducts() {
  const { id } = useParams(); // categoryId from route
  const [products, setProducts] = useState([]);
  const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

  useEffect(() => {
    getProductsByCategoryId(id)
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Error fetching products:", err));
  }, [id]);

  return (
    <Box sx={{ p: { xs: 1, sm: 2 } }}>
      <Typography variant="h6" sx={{ mb: 2 ,mt:8 }}>
        All Products
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        {products.length > 0 ? (
          products.map((item) => {
            const imageUrl = `${imageBaseUrl}${encodeURIComponent(
              item.productPicPath
            )}`;

            return (
              <Grid
                item
                xs={6} // 2 per row on mobile
                sm={4} // 3 per row on tablet
                md={3} // 4 per row on desktop
                key={item.productId}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <Link
                  to={`/product/${item.productId}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <Box
                    sx={{ 
                    
                      border: "1px solid #e0e0e0",
                      borderRadius: 2,
                      overflow: "hidden",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                        transform: "scale(1.02)",
                      },
                      bgcolor: "#fff",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "stretch",
                      width: 250, // ✅ fixed width
                      height: 350, // ✅ fixed height
                    }}
                  >
                    {/* Product Image */}
                    <Box
                      sx={{
                        height: 180,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#fafafa",
                        p: 1,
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

                    {/* Product Info */}
                    <Box
                      sx={{
                        flexGrow: 1,
                        p: 1.5,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      {/* Product Name */}
                      <Tooltip title={item.productName} placement="top" arrow>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: { xs: 12, sm: 13 },
                            lineHeight: "1.3",
                            minHeight: 32,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            mb: 1,
                          }}
                        >
                          {item.productName}
                        </Typography>
                      </Tooltip>

                      {/* Rating */}
                      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                        <Chip
                          label={`${item.rating || 4} ★`}
                          size="small"
                          sx={{
                            bgcolor: "#388e3c",
                            color: "#fff",
                            fontSize: 11,
                            height: 18,
                          }}
                        />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ ml: 0.5, fontSize: 12 }}
                        >
                          ({item.reviews || "500+"})
                        </Typography>
                      </Box>

                      {/* Price & Discount */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: 0.5,
                          mb: 0.5,
                        }}
                      >
                        <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                          ₹{item.sellingcost}
                        </Typography>
                        <Typography
                          sx={{
                            textDecoration: "line-through",
                            color: "text.secondary",
                            fontSize: 12,
                          }}
                        >
                          ₹{item.mrp || item.sellingcost + 2000}
                        </Typography>
                        <Typography sx={{ color: "green", fontSize: 12 }}>
                          {item.discount || "40% off"}
                        </Typography>
                      </Box>

                      {/* Offer */}
                      <Typography
                        sx={{
                          fontSize: 11,
                          color: "#388e3c",
                          fontWeight: 500,
                        }}
                      >
                        Bank Offer
                      </Typography>
                    </Box>
                  </Box>
                </Link>
              </Grid>
            );
          })
        ) : (
          <Typography>No products found</Typography>
        )}
      </Grid>
    </Box>
  );
}

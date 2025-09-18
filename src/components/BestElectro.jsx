// // import React, { useEffect, useState } from "react";
// // import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
// // import { Link } from "react-router-dom";
// // import { getProductsByCategoryId } from "../components/API/CustomerProductApi";

// // export default function BestElectro() {
// //   const theme = useTheme();
// //   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
// //   const [products, setProducts] = useState([]);

// //   const itemWidth = isSmall ? 120 : 160;
// //   const itemHeight = isSmall ? 100 : 140;

// //   useEffect(() => {
// //     getProductsByCategoryId(15) // fixed category ID = 10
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
// //        Groceries
// //       </Typography>

// //       <Box
// //         sx={{
// //           display: "flex",
// //           overflowX: "auto",
// //           px: 2,
// //           gap: 8,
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

// // export default function BestElectro() {
// //   const theme = useTheme();
// //   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
// //   const [products, setProducts] = useState([]);

// //   const cardWidth = isSmall ? 140 : 170;
// //   const cardHeight = isSmall ? 140 : 220;
// //   const imageHeight = isSmall ? 90 : 120;

// //   useEffect(() => {
// //     getProductsByCategoryId(15) // fixed category ID = 10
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
// //        Groceries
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
// //                  flex: "0 0 auto",
// //                   width: cardWidth,
// //                   height: cardHeight,
// //                   scrollSnapAlign: "start",
// //                   borderRadius: 2,
// //                   bgcolor: "background.paper",
// //                   boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
// //                   p: 1,
// //                   display: "flex",
// //                   flexDirection: "column",
// //                   alignItems: "center",
// //                   transition: "transform 0.2s, box-shadow 0.2s",
// //                   "&:hover": {
// //                     transform: "scale(1.07)", // ✅ little pop effect
// //                     boxShadow: "0px 6px 20px rgba(0,0,0,0.25)",
// //                     cursor: "pointer",
// //                   },
// //                   "&:active": {
// //                     transform: "scale(0.95)", // ✅ shrink slightly when clicked
// //                     boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
// //                   },
// //                 }}
// //               >
// //                 <Box
// //                                   sx={{
// //                                     width: "100%",
// //                                     height: imageHeight,
// //                                     display: "flex",
// //                                     alignItems: "center",
// //                                     justifyContent: "center",
// //                                     overflow: "hidden",
// //                                   }}
// //                                 >
// //                 <Box
// //                   component="img"
// //                   src={item.productPicPath}
// //                   alt={item.productName}
// //                   sx={{
// //                     maxWidth: "100%",
// //                       maxHeight: "100%",
// //                       objectFit: "contain",
// //                   }}
// //                 />
// //                 </Box>
// //                 <Typography align="center" sx={{ mt: 1, fontWeight: 600,fontSize: isSmall ? 11 : 13,
// //                     whiteSpace: "nowrap",
// //                     overflow: "hidden",
// //                     textOverflow: "ellipsis",
// //                     maxWidth: "100%", }}>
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

// import React, { useEffect, useState, useRef } from "react";
// import {
//   Box,
//   Typography,
//   useTheme,
//   useMediaQuery,
//   IconButton,
// } from "@mui/material";
// import { Link } from "react-router-dom";
// import { getProductsByCategoryId } from "../components/API/CustomerProductApi";
// import { ChevronLeft, ChevronRight } from "@mui/icons-material";
// import { BaseUrl } from "./Baseurl";

// export default function BestElectro() {
//   const theme = useTheme();
//   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
//   const [products, setProducts] = useState([]);
//   const scrollRef = useRef(null); // ✅ ref for scrolling

//   const cardWidth = isSmall ? 140 : 170;
//   const cardHeight = isSmall ? 140 : 220;
//   const imageHeight = isSmall ? 90 : 120;
//   const ImageUrl = `${BaseUrl}/file/downloadFile/?filePath=`;


//   // useEffect(() => {
//   //   getProductsByCategoryId(15) // fixed category ID = 15
//   //     .then((data) => {
//   //       setProducts(Array.isArray(data) ? data : []);
//   //     })
//   //     .catch((err) => {
//   //       console.error("Error fetching products:", err);
//   //     });
//   // }, []);
// //   useEffect(() => {
// //   getProductsByCategoryId(15)
// //     .then((data) => {
// //       const rows = (Array.isArray(data) ? data : []).map(p => ({
// //         ...p,
// //         productPicPath: p.productPicPath 
// //           ? ImageUrl + encodeURIComponent(p.productPicPath) 
// //           : ""
// //       }));
// //       setProducts(rows);
// //     })
// //     .catch((err) => {
// //       console.error("Error fetching products:", err);
// //     });
// // }, []);
// useEffect(() => {
//   getProductsByCategoryId(15)
//     .then((data) => {
//       const rows = (Array.isArray(data) ? data : []).map(p => ({
//         ...p,
//         sellingCost: p.sellingCost, // keep consistent casing
//         productPicPath: p.productPicPath 
//           ? ImageUrl + p.productPicPath // removed encodeURIComponent
//           : ""
//       }));
//       setProducts(rows);
//     })
//     .catch((err) => {
//       console.error("Error fetching products:", err);
//     });
// }, []);


//   // ✅ scroll functions
//   const scrollLeft = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: -(cardWidth + 24), // 24 = gap
//         behavior: "smooth",
//       });
//     }
//   };

//   const scrollRight = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: cardWidth + 24,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <Box sx={{ position: "relative" }}>
//       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
//         Groceries
//       </Typography>

//       {/* Scroll Buttons */}
//       <IconButton
//         onClick={scrollLeft}
//         sx={{
//           position: "absolute",
//           top: "50%",
//           left: 0,
//           transform: "translateY(-50%)",
//           bgcolor: "white",
//           boxShadow: 2,
//           zIndex: 2,
//           "&:hover": { bgcolor: "grey.200" },
//         }}
//       >
//         <ChevronLeft />
//       </IconButton>

//       <IconButton
//         onClick={scrollRight}
//         sx={{
//           position: "absolute",
//           top: "50%",
//           right: 0,
//           transform: "translateY(-50%)",
//           bgcolor: "white",
//           boxShadow: 2,
//           zIndex: 2,
//           "&:hover": { bgcolor: "grey.200" },
//         }}
//       >
//         <ChevronRight />
//       </IconButton>

//       <Box
//         ref={scrollRef}
//         sx={{
//           display: "flex",
//           overflowX: "auto",
//           px: 6, // space so arrows don’t overlap items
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
//                   boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
//                   p: 1,
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   transition: "transform 0.2s, box-shadow 0.2s",
//                   "&:hover": {
//                     transform: "scale(1.07)",
//                     boxShadow: "0px 6px 20px rgba(0,0,0,0.25)",
//                     cursor: "pointer",
//                   },
//                   "&:active": {
//                     transform: "scale(0.95)",
//                     boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
//                   },
//                 }}
//               >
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
//                       objectFit: "contain",
//                     }}
//                   />
//                 </Box>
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
//                 <Typography align="center" color="text.secondary">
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
// import { getProductsByCategoryId } from "./API/CustomerProductApi";
// import { BaseUrl } from "./Baseurl";

// const BestElectro = ({ categoryId = 10 }) => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Construct base image URL
//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const data = await getProductsByCategoryId(categoryId);
//         console.log("Fetched products:", data); // Debugging
//         setProducts(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, [categoryId]);

//   if (loading) {
//     return <p>Loading products...</p>;
//   }

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Products in Category {categoryId}</h2>
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
//           gap: "20px",
//         }}
//       >
//         {products.map((product) => {
//           const imageUrl = `${imageBaseUrl}${encodeURIComponent(
//             product.productPicPath
//           )}`;
//           return (
//             <div
//               key={product.productId}
//               style={{
//                 border: "1px solid #ddd",
//                 borderRadius: "10px",
//                 padding: "15px",
//                 textAlign: "center",
//               }}
//             >
//               <img
//                 src={imageUrl}
//                 alt={product.productName}
//                 style={{
//                   width: "100%",
//                   height: "200px",
//                   objectFit: "contain",
//                   borderRadius: "8px",
//                 }}
//               />
//               <h3>{product.productName}</h3>
//               <p>{product.specification}</p>
//               <p>
//                 <strong>MRP:</strong> ₹{product.productMrp}
//               </p>
//               <p>
//                 <strong>Discount:</strong> {product.discount}%
//               </p>
//               <p>
//                 <strong>Price:</strong> ₹{product.sellingcost}
//               </p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default BestElectro;

// import React, { useEffect, useState, useRef } from "react";
// import {
//   Box,
//   Typography,
//   useTheme,
//   useMediaQuery,
//   IconButton,
// } from "@mui/material";
// import { Link } from "react-router-dom";
// import { getProductsByCategoryId } from "./API/CustomerProductApi";
// import { ChevronLeft, ChevronRight } from "@mui/icons-material";
// import { BaseUrl } from "./Baseurl";

// export default function BestElectro({ categoryId = 10 }) {
//   const theme = useTheme();
//   const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
//   const [products, setProducts] = useState([]);
//   const scrollRef = useRef(null);

//   // dynamic sizes for responsive design
//   const cardWidth = isSmall ? 140 : 170;
//   const cardHeight = isSmall ? 140 : 220;
//   const imageHeight = isSmall ? 90 : 120;
//   const gap = 32; // gap: 4 → 4 * 8px = 32px

//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

//   useEffect(() => {
//     getProductsByCategoryId(categoryId)
//       .then((data) => {
//         setProducts(Array.isArray(data) ? data : []);
//       })
//       .catch((err) => {
//         console.error("Error fetching products:", err);
//       });
//   }, [categoryId]);

//   const scrollLeft = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: -(cardWidth + gap),
//         behavior: "smooth",
//       });
//     }
//   };

//   const scrollRight = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: cardWidth + gap,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <Box sx={{ position: "relative", my: 4 }}>
//       <Typography variant="h6" sx={{ mb: 2, pl: 1 }}>
//         Best Electronics
//       </Typography>

//       {/* Left Button */}
//       <IconButton
//         onClick={scrollLeft}
//         sx={{
//           position: "absolute",
//           top: "50%",
//           left: 0,
//           transform: "translateY(-50%)",
//           bgcolor: "white",
//           boxShadow: 2,
//           zIndex: 2,
//           "&:hover": { bgcolor: "grey.200" },
//         }}
//       >
//         <ChevronLeft />
//       </IconButton>

//       {/* Right Button */}
//       <IconButton
//         onClick={scrollRight}
//         sx={{
//           position: "absolute",
//           top: "50%",
//           right: 0,
//           transform: "translateY(-50%)",
//           bgcolor: "white",
//           boxShadow: 2,
//           zIndex: 2,
//           "&:hover": { bgcolor: "grey.200" },
//         }}
//       >
//         <ChevronRight />
//       </IconButton>

//       {/* Scrollable Product List */}
//       <Box
//         ref={scrollRef}
//         sx={{
//           display: "flex",
//           overflowX: "hidden",
//           px: 6, // prevent arrows overlapping items
//           gap: 4,
//           scrollSnapType: "x mandatory",
//           "&::-webkit-scrollbar": { display: "none" },
//         }}
//       >
//         {products.length > 0 ? (
//           products.map((item) => {
//             const imageUrl = `${imageBaseUrl}${encodeURIComponent(
//               item.productPicPath
//             )}`;
//             return (
//               <Link
//                 to={`/product/${item.productId}`}
//                 key={item.productId}
//                 style={{ textDecoration: "none", color: "inherit" }}
//               >
//                 <Box
//                   sx={{
//                     flex: "0 0 auto",
//                     width: cardWidth,
//                     height: cardHeight,
//                     scrollSnapAlign: "start",
//                     borderRadius: 2,
//                     bgcolor: "background.paper",
//                     boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
//                     p: 1,
//                     display: "flex",
//                     flexDirection: "column",
//                     alignItems: "center",
//                     transition: "transform 0.2s, box-shadow 0.2s",
//                     "&:hover": {
//                       transform: "scale(1.07)",
//                       boxShadow: "0px 6px 20px rgba(0,0,0,0.25)",
//                       cursor: "pointer",
//                     },
//                     "&:active": {
//                       transform: "scale(0.95)",
//                       boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
//                     },
//                   }}
//                 >
//                   {/* Product Image */}
//                   <Box
//                     sx={{
//                       width: "100%",
//                       height: imageHeight,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       overflow: "hidden",
//                     }}
//                   >
//                     <Box
//                       component="img"
//                       src={imageUrl}
//                       alt={item.productName}
//                       sx={{
//                         maxWidth: "100%",
//                         maxHeight: "100%",
//                         objectFit: "contain",
//                       }}
//                     />
//                   </Box>

//                   {/* Product Name */}
//                   <Typography
//                     align="center"
//                     sx={{
//                       mt: 1,
//                       fontWeight: 600,
//                       fontSize: isSmall ? 11 : 13,
//                       whiteSpace: "nowrap",
//                       overflow: "hidden",
//                       textOverflow: "ellipsis",
//                       maxWidth: "100%",
//                     }}
//                   >
//                     {item.productName}
//                   </Typography>

//                   {/* Price */}
//                   <Typography
//                     align="center"
//                     color="text.secondary"
//                     sx={{ fontSize: isSmall ? 11 : 12 }}
//                   >
//                     ₹{item.sellingcost}
//                   </Typography>
//                 </Box>
//               </Link>
//             );
//           })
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

export default function BestElectro({ categoryId = 10 }) {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));
  const [products, setProducts] = useState([]);
  const scrollRef = useRef(null);

  const cardWidth = isSmall ? 140 : 170;
  const cardHeight = isSmall ? 140 : 220;
  const imageHeight = isSmall ? 90 : 120;
  const gap = 32;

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
    scrollRef.current?.scrollBy({
      left: -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: cardWidth + gap,
      behavior: "smooth",
    });
  };

  return (
    <Box sx={{ position: "relative", my: 4 }}>
      {/* Title + More button */}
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
        <Typography variant="h6">Best Electronics</Typography>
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
          px: 6,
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
                    ₹{item.sellingcost}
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

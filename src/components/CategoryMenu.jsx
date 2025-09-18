// // // // // // import React, { useState } from 'react';
// // // // // // import { Box, Typography, Grid, Popper, Paper, List, useMediaQuery } from '@mui/material';
// // // // // // import { ListItem,ListItemText } from '@mui/material';

// // // // // // import { useTheme } from '@mui/material/styles';

// // // // // // // Your images
// // // // // // import groceryImg from '../images/grocery.jpg';
// // // // // // import mobileImg from '../images/mobile.jpg';
// // // // // // import fashionImg from '../images/fashion.jpg';
// // // // // // import electronicsImg from '../images/electronics.jpg';
// // // // // // import homeandfurnitureImg from '../images/homeandfurniture.jpg';
// // // // // // import appliancesImg from '../images/Appliances.jpg';
// // // // // // import beautytoyImg from '../images/beautytoy.jpg';
// // // // // // import twoWheelerImg from '../images/twowheelers.jpg';

// // // // // // const categories = [
// // // // // //   { name: 'Grocery', image: groceryImg },
// // // // // //   { name: 'Mobiles', image: mobileImg },
// // // // // //   {
// // // // // //     name: 'Fashion',
// // // // // //     image: fashionImg,
// // // // // //     hasDropdown: true,
// // // // // //     subCategories: ['Men', 'Women', 'Kids', 'Footwear'],
// // // // // //   },
// // // // // //   {
// // // // // //     name: 'Electronics',
// // // // // //     image: electronicsImg,
// // // // // //     hasDropdown: true,
// // // // // //     subCategories: ['Mobiles', 'Laptops', 'Cameras'],
// // // // // //   },
// // // // // //   {
// // // // // //     name: 'Home & Furniture',
// // // // // //     image: homeandfurnitureImg,
// // // // // //     hasDropdown: true,
// // // // // //     subCategories: ['Kitchen', 'Living Room', 'Bedroom'],
// // // // // //   },
// // // // // //   {
// // // // // //     name: 'Appliances',
// // // // // //     image: appliancesImg,
// // // // // //     hasDropdown: true,
// // // // // //     subCategories: ['TV', 'Washing Machine', 'Refrigerator'],
// // // // // //   },
// // // // // //   {
// // // // // //     name: 'Beauty, Toys & More',
// // // // // //     image: beautytoyImg,
// // // // // //     hasDropdown: true,
// // // // // //     subCategories: ['Beauty', 'Toys', 'Stationery'],
// // // // // //   },
// // // // // //   { name: 'Two Wheelers', image: twoWheelerImg },
// // // // // // ];

// // // // // // const CategoryMenu = () => {
// // // // // //   const theme = useTheme();
// // // // // //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

// // // // // //   const [anchorEl, setAnchorEl] = useState(null);
// // // // // //   const [subMenuItems, setSubMenuItems] = useState([]);

// // // // // //   const handleMouseEnter = (event, subItems) => {
// // // // // //     setAnchorEl(event.currentTarget);
// // // // // //     setSubMenuItems(subItems);
// // // // // //   };

// // // // // //   const handleMouseLeave = () => {
// // // // // //     setAnchorEl(null);
// // // // // //     setSubMenuItems([]);
// // // // // //   };

// // // // // //   return (
// // // // // //     <Box
// // // // // //       sx={{
// // // // // //         mt: '72px',
// // // // // //         px: 2,
// // // // // //         py: 2,
// // // // // //         backgroundColor: '#fff',
// // // // // //         borderBottom: '1px solid #eee',
// // // // // //         position: 'relative',
// // // // // //         zIndex: 1000,
// // // // // //       }}
// // // // // //     >
// // // // // //       <Grid
// // // // // //         container
// // // // // //         spacing={2}
// // // // // //         wrap={isMobile ? 'nowrap' : 'wrap'}
// // // // // //         justifyContent={isMobile ? 'flex-start' : 'center'}
// // // // // //         sx={{
// // // // // //           flexWrap: isMobile ? 'nowrap' : 'wrap',
// // // // // //           overflowX: isMobile ? 'auto' : 'unset',
// // // // // //           '&::-webkit-scrollbar': { display: 'none' },
// // // // // //         }}
// // // // // //       >
// // // // // //         {categories.map((cat, index) => (
// // // // // //           <Grid
// // // // // //             item
// // // // // //             key={index}
// // // // // //             xs="auto"
// // // // // //             onMouseEnter={
// // // // // //               cat.hasDropdown ? (e) => handleMouseEnter(e, cat.subCategories) : null
// // // // // //             }
// // // // // //             onMouseLeave={cat.hasDropdown ? handleMouseLeave : null}
// // // // // //             textAlign="center"
// // // // // //             sx={{
// // // // // //               cursor: 'pointer',
// // // // // //               transition: 'transform 0.2s ease',
// // // // // //               '&:hover': {
// // // // // //                 transform: 'scale(1.05)',
// // // // // //               },
// // // // // //               minWidth: isMobile ? 90 : 120,
// // // // // //               maxWidth: 140,
// // // // // //             }}
// // // // // //           >
// // // // // //             <Box
// // // // // //               component="img"
// // // // // //               src={cat.image}
// // // // // //               alt={cat.name}
// // // // // //               sx={{
// // // // // //                 width: 64,
// // // // // //                 height: 64,
// // // // // //                 objectFit: 'contain',
// // // // // //                 mb: 1,
// // // // // //               }}
// // // // // //             />
// // // // // //             <Typography
// // // // // //               variant="body2"
// // // // // //               fontWeight={600}
// // // // // //               sx={{
// // // // // //                 textTransform: 'capitalize',
// // // // // //                 whiteSpace: 'nowrap',
// // // // // //                 overflow: 'hidden',
// // // // // //                 textOverflow: 'ellipsis',
// // // // // //               }}
// // // // // //             >
// // // // // //               {cat.name}
// // // // // //               {cat.hasDropdown && (
// // // // // //                 <span style={{ marginLeft: 4 }}>▼</span>
// // // // // //               )}
// // // // // //             </Typography>
// // // // // //           </Grid>
// // // // // //         ))}
// // // // // //       </Grid>

// // // // // //       {/* Dropdown Popper */}
// // // // // //       <Popper
// // // // // //         open={Boolean(anchorEl)}
// // // // // //         anchorEl={anchorEl}
// // // // // //         placement="bottom-start"
// // // // // //         onMouseEnter={() => clearTimeout()}
// // // // // //         onMouseLeave={handleMouseLeave}
// // // // // //         sx={{ zIndex: 1200 }}
// // // // // //       >
// // // // // //         <Paper elevation={3} sx={{ mt: 1, p: 1, minWidth: 160 }}>
// // // // // //           <List dense>
// // // // // //             {subMenuItems.map((item, idx) => (
// // // // // //               <ListItem key={idx} button={Boolean(true)}>

// // // // // //                 <ListItemText primary={item} />
// // // // // //               </ListItem>
// // // // // //             ))}
// // // // // //           </List>
// // // // // //         </Paper>
// // // // // //       </Popper>
// // // // // //     </Box>
// // // // // //   );
// // // // // // };

// // // // // // export default CategoryMenu;



// // // // // import React, { useState } from 'react';
// // // // // import {
// // // // //   Box,
// // // // //   Typography,
// // // // //   Grid,
// // // // //   Popper,
// // // // //   Paper,
// // // // //   List,
// // // // //   ListItem,
// // // // //   ListItemText,
// // // // //   useMediaQuery,
// // // // //   ListItemButton,
// // // // // } from '@mui/material';
// // // // // import { useTheme } from '@mui/material/styles';

// // // // // // Your images
// // // // // import groceryImg from '../images/grocery.jpg';
// // // // // import mobileImg from '../images/mobile.jpg';
// // // // // import fashionImg from '../images/fashion.jpg';
// // // // // import electronicsImg from '../images/electronics.jpg';
// // // // // import homeandfurnitureImg from '../images/homeandfurniture.jpg';
// // // // // import appliancesImg from '../images/Appliances.jpg';
// // // // // import beautytoyImg from '../images/beautytoy.jpg';
// // // // // import twoWheelerImg from '../images/twowheelers.jpg';

// // // // // const categories = [
// // // // //   { name: 'Grocery', image: groceryImg },
// // // // //   { name: 'Mobiles', image: mobileImg },
// // // // //   {
// // // // //     name: 'Fashion',
// // // // //     image: fashionImg,
// // // // //     hasDropdown: true,
// // // // //     subCategories: ['Men', 'Women', 'Kids', 'Footwear'],
// // // // //   },
// // // // //   {
// // // // //     name: 'Electronics',
// // // // //     image: electronicsImg,
// // // // //     hasDropdown: true,
// // // // //     subCategories: ['Mobiles', 'Laptops', 'Cameras'],
// // // // //   },
// // // // //   {
// // // // //     name: 'Home & Furniture',
// // // // //     image: homeandfurnitureImg,
// // // // //     hasDropdown: true,
// // // // //     subCategories: ['Kitchen', 'Living Room', 'Bedroom'],
// // // // //   },
// // // // //   {
// // // // //     name: 'Appliances',
// // // // //     image: appliancesImg,
// // // // //     hasDropdown: true,
// // // // //     subCategories: ['TV', 'Washing Machine', 'Refrigerator'],
// // // // //   },
// // // // //   {
// // // // //     name: 'Beauty, Toys & More',
// // // // //     image: beautytoyImg,
// // // // //     hasDropdown: true,
// // // // //     subCategories: ['Beauty', 'Toys', 'Stationery'],
// // // // //   },
// // // // //   { name: 'Two Wheelers', image: twoWheelerImg },
// // // // // ];

// // // // // const CategoryMenu = () => {
// // // // //   const theme = useTheme();
// // // // //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

// // // // //   const [anchorEl, setAnchorEl] = useState(null);
// // // // //   const [subMenuItems, setSubMenuItems] = useState([]);

// // // // //   const handleMouseEnter = (event, subItems) => {
// // // // //     setAnchorEl(event.currentTarget);
// // // // //     setSubMenuItems(subItems);
// // // // //   };

// // // // //   const handleMouseLeave = () => {
// // // // //     setAnchorEl(null);
// // // // //     setSubMenuItems([]);
// // // // //   };

// // // // //   return (
// // // // //     <Box
// // // // //       sx={{
// // // // //         mt: '72px',
// // // // //         px: 2,
// // // // //         py: 2,
// // // // //         backgroundColor: '#fff',
// // // // //         borderBottom: '1px solid #eee',
// // // // //         position: 'relative',
// // // // //         zIndex: 1000,
// // // // //       }}
// // // // //     >
// // // // //       <Grid
// // // // //         container
// // // // //         spacing={2}
// // // // //         wrap={isMobile ? 'nowrap' : 'wrap'}
// // // // //         justifyContent={isMobile ? 'flex-start' : 'center'}
// // // // //         sx={{
// // // // //           flexWrap: isMobile ? 'nowrap' : 'wrap',
// // // // //           overflowX: isMobile ? 'auto' : 'unset',
// // // // //           '&::-webkit-scrollbar': { display: 'none' },
// // // // //         }}
// // // // //       >
// // // // //         {categories.map((cat, index) => (
// // // // //           <Grid
// // // // //             item
// // // // //             key={index}
// // // // //             xs="auto"
// // // // //             onMouseEnter={
// // // // //               cat.hasDropdown ? (e) => handleMouseEnter(e, cat.subCategories) : null
// // // // //             }
// // // // //             onMouseLeave={cat.hasDropdown ? handleMouseLeave : null}
// // // // //             textAlign="center"
// // // // //             sx={{
// // // // //               cursor: 'pointer',
// // // // //               transition: 'transform 0.2s ease',
// // // // //               '&:hover': {
// // // // //                 transform: 'scale(1.05)',
// // // // //               },
// // // // //               minWidth: isMobile ? 90 : 120,
// // // // //               maxWidth: 140,
// // // // //             }}
// // // // //           >
// // // // //             <Box
// // // // //               component="img"
// // // // //               src={cat.image}
// // // // //               alt={cat.name}
// // // // //               sx={{
// // // // //                 width: 64,
// // // // //                 height: 64,
// // // // //                 objectFit: 'contain',
// // // // //                 mb: 1,
// // // // //               }}
// // // // //             />
// // // // //             <Typography
// // // // //               variant="body2"
// // // // //               fontWeight={600}
// // // // //               sx={{
// // // // //                 textTransform: 'capitalize',
// // // // //                 whiteSpace: 'nowrap',
// // // // //                 overflow: 'hidden',
// // // // //                 textOverflow: 'ellipsis',
// // // // //               }}
// // // // //             >
// // // // //               {cat.name}
// // // // //               {cat.hasDropdown && <span style={{ marginLeft: 4 }}>▼</span>}
// // // // //             </Typography>
// // // // //           </Grid>
// // // // //         ))}
// // // // //       </Grid>

// // // // //       {/* Dropdown Popper */}
// // // // //       <Popper
// // // // //         open={Boolean(anchorEl)}
// // // // //         anchorEl={anchorEl}
// // // // //         placement="bottom-start"
// // // // //         onMouseEnter={() => clearTimeout()}
// // // // //         onMouseLeave={handleMouseLeave}
// // // // //         sx={{ zIndex: 1200 }}
// // // // //       >
// // // // //         <Paper elevation={3} sx={{ mt: 1, p: 1, minWidth: 160 }}>
// // // // //           <List dense>
// // // // //             {subMenuItems.map((item, idx) => (
// // // // //               <ListItem Button key={idx} button>
// // // // //                 <ListItemText primary={item} />
// // // // //               </ListItem >
// // // // //             ))}
// // // // //           </List>
// // // // //         </Paper>
// // // // //       </Popper>
// // // // //     </Box>
// // // // //   );
// // // // // };

// // // // // export default CategoryMenu;


// // // // import React, { useState, useEffect } from 'react';
// // // // import {
// // // //   Box,
// // // //   Typography,
// // // //   Grid,
// // // //   Popper,
// // // //   Paper,
// // // //   List,
// // // //   ListItem,
// // // //   ListItemText,
// // // //   useMediaQuery
// // // // } from '@mui/material';
// // // // import { useTheme } from '@mui/material/styles';
// // // // import { BaseUrl } from './Baseurl';
// // // // import {getAllCategories} from './API/CApi';

// // // // const imageBaseUrl = `${BaseUrl}/file/downloadFile?fileName=`;  



// // // // const CategoryMenu = () => {
// // // //   const theme = useTheme();
// // // //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

// // // //   const [categories, setCategories] = useState([]);
// // // //   const [anchorEl, setAnchorEl] = useState(null);
// // // //   const [subMenuItems, setSubMenuItems] = useState([]);

// // // //   useEffect(() => {
// // // //     const fetchCategories = async () => {
// // // //       const data = await getAllCategories();
// // // //       setCategories(data);
// // // //     };
// // // //     fetchCategories();
// // // //     console.log("fetchCategories"+ fetchCategories);
// // // //   }, []);

// // // //   const handleMouseEnter = (event, subItems) => {
// // // //     setAnchorEl(event.currentTarget);
// // // //     setSubMenuItems(subItems || []);
// // // //   };

// // // //   const handleMouseLeave = () => {
// // // //     setAnchorEl(null);
// // // //     setSubMenuItems([]);
// // // //   };

// // // //   return (
// // // //     <Box sx={{ mt: '72px', px: 2, py: 2, backgroundColor: '#fff', borderBottom: '1px solid #eee', position: 'relative', zIndex: 1000 }}>
// // // //       <Grid
// // // //         container
// // // //         spacing={2}
// // // //         wrap={isMobile ? 'nowrap' : 'wrap'}
// // // //         justifyContent={isMobile ? 'flex-start' : 'center'}
// // // //         sx={{
// // // //           flexWrap: isMobile ? 'nowrap' : 'wrap',
// // // //           overflowX: isMobile ? 'auto' : 'unset',
// // // //           '&::-webkit-scrollbar': { display: 'none' },
// // // //         }}
// // // //       >
// // // //         {categories.map((cat, index) => (
// // // //           <Grid
// // // //             item
// // // //             key={cat.categoryId || index}
// // // //             xs="auto"
// // // //             onMouseEnter={(e) => handleMouseEnter(e, cat.subCategories)}
// // // //             onMouseLeave={handleMouseLeave}
// // // //             textAlign="center"
// // // //             sx={{
// // // //               cursor: 'pointer',
// // // //               transition: 'transform 0.2s ease',
// // // //               '&:hover': {
// // // //                 transform: 'scale(1.05)',
// // // //               },
// // // //               minWidth: isMobile ? 90 : 120,
// // // //               maxWidth: 140,
// // // //             }}
// // // //           >
// // // //             <Box
// // // //               component="img"
// // // //               src={cat.picPath ? `${imageBaseUrl}${cat.picPath}` : '/placeholder.jpg'} // fallback if no image
// // // //               alt={cat.categoryName}
// // // //               sx={{ width: 64, height: 64, objectFit: 'contain', mb: 1 }}
// // // //             />
// // // //             <Typography variant="body2" fontWeight={600} sx={{
// // // //               textTransform: 'capitalize',
// // // //               whiteSpace: 'nowrap',
// // // //               overflow: 'hidden',
// // // //               textOverflow: 'ellipsis',
// // // //             }}>
// // // //               {cat.categoryName}
// // // //               {Array.isArray(cat.subCategories) && cat.subCategories.length > 0 && (
// // // //                 <span style={{ marginLeft: 4 }}>▼</span>
// // // //               )}
// // // //             </Typography>
// // // //           </Grid>
// // // //         ))}
// // // //       </Grid>

// // // //       <Popper
// // // //         open={Boolean(anchorEl)}
// // // //         anchorEl={anchorEl}
// // // //         placement="bottom-start"
// // // //         onMouseEnter={() => clearTimeout()}
// // // //         onMouseLeave={handleMouseLeave}
// // // //         sx={{ zIndex: 1200 }}
// // // //       >
// // // //         <Paper elevation={3} sx={{ mt: 1, p: 1, minWidth: 160 }}>
// // // //           <List dense>
// // // //             {subMenuItems.map((item, idx) => (
// // // //               <ListItem key={idx} button>
// // // //                 <ListItemText primary={item} />
// // // //               </ListItem>
// // // //             ))}
// // // //           </List>
// // // //         </Paper>
// // // //       </Popper>
// // // //     </Box>
// // // //   );
// // // // };

// // // // export default CategoryMenu;




// // import React, { useEffect, useState } from "react";
// // import {
// //   Box,
// //   Typography,
// //   Grid,
// //   useMediaQuery
// // } from "@mui/material";
// // import { useTheme } from "@mui/material/styles";
// // import { getAllCategories } from "./API/CApi";
// // import { BaseUrl } from "./Baseurl";

// // const CategoryMenu = () => {
// //   const theme = useTheme();
// //   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

// //   const [categories, setCategories] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const fetchCategories = async () => {
// //       try {
// //         const data = await getAllCategories();
// //         setCategories(data);
// //       } catch (error) {
// //         console.error("Error fetching categories:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchCategories();
// //   }, []);

// //   if (loading) return <p>Loading...</p>;

// //   return (
// //     <Box
// //       sx={{
// //         mt: "72px",
// //         px: 2,
// //         py: 2,
// //         backgroundColor: "#fff",
// //         borderBottom: "1px solid #eee",
// //         position: "relative",
// //         zIndex: 1000,
// //       }}
// //     >
// //       <Grid
// //         container
// //         spacing={2}
// //         wrap={isMobile ? "nowrap" : "wrap"}
// //         justifyContent={isMobile ? "flex-start" : "center"}
// //         sx={{
// //           flexWrap: isMobile ? "nowrap" : "wrap",
// //           overflowX: isMobile ? "auto" : "unset",
// //           "&::-webkit-scrollbar": { display: "none" },
// //         }}
// //       >
// //         {categories.map((cat) => {
// //           // ✅ Construct image URL using downloadFile endpoint
// //           const imgSrc = cat.picPath
// //             ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(cat.picPath)}`
// //             : "/placeholder.jpg";

// //           return (
// //             <Grid
// //               item
// //               key={cat.categoryId}
// //               xs="auto"
// //               textAlign="center"
// //               sx={{
// //                 cursor: "pointer",
// //                 transition: "transform 0.2s ease",
// //                 "&:hover": {
// //                   transform: "scale(1.05)",
// //                 },
// //                 minWidth: isMobile ? 90 : 120,
// //                 maxWidth: 140,
// //               }}
// //             >
// //               <Box
// //                 component="img"
// //                 src={imgSrc}
// //                 alt={cat.categoryName}
// //                 sx={{
// //                   width: 64,
// //                   height: 64,
// //                   objectFit: "contain",
// //                   mb: 1,
// //                   borderRadius: "8px",
// //                   border: "1px solid #eee",
// //                   p: 0.5,
// //                   backgroundColor: "#fafafa",
// //                 }}
// //               />
// //               <Typography
// //                 variant="body2"
// //                 fontWeight={600}
// //                 sx={{
// //                   textTransform: "capitalize",
// //                   whiteSpace: "nowrap",
// //                   overflow: "hidden",
// //                   textOverflow: "ellipsis",
// //                 }}
// //               >
// //                 {cat.categoryName}
// //               </Typography>
// //               <Typography
// //                 variant="caption"
// //                 color="text.secondary"
// //                 sx={{
// //                   display: "-webkit-box",
// //                   WebkitLineClamp: 2,
// //                   WebkitBoxOrient: "vertical",
// //                   overflow: "hidden",
// //                 }}
// //               >
// //                 {/* {cat.description} */}
// //               </Typography>
// //             </Grid>
// //           );
// //         })}
// //       </Grid>
// //     </Box>
// //   );
// // };

// // export default CategoryMenu;
// import React, { useEffect, useState } from "react";
// import { Box, Typography, Grid, useMediaQuery } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import { getAllCategories } from "./API/CApi";
// import { BaseUrl } from "./Baseurl";
// import { Link } from "react-router-dom"; // ✅ import Link

// const CategoryMenu = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const data = await getAllCategories();
//         setCategories(data);
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCategories();
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <Box
//       sx={{
//         mt: "72px",
//         px: 2,
//         py: 2,
//         backgroundColor: "#fff",
//         borderBottom: "1px solid #eee",
//         position: "relative",
//         zIndex: 1000,
//       }}
//     >
//       <Grid
//         container
//         spacing={2}
//         wrap={isMobile ? "nowrap" : "wrap"}
//         justifyContent={isMobile ? "flex-start" : "center"}
//         sx={{
//           flexWrap: isMobile ? "nowrap" : "wrap",
//           overflowX: isMobile ? "auto" : "unset",
//           "&::-webkit-scrollbar": { display: "none" },
//         }}
//       >
//         {categories.map((cat) => {
//           const imgSrc = cat.picPath
//             ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
//                 cat.picPath
//               )}`
//             : "/placeholder.jpg";

//           return (
//             <Grid
//               item
//               key={cat.categoryId}
//               xs="auto"
//               textAlign="center"
//               sx={{
//                 cursor: "pointer",
//                 transition: "transform 0.2s ease",
//                 "&:hover": {
//                   transform: "scale(1.05)",
//                 },
//                 minWidth: isMobile ? 90 : 120,
//                 maxWidth: 140,
//               }}
//             >
//               {/* ✅ Wrap category in Link */}
//               <Link
//                 to={`/category/${cat.categoryId}`}
//                 style={{ textDecoration: "none", color: "inherit" }}
//               >
//                 <Box
//                   component="img"
//                   src={imgSrc}
//                   alt={cat.categoryName}
//                   sx={{
//                     width: 64,
//                     height: 64,
//                     objectFit: "contain",
//                     mb: 1,
//                     borderRadius: "8px",
//                     border: "1px solid #eee",
//                     p: 0.5,
//                     backgroundColor: "#fafafa",
//                   }}
//                 />
//                 <Typography
//                   variant="body2"
//                   fontWeight={600}
//                   sx={{
//                     textTransform: "capitalize",
//                     whiteSpace: "nowrap",
//                     overflow: "hidden",
//                     textOverflow: "ellipsis",
//                   }}
//                 >
//                   {cat.categoryName}
//                 </Typography>
//               </Link>
//             </Grid>
//           );
//         })}
//       </Grid>
//     </Box>
//   );
// };

// export default CategoryMenu;

import React, { useEffect, useState } from "react";
import { Box, Typography, Grid, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { getAllCategories } from "./API/CApi";
import { BaseUrl } from "./Baseurl";
import { Link } from "react-router-dom";

const CategoryMenu = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getAllCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <Box
      sx={{
        mt: "72px",
        px: 2,
        py: 2,
        backgroundColor: "#fff",
        borderBottom: "1px solid #eee",
        position: "relative",
        zIndex: 1000,
      }}
    >
      <Grid
        container
        spacing={2}
        wrap={isMobile ? "nowrap" : "wrap"}
        justifyContent={isMobile ? "flex-start" : "center"}
        sx={{
          flexWrap: isMobile ? "nowrap" : "wrap",
          overflowX: isMobile ? "auto" : "unset",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {categories.map((cat) => {
          const imgSrc = cat.picPath
            ? `${BaseUrl}/file/downloadFile/?filePath=${encodeURIComponent(
                cat.picPath
              )}`
            : "/placeholder.jpg";

          return (
            <Grid
              item
              key={cat.categoryId}
              xs="auto"
              textAlign="center"
              sx={{
                cursor: "pointer",
                transition: "transform 0.2s ease",
                "&:hover": {
                  transform: "scale(1.05)",
                },
                minWidth: isMobile ? 90 : 120,
                maxWidth: 140,
              }}
            >
              <Link
                to={`/category/${cat.categoryId}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Box
                  component="img"
                  src={imgSrc}
                  alt={cat.categoryName}
                  sx={{
                    width: 64,
                    height: 64,
                    objectFit: "contain",
                    mb: 1,
                    borderRadius: "8px",
                    border: "1px solid #eee",
                    p: 0.5,
                    backgroundColor: "#fafafa",
                  }}
                />
                <Typography
                  variant="body2"
                  fontWeight={600}
                  sx={{
                    textTransform: "capitalize",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {cat.categoryName}
                </Typography>
              </Link>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default CategoryMenu;

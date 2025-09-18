// // // // // // import React, { useState } from 'react';
// // // // // // import { Link, useNavigate } from 'react-router-dom';
// // // // // // import {
// // // // // //   AppBar,
// // // // // //   Toolbar,
// // // // // //   Box,
// // // // // //   IconButton,
// // // // // //   InputBase,
// // // // // //   Button,
// // // // // //   Typography,
// // // // // //   useMediaQuery,
// // // // // //   Drawer,
// // // // // //   List,
// // // // // //   ListItem,
// // // // // //   ListItemIcon,
// // // // // //   ListItemText,
// // // // // //   Divider,
// // // // // // } from '@mui/material';
// // // // // // import { styled, useTheme } from '@mui/material/styles';
// // // // // // import {
// // // // // //   Search,
// // // // // //   ShoppingCart,
// // // // // //   Storefront,
// // // // // //   PersonOutline,
// // // // // //   MoreVert,
// // // // // //   ArrowDropDown,
// // // // // //   LocalMall,
// // // // // //   AccountCircle,
// // // // // //   Star,
// // // // // //   FavoriteBorder,
// // // // // //   CardGiftcard,
// // // // // //   Redeem
// // // // // // } from '@mui/icons-material';
// // // // // // import Login from './Login';
// // // // // // import logo from '../images/logo.png';

// // // // // // const SearchBox = styled('div')(({ theme }) => ({
// // // // // //   backgroundColor: '#f0f5ff',
// // // // // //   borderRadius: 8,
// // // // // //   display: 'flex',
// // // // // //   alignItems: 'center',
// // // // // //   padding: '0 10px',
// // // // // //   marginLeft: 20,
// // // // // //   flex: 1,
// // // // // //   maxWidth: 700,
// // // // // // }));

// // // // // // const StyledInput = styled(InputBase)(() => ({
// // // // // //   marginLeft: 8,
// // // // // //   flex: 1,
// // // // // //   color: 'black',
// // // // // // }));

// // // // // // const hoverClickStyle = {
// // // // // //   textTransform: 'none',
// // // // // //   fontWeight: 500,
// // // // // //   color: 'black',
// // // // // //   transition: 'all 0.3s ease',
// // // // // //   '&:hover': {
// // // // // //     backgroundColor: '#2874f0',
// // // // // //     color: 'white',
// // // // // //     svg: { color: 'white' },
// // // // // //   },
// // // // // // };

// // // // // // const logoButtonStyle = {
// // // // // //   minWidth: 0,
// // // // // //   p: 1,
// // // // // //   borderRadius: '50%',
// // // // // //   transition: 'all 0.3s ease',
// // // // // //   '&:hover': {
// // // // // //     backgroundColor: '#2874f0',
// // // // // //     color: 'white',
// // // // // //     svg: { color: 'white' },
// // // // // //   },
// // // // // // };

// // // // // // const Navbar = () => {
// // // // // //   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
// // // // // //   const theme = useTheme();
// // // // // //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
// // // // // //   const navigate = useNavigate();
// // // // // //   const [loginOpen, setLoginOpen] = useState(false);
// // // // // //   const toggleDrawer = (open) => () => {
// // // // // //     setMobileDrawerOpen(open);
// // // // // //   };

// // // // // //   return (
// // // // // //     <>

// // // // // //       <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
// // // // // //         <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
// // // // // //           {/* Logo */}
// // // // // //           <Box sx={{ display: 'flex', alignItems: 'center' }}>
// // // // // //            <IconButton component={Link} to="/" sx={{ p: 0 }}>
// // // // // //   <Box
// // // // // //     component="img"
// // // // // //     src={logo}
// // // // // //     alt="Logo"
// // // // // //     sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
// // // // // //   />
// // // // // // </IconButton>

// // // // // //           </Box>

// // // // // //           {/* Search Box */}
// // // // // //           {!isMobile && (
// // // // // //             <SearchBox>
// // // // // //               <Search sx={{ color: 'black' }} />
// // // // // //               <StyledInput placeholder="Search for Products, Brands and More" />
// // // // // //             </SearchBox>
// // // // // //           )}

// // // // // //           {/* Right Action Buttons */}
// // // // // //           <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
// // // // // //             <Button
// // // // // //               onClick={() => navigate('/login')}
// // // // // //               startIcon={<PersonOutline />}
// // // // // //               sx={hoverClickStyle}
// // // // // //             >
// // // // // //               Login
// // // // // //             </Button>

// // // // // //             {!isMobile && (
// // // // // //               <>
// // // // // //                 <Box sx={{ ml: 2 }} />
// // // // // //                 <Button
// // // // // //                   component={Link}
// // // // // //                   to="/cart"
// // // // // //                   startIcon={<ShoppingCart />}
// // // // // //                   sx={hoverClickStyle}
// // // // // //                 >
// // // // // //                   Cart
// // // // // //                 </Button>
                
// // // // // //               </>
// // // // // //             )}

// // // // // //             {isMobile && (
// // // // // //               <IconButton sx={logoButtonStyle} onClick={toggleDrawer(true)}>
// // // // // //                 <MoreVert />
// // // // // //               </IconButton>
// // // // // //             )}
// // // // // //           </Box>

// // // // // //           {/* Mobile search */}
// // // // // //           {isMobile && (
// // // // // //             <Box sx={{ mt: 1, width: '100%' }}>
// // // // // //               <SearchBox sx={{ margin: '0 auto' }}>
// // // // // //                 <Search sx={{ color: 'black' }} />
// // // // // //                 <StyledInput placeholder="Search for Products, Brands and More" />
// // // // // //               </SearchBox>
// // // // // //             </Box>
// // // // // //           )}
// // // // // //         </Toolbar>
// // // // // //       </AppBar>

// // // // // //       {/* Mobile Drawer */}
// // // // // //       <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
// // // // // //         <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
// // // // // //           <List>
// // // // // //             <ListItem button component={Link} to="/cart">
// // // // // //               <ListItemIcon><ShoppingCart /></ListItemIcon>
// // // // // //               <ListItemText primary="Cart" />
// // // // // //             </ListItem>
           
// // // // // //           </List>
// // // // // //           <Divider />
// // // // // //           <List>
// // // // // //             <ListItem button>
// // // // // //               <ListItemIcon><AccountCircle /></ListItemIcon>
// // // // // //               <ListItemText primary="My Profile" />
// // // // // //             </ListItem>
// // // // // //             <ListItem button>
// // // // // //               <ListItemIcon><Star /></ListItemIcon>
// // // // // //               <ListItemText primary="Flipkart Plus Zone" />
// // // // // //             </ListItem>
// // // // // //             <ListItem button>
// // // // // //               <ListItemIcon><FavoriteBorder /></ListItemIcon>
// // // // // //               <ListItemText primary="Wishlist" />
// // // // // //             </ListItem>
// // // // // //             <ListItem button>
// // // // // //               <ListItemIcon><Redeem /></ListItemIcon>
// // // // // //               <ListItemText primary="Rewards" />
// // // // // //             </ListItem>
// // // // // //             <ListItem button>
// // // // // //               <ListItemIcon><CardGiftcard /></ListItemIcon>
// // // // // //               <ListItemText primary="Gift Cards" />
// // // // // //             </ListItem>
// // // // // //           </List>
// // // // // //         </Box>
// // // // // //       </Drawer>

// // // // // //     </>
// // // // // //   );
// // // // // // };

// // // // // // export default Navbar;

// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { Link, useNavigate } from 'react-router-dom';
// // // // // import {
// // // // //   AppBar,
// // // // //   Toolbar,
// // // // //   Box,
// // // // //   IconButton,
// // // // //   InputBase,
// // // // //   Button,
// // // // //   Typography,
// // // // //   useMediaQuery,
// // // // //   Drawer,
// // // // //   List,
// // // // //   ListItem,
// // // // //   ListItemIcon,
// // // // //   ListItemText,
// // // // //   Divider,
// // // // // } from '@mui/material';
// // // // // import { styled, useTheme } from '@mui/material/styles';
// // // // // import {
// // // // //   Search,
// // // // //   ShoppingCart,
// // // // //   PersonOutline,
// // // // //   MoreVert,
// // // // //   AccountCircle,
// // // // //   Star,
// // // // //   FavoriteBorder,
// // // // //   CardGiftcard,
// // // // //   Redeem
// // // // // } from '@mui/icons-material';
// // // // // import logo from '../images/logo.png';
// // // // // import { getUserByUserName } from './API/ProfileApi';// adjust path if needed

// // // // // const SearchBox = styled('div')(({ theme }) => ({
// // // // //   backgroundColor: '#f0f5ff',
// // // // //   borderRadius: 8,
// // // // //   display: 'flex',
// // // // //   alignItems: 'center',
// // // // //   padding: '0 10px',
// // // // //   marginLeft: 20,
// // // // //   flex: 1,
// // // // //   maxWidth: 700,
// // // // // }));

// // // // // const StyledInput = styled(InputBase)(() => ({
// // // // //   marginLeft: 8,
// // // // //   flex: 1,
// // // // //   color: 'black',
// // // // // }));

// // // // // const hoverClickStyle = {
// // // // //   textTransform: 'none',
// // // // //   fontWeight: 500,
// // // // //   color: 'black',
// // // // //   transition: 'all 0.3s ease',
// // // // //   '&:hover': {
// // // // //     backgroundColor: '#2874f0',
// // // // //     color: 'white',
// // // // //     svg: { color: 'white' },
// // // // //   },
// // // // // };

// // // // // const logoButtonStyle = {
// // // // //   minWidth: 0,
// // // // //   p: 1,
// // // // //   borderRadius: '50%',
// // // // //   transition: 'all 0.3s ease',
// // // // //   '&:hover': {
// // // // //     backgroundColor: '#2874f0',
// // // // //     color: 'white',
// // // // //     svg: { color: 'white' },
// // // // //   },
// // // // // };

// // // // // const Navbar = () => {
// // // // //   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
// // // // //   const [user, setUser] = useState(null);
// // // // //   const theme = useTheme();
// // // // //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
// // // // //   const navigate = useNavigate();

// // // // //   const toggleDrawer = (open) => () => {
// // // // //     setMobileDrawerOpen(open);
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     const token = localStorage.getItem("authToken");
// // // // //     const userName = localStorage.getItem("userName");

// // // // //     if (token && userName) {
// // // // //       getUserByUserName(userName)
// // // // //         .then((res) => {
// // // // //           setUser(res.data); // store full user object
// // // // //         })
// // // // //         .catch((err) => {
// // // // //           console.error("Failed to fetch user:", err);
// // // // //         });
// // // // //     }
// // // // //   }, []);

// // // // //   return (
// // // // //     <>
// // // // //       <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
// // // // //         <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
// // // // //           {/* Logo */}
// // // // //           <Box sx={{ display: 'flex', alignItems: 'center' }}>
// // // // //             <IconButton component={Link} to="/" sx={{ p: 0 }}>
// // // // //               <Box
// // // // //                 component="img"
// // // // //                 src={logo}
// // // // //                 alt="Logo"
// // // // //                 sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
// // // // //               />
// // // // //             </IconButton>
// // // // //           </Box>

// // // // //           {/* Search Box */}
// // // // //           {!isMobile && (
// // // // //             <SearchBox>
// // // // //               <Search sx={{ color: 'black' }} />
// // // // //               <StyledInput placeholder="Search for Products, Brands and More" />
// // // // //             </SearchBox>
// // // // //           )}

// // // // //           {/* Right Action Buttons */}
// // // // //           <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
// // // // //             {user ? (
// // // // //               <Typography sx={{ fontWeight: 600, color: "#2874f0" }}>
// // // // //                 Hi, {user.fullName || user.userName}
// // // // //               </Typography>
// // // // //             ) : (
// // // // //               <Button
// // // // //                 onClick={() => navigate('/login')}
// // // // //                 startIcon={<PersonOutline />}
// // // // //                 sx={hoverClickStyle}
// // // // //               >
// // // // //                 Login
// // // // //               </Button>
// // // // //             )}

// // // // //             {!isMobile && (
// // // // //               <>
// // // // //                 <Box sx={{ ml: 2 }} />
// // // // //                 <Button
// // // // //                   component={Link}
// // // // //                   to="/cart"
// // // // //                   startIcon={<ShoppingCart />}
// // // // //                   sx={hoverClickStyle}
// // // // //                 >
// // // // //                   Cart
// // // // //                 </Button>
// // // // //               </>
// // // // //             )}

// // // // //             {isMobile && (
// // // // //               <IconButton sx={logoButtonStyle} onClick={toggleDrawer(true)}>
// // // // //                 <MoreVert />
// // // // //               </IconButton>
// // // // //             )}
// // // // //           </Box>

// // // // //           {/* Mobile search */}
// // // // //           {isMobile && (
// // // // //             <Box sx={{ mt: 1, width: '100%' }}>
// // // // //               <SearchBox sx={{ margin: '0 auto' }}>
// // // // //                 <Search sx={{ color: 'black' }} />
// // // // //                 <StyledInput placeholder="Search for Products, Brands and More" />
// // // // //               </SearchBox>
// // // // //             </Box>
// // // // //           )}
// // // // //         </Toolbar>
// // // // //       </AppBar>

// // // // //       {/* Mobile Drawer */}
// // // // //       <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
// // // // //         <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
// // // // //           <List>
// // // // //             <ListItem button component={Link} to="/cart">
// // // // //               <ListItemIcon><ShoppingCart /></ListItemIcon>
// // // // //               <ListItemText primary="Cart" />
// // // // //             </ListItem>
// // // // //           </List>
// // // // //           <Divider />
// // // // //           <List>
// // // // //             <ListItem>
// // // // //               <ListItemIcon><AccountCircle /></ListItemIcon>
// // // // //               <ListItemText primary={user ? user.fullName || user.userName : "My Profile"} />
// // // // //             </ListItem>
// // // // //             <ListItem button>
// // // // //               <ListItemIcon><Star /></ListItemIcon>
// // // // //               <ListItemText primary="Flipkart Plus Zone" />
// // // // //             </ListItem>
// // // // //             <ListItem button>
// // // // //               <ListItemIcon><FavoriteBorder /></ListItemIcon>
// // // // //               <ListItemText primary="Wishlist" />
// // // // //             </ListItem>
// // // // //             <ListItem button>
// // // // //               <ListItemIcon><Redeem /></ListItemIcon>
// // // // //               <ListItemText primary="Rewards" />
// // // // //             </ListItem>
// // // // //             <ListItem button>
// // // // //               <ListItemIcon><CardGiftcard /></ListItemIcon>
// // // // //               <ListItemText primary="Gift Cards" />
// // // // //             </ListItem>
// // // // //           </List>
// // // // //         </Box>
// // // // //       </Drawer>
// // // // //     </>
// // // // //   );
// // // // // };

// // // // // export default Navbar;



// // // // import React, { useState, useEffect } from 'react';
// // // // import { Link, useNavigate } from 'react-router-dom';
// // // // import {
// // // //   AppBar,
// // // //   Toolbar,
// // // //   Box,
// // // //   IconButton,
// // // //   InputBase,
// // // //   Button,
// // // //   Typography,
// // // //   useMediaQuery,
// // // //   Drawer,
// // // //   List,
// // // //   ListItem,
// // // //   ListItemIcon,
// // // //   ListItemText,
// // // //   Divider,
// // // // } from '@mui/material';
// // // // import { styled, useTheme } from '@mui/material/styles';
// // // // import {
// // // //   Search,
// // // //   ShoppingCart,
// // // //   PersonOutline,
// // // //   MoreVert,
// // // //   AccountCircle,
// // // //   Star,
// // // //   FavoriteBorder,
// // // //   CardGiftcard,
// // // //   Redeem,
// // // //   Logout as LogoutIcon, // 👈 added
// // // // } from '@mui/icons-material';
// // // // import logo from '../images/logo.png';
// // // // import { getUserByUserName } from './API/ProfileApi'; // adjust path if needed

// // // // const SearchBox = styled('div')(({ theme }) => ({
// // // //   backgroundColor: '#f0f5ff',
// // // //   borderRadius: 8,
// // // //   display: 'flex',
// // // //   alignItems: 'center',
// // // //   padding: '0 10px',
// // // //   marginLeft: 20,
// // // //   flex: 1,
// // // //   maxWidth: 700,
// // // // }));

// // // // const StyledInput = styled(InputBase)(() => ({
// // // //   marginLeft: 8,
// // // //   flex: 1,
// // // //   color: 'black',
// // // // }));

// // // // const hoverClickStyle = {
// // // //   textTransform: 'none',
// // // //   fontWeight: 500,
// // // //   color: 'black',
// // // //   transition: 'all 0.3s ease',
// // // //   '&:hover': {
// // // //     backgroundColor: '#2874f0',
// // // //     color: 'white',
// // // //     svg: { color: 'white' },
// // // //   },
// // // // };

// // // // const logoButtonStyle = {
// // // //   minWidth: 0,
// // // //   p: 1,
// // // //   borderRadius: '50%',
// // // //   transition: 'all 0.3s ease',
// // // //   '&:hover': {
// // // //     backgroundColor: '#2874f0',
// // // //     color: 'white',
// // // //     svg: { color: 'white' },
// // // //   },
// // // // };

// // // // const Navbar = () => {
// // // //   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
// // // //   const [user, setUser] = useState(null);
// // // //   const theme = useTheme();
// // // //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
// // // //   const navigate = useNavigate();

// // // //   const toggleDrawer = (open) => () => {
// // // //     setMobileDrawerOpen(open);
// // // //   };

// // // //   useEffect(() => {
// // // //     const token = localStorage.getItem("authToken");
// // // //     const userName = localStorage.getItem("userName");

// // // //     if (token && userName) {
// // // //       getUserByUserName(userName)
// // // //         .then((res) => {
// // // //           setUser(res.data);
// // // //         })
// // // //         .catch((err) => {
// // // //           console.error("Failed to fetch user:", err);
// // // //         });
// // // //     }
// // // //   }, []);

// // // //   // ✅ Logout handler
// // // //   const handleLogout = () => {
// // // //     localStorage.removeItem("authToken");
// // // //     localStorage.removeItem("userName");
// // // //     setUser(null);
// // // //     navigate("/"); // redirect to homepage (you can change to /login if you prefer)
// // // //   };

// // // //   return (
// // // //     <>
// // // //       <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
// // // //         <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
// // // //           {/* Logo */}
// // // //           <Box sx={{ display: 'flex', alignItems: 'center' }}>
// // // //             <IconButton component={Link} to="/" sx={{ p: 0 }}>
// // // //               <Box
// // // //                 component="img"
// // // //                 src={logo}
// // // //                 alt="Logo"
// // // //                 sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
// // // //               />
// // // //             </IconButton>
// // // //           </Box>

// // // //           {/* Search Box */}
// // // //           {!isMobile && (
// // // //             <SearchBox>
// // // //               <Search sx={{ color: 'black' }} />
// // // //               <StyledInput placeholder="Search for Products, Brands and More" />
// // // //             </SearchBox>
// // // //           )}

// // // //           {/* Right Action Buttons */}
// // // //           <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
// // // //             {user ? (
// // // //               <>
// // // //                 <Typography sx={{ fontWeight: 600, color: "#2874f0" }}>
// // // //                   Hi, {user.fullName || user.userName}
// // // //                 </Typography>
// // // //                 <Button
// // // //                   onClick={handleLogout}
// // // //                   startIcon={<LogoutIcon />}
// // // //                   sx={hoverClickStyle}
// // // //                 >
// // // //                   Logout
// // // //                 </Button>
// // // //               </>
// // // //             ) : (
// // // //               <Button
// // // //                 onClick={() => navigate('/login')}
// // // //                 startIcon={<PersonOutline />}
// // // //                 sx={hoverClickStyle}
// // // //               >
// // // //                 Login
// // // //               </Button>
// // // //             )}

// // // //             {!isMobile && (
// // // //               <>
// // // //                 <Box sx={{ ml: 2 }} />
// // // //                 <Button
// // // //                   component={Link}
// // // //                   to="/cart"
// // // //                   startIcon={<ShoppingCart />}
// // // //                   sx={hoverClickStyle}
// // // //                 >
// // // //                   Cart
// // // //                 </Button>
// // // //               </>
// // // //             )}

// // // //             {isMobile && (
// // // //               <IconButton sx={logoButtonStyle} onClick={toggleDrawer(true)}>
// // // //                 <MoreVert />
// // // //               </IconButton>
// // // //             )}
// // // //           </Box>

// // // //           {/* Mobile search */}
// // // //           {isMobile && (
// // // //             <Box sx={{ mt: 1, width: '100%' }}>
// // // //               <SearchBox sx={{ margin: '0 auto' }}>
// // // //                 <Search sx={{ color: 'black' }} />
// // // //                 <StyledInput placeholder="Search for Products, Brands and More" />
// // // //               </SearchBox>
// // // //             </Box>
// // // //           )}
// // // //         </Toolbar>
// // // //       </AppBar>

// // // //       {/* Mobile Drawer */}
// // // //       <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
// // // //         <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
// // // //           <List>
// // // //             <ListItem button component={Link} to="/cart">
// // // //               <ListItemIcon><ShoppingCart /></ListItemIcon>
// // // //               <ListItemText primary="Cart" />
// // // //             </ListItem>
// // // //           </List>
// // // //           <Divider />
// // // //           <List>
// // // //             <ListItem>
// // // //               <ListItemIcon><AccountCircle /></ListItemIcon>
// // // //               <ListItemText primary={user ? user.fullName || user.userName : "My Profile"} />
// // // //             </ListItem>
// // // //             <ListItem button>
// // // //               <ListItemIcon><Star /></ListItemIcon>
// // // //               <ListItemText primary="Flipkart Plus Zone" />
// // // //             </ListItem>
// // // //             <ListItem button>
// // // //               <ListItemIcon><FavoriteBorder /></ListItemIcon>
// // // //               <ListItemText primary="Wishlist" />
// // // //             </ListItem>
// // // //             <ListItem button>
// // // //               <ListItemIcon><Redeem /></ListItemIcon>
// // // //               <ListItemText primary="Rewards" />
// // // //             </ListItem>
// // // //             <ListItem button>
// // // //               <ListItemIcon><CardGiftcard /></ListItemIcon>
// // // //               <ListItemText primary="Gift Cards" />
// // // //             </ListItem>
// // // //             {user && (
// // // //               <ListItem button onClick={handleLogout}>
// // // //                 <ListItemIcon><LogoutIcon /></ListItemIcon>
// // // //                 <ListItemText primary="Logout" />
// // // //               </ListItem>
// // // //             )}
// // // //           </List>
// // // //         </Box>
// // // //       </Drawer>
// // // //     </>
// // // //   );
// // // // };

// // // // export default Navbar;



// // // import React, { useState } from 'react';
// // // import { Link, useNavigate } from 'react-router-dom';
// // // import {
// // //   AppBar, Toolbar, Box, IconButton, InputBase, Button, Typography,
// // //   useMediaQuery, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider
// // // } from '@mui/material';
// // // import { styled, useTheme } from '@mui/material/styles';
// // // import { Search, ShoppingCart, PersonOutline, MoreVert, AccountCircle, Star, FavoriteBorder, CardGiftcard, Redeem, Logout as LogoutIcon } from '@mui/icons-material';
// // // import logo from '../images/logo.png';
// // // import { useUser } from './UserContext';

// // // const SearchBox = styled('div')(({ theme }) => ({
// // //   backgroundColor: '#f0f5ff',
// // //   borderRadius: 8,
// // //   display: 'flex',
// // //   alignItems: 'center',
// // //   padding: '0 10px',
// // //   marginLeft: 20,
// // //   flex: 1,
// // //   maxWidth: 700,
// // // }));

// // // const StyledInput = styled(InputBase)(() => ({
// // //   marginLeft: 8,
// // //   flex: 1,
// // //   color: 'black',
// // // }));

// // // const hoverClickStyle = {
// // //   textTransform: 'none',
// // //   fontWeight: 500,
// // //   color: 'black',
// // //   transition: 'all 0.3s ease',
// // //   '&:hover': {
// // //     backgroundColor: '#2874f0',
// // //     color: 'white',
// // //     svg: { color: 'white' },
// // //   },
// // // };

// // // const logoButtonStyle = {
// // //   minWidth: 0,
// // //   p: 1,
// // //   borderRadius: '50%',
// // //   transition: 'all 0.3s ease',
// // //   '&:hover': {
// // //     backgroundColor: '#2874f0',
// // //     color: 'white',
// // //     svg: { color: 'white' },
// // //   },
// // // };

// // // const Navbar = () => {
// // //   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
// // //   const { user, logout } = useUser();
// // //   const theme = useTheme();
// // //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
// // //   const navigate = useNavigate();

// // //   const toggleDrawer = (open) => () => setMobileDrawerOpen(open);

// // //   return (
// // //     <>
// // //       <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
// // //         <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
// // //           {/* Logo */}
// // //           <Box sx={{ display: 'flex', alignItems: 'center' }}>
// // //             <IconButton component={Link} to="/" sx={{ p: 0 }}>
// // //               <Box component="img" src={logo} alt="Logo" sx={{ height: 40, width: 'auto', objectFit: 'contain' }} />
// // //             </IconButton>
// // //           </Box>

// // //           {/* Search */}
// // //           {!isMobile && (
// // //             <SearchBox>
// // //               <Search sx={{ color: 'black' }} />
// // //               <StyledInput placeholder="Search for Products, Brands and More" />
// // //             </SearchBox>
// // //           )}

// // //           {/* Right Buttons */}
// // //           <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
// // //             {user ? (
// // //               <>
// // //                 <Typography sx={{ fontWeight: 600, color: "#2874f0" }}>
// // //                   Hi, {user.fullName || user.userName}
// // //                 </Typography>
// // //                 <Button onClick={logout} startIcon={<LogoutIcon />} sx={hoverClickStyle}>
// // //                   Logout
// // //                 </Button>
// // //               </>
// // //             ) : (
// // //               <Button onClick={() => navigate('/login')} startIcon={<PersonOutline />} sx={hoverClickStyle}>
// // //                 Login
// // //               </Button>
// // //             )}

// // //             {!isMobile && (
// // //               <Button component={Link} to="/cart" startIcon={<ShoppingCart />} sx={hoverClickStyle}>
// // //                 Cart
// // //               </Button>
// // //             )}

// // //             {isMobile && (
// // //               <IconButton sx={logoButtonStyle} onClick={toggleDrawer(true)}>
// // //                 <MoreVert />
// // //               </IconButton>
// // //             )}
// // //           </Box>

// // //           {/* Mobile search */}
// // //           {isMobile && (
// // //             <Box sx={{ mt: 1, width: '100%' }}>
// // //               <SearchBox sx={{ margin: '0 auto' }}>
// // //                 <Search sx={{ color: 'black' }} />
// // //                 <StyledInput placeholder="Search for Products, Brands and More" />
// // //               </SearchBox>
// // //             </Box>
// // //           )}
// // //         </Toolbar>
// // //       </AppBar>

// // //       {/* Mobile Drawer */}
// // //       <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
// // //         <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
// // //           <List>
// // //             <ListItem button component={Link} to="/cart">
// // //               <ListItemIcon><ShoppingCart /></ListItemIcon>
// // //               <ListItemText primary="Cart" />
// // //             </ListItem>
// // //           </List>
// // //           <Divider />
// // //           <List>
// // //             <ListItem>
// // //               <ListItemIcon><AccountCircle /></ListItemIcon>
// // //               <ListItemText primary={user ? user.fullName || user.userName : "My Profile"} />
// // //             </ListItem>
// // //             <ListItem button><ListItemIcon><Star /></ListItemIcon><ListItemText primary="Flipkart Plus Zone" /></ListItem>
// // //             <ListItem button><ListItemIcon><FavoriteBorder /></ListItemIcon><ListItemText primary="Wishlist" /></ListItem>
// // //             <ListItem button><ListItemIcon><Redeem /></ListItemIcon><ListItemText primary="Rewards" /></ListItem>
// // //             <ListItem button><ListItemIcon><CardGiftcard /></ListItemIcon><ListItemText primary="Gift Cards" /></ListItem>
// // //             {user && (
// // //               <ListItem button onClick={logout}>
// // //                 <ListItemIcon><LogoutIcon /></ListItemIcon>
// // //                 <ListItemText primary="Logout" />
// // //               </ListItem>
// // //             )}
// // //           </List>
// // //         </Box>
// // //       </Drawer>
// // //     </>
// // //   );
// // // };

// // // export default Navbar;

// // import React, { useState } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import {
// //   AppBar, Toolbar, Box, IconButton, InputBase, Button, Typography,
// //   useMediaQuery, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider
// // } from '@mui/material';
// // import { styled, useTheme } from '@mui/material/styles';
// // import {
// //   Search, ShoppingCart, PersonOutline, MoreVert, AccountCircle,
// //   Star, FavoriteBorder, CardGiftcard, Redeem, Logout as LogoutIcon
// // } from '@mui/icons-material';
// // import logo from '../images/logo.png';
// // import { useUser } from './UserContext';

// // const SearchBox = styled('div')(({ theme }) => ({
// //   backgroundColor: '#f0f5ff',
// //   borderRadius: 8,
// //   display: 'flex',
// //   alignItems: 'center',
// //   padding: '0 10px',
// //   marginLeft: 20,
// //   flex: 1,
// //   maxWidth: 700,
// // }));

// // const StyledInput = styled(InputBase)(() => ({
// //   marginLeft: 8,
// //   flex: 1,
// //   color: 'black',
// // }));

// // const hoverClickStyle = {
// //   textTransform: 'none',
// //   fontWeight: 500,
// //   color: 'black',
// //   transition: 'all 0.3s ease',
// //   '&:hover': {
// //     backgroundColor: '#2874f0',
// //     color: 'white',
// //     svg: { color: 'white' },
// //   },
// // };

// // const logoButtonStyle = {
// //   minWidth: 0,
// //   p: 1,
// //   borderRadius: '50%',
// //   transition: 'all 0.3s ease',
// //   '&:hover': {
// //     backgroundColor: '#2874f0',
// //     color: 'white',
// //     svg: { color: 'white' },
// //   },
// // };

// // const Navbar = () => {
// //   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
// //   const { user, logout } = useUser();
// //   const theme = useTheme();
// //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
// //   const navigate = useNavigate();

// //   const toggleDrawer = (open) => () => setMobileDrawerOpen(open);

// //   return (
// //     <>
// //       <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
// //         <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
// //           {/* Logo */}
// //           <Box sx={{ display: 'flex', alignItems: 'center' }}>
// //             <IconButton component={Link} to="/" sx={{ p: 0 }}>
// //               <Box
// //                 component="img"
// //                 src={logo}
// //                 alt="Logo"
// //                 sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
// //               />
// //             </IconButton>
// //           </Box>

// //           {/* Search */}
// //           {!isMobile && (
// //             <SearchBox>
// //               <Search sx={{ color: 'black' }} />
// //               <StyledInput placeholder="Search for Products, Brands and More" />
// //             </SearchBox>
// //           )}

// //           {/* Right Buttons */}
// //           <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
// //             {user ? (
// //               <>
// //                 {/* Show username always */}
// //                 {/* Profile Icon + Username below */}
// //     <Box sx={{ display: 'flex', alignItems: 'center', gap:0.5}}>
// //       <AccountCircle sx={{ fontSize: 20, color: "#1f2125ff" }} />
// //       <Typography sx={{ fontSize: 14, fontWeight: 400, color: "#121315ff" }}>
// //         {user.fullName || user.userName}
// //       </Typography>
// //     </Box>
// //                 {/* <Typography sx={{ fontWeight: 600, color: "#2874f0" }}>
// //                   Hi, {user.fullName || user.userName}
// //                 </Typography> */}
// //                 {/* Show Logout only on desktop */}
// //                 {!isMobile && (
// //                   <Button onClick={logout} startIcon={<LogoutIcon />} sx={hoverClickStyle}>
// //                     Logout
// //                   </Button>
// //                 )}
// //               </>
// //             ) : (
// //               <Button
// //                 onClick={() => navigate('/login')}
// //                 startIcon={<PersonOutline />}
// //                 sx={hoverClickStyle}
// //               >
// //                 Login
// //               </Button>
// //             )}

// //             {!isMobile && (
// //               <Button component={Link} to="/cart" startIcon={<ShoppingCart />} sx={hoverClickStyle}>
// //                 Cart
// //               </Button>
// //             )}

// //             {isMobile && (
// //               <IconButton sx={logoButtonStyle} onClick={toggleDrawer(true)}>
// //                 <MoreVert />
// //               </IconButton>
// //             )}
// //           </Box>

// //           {/* Mobile search */}
// //           {isMobile && (
// //             <Box sx={{ mt: 1, width: '100%' }}>
// //               <SearchBox sx={{ margin: '0 auto' }}>
// //                 <Search sx={{ color: 'black' }} />
// //                 <StyledInput placeholder="Search for Products, Brands and More" />
// //               </SearchBox>
// //             </Box>
// //           )}
// //         </Toolbar>
// //       </AppBar>

// //       {/* Mobile Drawer */}
// //       <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
// //         <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
// //           <List>
// //             <ListItem button component={Link} to="/cart">
// //               <ListItemIcon><ShoppingCart /></ListItemIcon>
// //               <ListItemText primary="Cart" />
// //             </ListItem>
// //           </List>
// //           <Divider />
// //           <List>
// //             <ListItem>
// //               <ListItemIcon><AccountCircle /></ListItemIcon>
// //               <ListItemText primary={user ? user.fullName || user.userName : "My Profile"} />
// //             </ListItem>
// //             <ListItem button><ListItemIcon><Star /></ListItemIcon><ListItemText primary="Flipkart Plus Zone" /></ListItem>
// //             <ListItem button><ListItemIcon><FavoriteBorder /></ListItemIcon><ListItemText primary="Wishlist" /></ListItem>
// //             <ListItem button><ListItemIcon><Redeem /></ListItemIcon><ListItemText primary="Rewards" /></ListItem>
// //             <ListItem button><ListItemIcon><CardGiftcard /></ListItemIcon><ListItemText primary="Gift Cards" /></ListItem>
// //             {user && (
// //               <ListItem button onClick={logout}>
// //                 <ListItemIcon><LogoutIcon /></ListItemIcon>
// //                 <ListItemText primary="Logout" />
// //               </ListItem>
// //             )}
// //           </List>
// //         </Box>
// //       </Drawer>
// //     </>
// //   );
// // };

// // export default Navbar;
// // import React, { useState } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import {
// //   AppBar, Toolbar, Box, IconButton, InputBase, Button, Typography,
// //   useMediaQuery, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider, Badge
// // } from '@mui/material';
// // import { styled, useTheme } from '@mui/material/styles';
// // import {
// //   Search, ShoppingCart, PersonOutline, MoreVert, AccountCircle,
// //   Star, FavoriteBorder, CardGiftcard, Redeem, Logout as LogoutIcon
// // } from '@mui/icons-material';
// // import logo from '../images/logo.png';
// // import { useUser } from './UserContext';
// // import { useCart } from './CartContext';   // ✅ import cart context

// // const SearchBox = styled('div')(({ theme }) => ({
// //   backgroundColor: '#f0f5ff',
// //   borderRadius: 8,
// //   display: 'flex',
// //   alignItems: 'center',
// //   padding: '0 10px',
// //   marginLeft: 20,
// //   flex: 1,
// //   maxWidth: 700,
// // }));

// // const StyledInput = styled(InputBase)(() => ({
// //   marginLeft: 8,
// //   flex: 1,
// //   color: 'black',
// // }));

// // const hoverClickStyle = {
// //   textTransform: 'none',
// //   fontWeight: 500,
// //   color: 'black',
// //   transition: 'all 0.3s ease',
// //   '&:hover': {
// //     backgroundColor: '#2874f0',
// //     color: 'white',
// //     svg: { color: 'white' },
// //   },
// // };

// // const logoButtonStyle = {
// //   minWidth: 0,
// //   p: 1,
// //   borderRadius: '50%',
// //   transition: 'all 0.3s ease',
// //   '&:hover': {
// //     backgroundColor: '#2874f0',
// //     color: 'white',
// //     svg: { color: 'white' },
// //   },
// // };

// // const Navbar = () => {
// //   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
// //   const { user, logout } = useUser();
// //   const { cartItems } = useCart();    // ✅ get cart items
// //   const theme = useTheme();
// //   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
// //   const navigate = useNavigate();

// //   const toggleDrawer = (open) => () => setMobileDrawerOpen(open);

// //   return (
// //     <>
// //       <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
// //         <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
// //           {/* Logo */}
// //           <Box sx={{ display: 'flex', alignItems: 'center' }}>
// //             <IconButton component={Link} to="/" sx={{ p: 0 }}>
// //               <Box
// //                 component="img"
// //                 src={logo}
// //                 alt="Logo"
// //                 sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
// //               />
// //             </IconButton>
// //           </Box>

// //           {/* Search */}
// //           {!isMobile && (
// //             <SearchBox>
// //               <Search sx={{ color: 'black' }} />
// //               <StyledInput placeholder="Search for Products, Brands and More" />
// //             </SearchBox>
// //           )}

// //           {/* Right Buttons */}
// //           <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
// //             {user ? (
// //               <>
// //                 {/* Profile Icon + Username */}
// //                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
// //                   <AccountCircle sx={{ fontSize: 20, color: "#1f2125ff" }} />
// //                   <Typography sx={{ fontSize: 14, fontWeight: 400, color: "#121315ff" }}>
// //                     {user.fullName || user.userName}
// //                   </Typography>
// //                 </Box>

// //                 {/* Logout only on desktop */}
// //                 {!isMobile && (
// //                   <Button onClick={logout} startIcon={<LogoutIcon />} sx={hoverClickStyle}>
// //                     Logout
// //                   </Button>
// //                 )}
// //               </>
// //             ) : (
// //               <Button
// //                 onClick={() => navigate('/login')}
// //                 startIcon={<PersonOutline />}
// //                 sx={hoverClickStyle}
// //               >
// //                 Login
// //               </Button>
// //             )}

// //             {/* Cart with Badge */}
// //             {!isMobile && (
// //               <Button
// //                 component={Link}
// //                 to="/cart"
// //                 sx={hoverClickStyle}
// //                 startIcon={
// //                   <Badge badgeContent={cartItems.length} color="error">
// //                     <ShoppingCart />
// //                   </Badge>
// //                 }
// //               >
// //                 Cart
// //               </Button>
// //             )}

// //             {isMobile && (
// //               <IconButton sx={logoButtonStyle} onClick={toggleDrawer(true)}>
// //                 <MoreVert />
// //               </IconButton>
// //             )}
// //           </Box>

// //           {/* Mobile search */}
// //           {isMobile && (
// //             <Box sx={{ mt: 1, width: '100%' }}>
// //               <SearchBox sx={{ margin: '0 auto' }}>
// //                 <Search sx={{ color: 'black' }} />
// //                 <StyledInput placeholder="Search for Products, Brands and More" />
// //               </SearchBox>
// //             </Box>
// //           )}
// //         </Toolbar>
// //       </AppBar>

// //       {/* Mobile Drawer */}
// //       <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
// //         <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
// //           <List>
// //             <ListItem button component={Link} to="/cart">
// //               <ListItemIcon>
// //                 <Badge badgeContent={cartItems.length} color="error">
// //                   <ShoppingCart />
// //                 </Badge>
// //               </ListItemIcon>
// //               <ListItemText primary="Cart" />
// //             </ListItem>
// //           </List>
// //           <Divider />
// //           <List>
// //             <ListItem>
// //               <ListItemIcon><AccountCircle /></ListItemIcon>
// //               <ListItemText primary={user ? user.fullName || user.userName : "My Profile"} />
// //             </ListItem>
// //             <ListItem button><ListItemIcon><Star /></ListItemIcon><ListItemText primary="Flipkart Plus Zone" /></ListItem>
// //             <ListItem button><ListItemIcon><FavoriteBorder /></ListItemIcon><ListItemText primary="Wishlist" /></ListItem>
// //             <ListItem button><ListItemIcon><Redeem /></ListItemIcon><ListItemText primary="Rewards" /></ListItem>
// //             <ListItem button><ListItemIcon><CardGiftcard /></ListItemIcon><ListItemText primary="Gift Cards" /></ListItem>
// //             {user && (
// //               <ListItem button onClick={logout}>
// //                 <ListItemIcon><LogoutIcon /></ListItemIcon>
// //                 <ListItemText primary="Logout" />
// //               </ListItem>
// //             )}
// //           </List>
// //         </Box>
// //       </Drawer>
// //     </>
// //   );
// // };

// // export default Navbar;

// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   AppBar, Toolbar, Box, IconButton, InputBase, Button, Typography,
//   useMediaQuery, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider, Badge
// } from '@mui/material';
// import { styled, useTheme } from '@mui/material/styles';
// import {
//   Search, ShoppingCart, PersonOutline, MoreVert, AccountCircle,
//   Star, FavoriteBorder, CardGiftcard, Redeem, Logout as LogoutIcon
// } from '@mui/icons-material';
// import logo from '../images/logo.png';
// import { useUser } from './UserContext';
// import { useCart } from './CartContext';   // ✅ import cart context

// const SearchBox = styled('div')(({ theme }) => ({
//   backgroundColor: '#f0f5ff',
//   borderRadius: 8,
//   display: 'flex',
//   alignItems: 'center',
//   padding: '0 10px',
//   marginLeft: 20,
//   flex: 1,
//   maxWidth: 700,
// }));

// const StyledInput = styled(InputBase)(() => ({
//   marginLeft: 8,
//   flex: 1,
//   color: 'black',
// }));

// const hoverClickStyle = {
//   textTransform: 'none',
//   fontWeight: 500,
//   color: 'black',
//   transition: 'all 0.3s ease',
//   '&:hover': {
//     backgroundColor: '#2874f0',
//     color: 'white',
//     svg: { color: 'white' },
//   },
// };

// const logoButtonStyle = {
//   minWidth: 0,
//   p: 1,
//   borderRadius: '50%',
//   transition: 'all 0.3s ease',
//   '&:hover': {
//     backgroundColor: '#2874f0',
//     color: 'white',
//     svg: { color: 'white' },
//   },
// };

// const Navbar = () => {
//   const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
//   const { user, logout } = useUser();
//   const { cartItems } = useCart();    // ✅ get cart items
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const navigate = useNavigate();

//   const toggleDrawer = (open) => () => setMobileDrawerOpen(open);

//   return (
//     <>
//       <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
//         <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
//           {/* Logo */}
//           <Box sx={{ display: 'flex', alignItems: 'center' }}>
//             <IconButton component={Link} to="/" sx={{ p: 0 }}>
//               <Box
//                 component="img"
//                 src={logo}
//                 alt="Logo"
//                 sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
//               />
//             </IconButton>
//           </Box>

//           {/* Search */}
//           {!isMobile && (
//             <SearchBox>
//               <Search sx={{ color: 'black' }} />
//               <StyledInput placeholder="Search for Products, Brands and More" />
//             </SearchBox>
//           )}

//           {/* Right Buttons */}
//           <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
//            {user ? (
//   <>
//     {/* Profile Icon + Username */}
//     <Box
//       sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}
//       onClick={isMobile ? toggleDrawer(true) : undefined}   // 👈 open drawer only on mobile
//     >
//       <AccountCircle sx={{ fontSize: 20, color: "#1f2125ff" }} />
//       <Typography sx={{ fontSize: 14, fontWeight: 400, color: "#121315ff" }}>
//         {user.fullName || user.userName}
//       </Typography>
//     </Box>

//     {/* Logout only on desktop */}
//     {!isMobile && (
//       <Button onClick={logout} startIcon={<LogoutIcon />} sx={hoverClickStyle}>
//         Logout
//       </Button>
//     )}
//   </>
// ) : (
//   <Button
//     onClick={() => isMobile ? toggleDrawer(true)() : navigate('/login')} // 👈 open drawer in mobile, login page in desktop
//     startIcon={<PersonOutline />}
//     sx={hoverClickStyle}
//   >
//     Login
//   </Button>
// )}

// {/* Cart with Badge (only desktop) */}
// {!isMobile && (
//   <Button
//     component={Link}
//     to="/cart"
//     sx={hoverClickStyle}
//     startIcon={
//       <Badge badgeContent={cartItems.length} color="error">
//         <ShoppingCart />
//       </Badge>
//     }
//   >
//     Cart
//   </Button>
// )}

           
//           </Box>

//           {/* Mobile search */}
//           {isMobile && (
//             <Box sx={{ mt: 1, width: '100%' }}>
//               <SearchBox sx={{ margin: '0 auto' }}>
//                 <Search sx={{ color: 'black' }} />
//                 <StyledInput placeholder="Search for Products, Brands and More" />
//               </SearchBox>
//             </Box>
//           )}
//         </Toolbar>
//       </AppBar>

//       {/* Mobile Drawer */}
//       <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
//         <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
//           <List>
//             <ListItem button component={Link} to="/cart">
//               <ListItemIcon>
//                 <Badge badgeContent={cartItems.length} color="error">
//                   <ShoppingCart />
//                 </Badge>
//               </ListItemIcon>
//               <ListItemText primary="Cart" />
//             </ListItem>
//           </List>
//           <Divider />
//           <List>
//             <ListItem>
//               <ListItemIcon><AccountCircle /></ListItemIcon>
//               <ListItemText primary={user ? user.fullName || user.userName : "My Profile"} />
//             </ListItem>
//             <ListItem button><ListItemIcon><Star /></ListItemIcon><ListItemText primary="Flipkart Plus Zone" /></ListItem>
//             <ListItem button><ListItemIcon><FavoriteBorder /></ListItemIcon><ListItemText primary="Wishlist" /></ListItem>
//             <ListItem button><ListItemIcon><Redeem /></ListItemIcon><ListItemText primary="Rewards" /></ListItem>
//             <ListItem button><ListItemIcon><CardGiftcard /></ListItemIcon><ListItemText primary="Gift Cards" /></ListItem>
//             {user && (
//               <ListItem button onClick={logout}>
//                 <ListItemIcon><LogoutIcon /></ListItemIcon>
//                 <ListItemText primary="Logout" />
//               </ListItem>
//             )}
//           </List>
//         </Box>
//       </Drawer>
//     </>
//   );
// };

// export default Navbar;
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar, Toolbar, Box, IconButton, InputBase, Typography,
  useMediaQuery, Drawer, List, ListItem, ListItemIcon, ListItemText,
  Divider, Badge, Menu, MenuItem
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import {
  Search, ShoppingCart, PersonOutline, AccountCircle,
  Star, FavoriteBorder, CardGiftcard, Redeem,
  Logout as LogoutIcon, Notifications
} from '@mui/icons-material';
import logo from '../images/logo.png';
import { useUser } from './UserContext';
import { useCart } from './CartContext';

const SearchBox = styled('div')(({ theme }) => ({
  backgroundColor: '#f0f5ff',
  borderRadius: 8,
  display: 'flex',
  alignItems: 'center',
  padding: '0 10px',
  marginLeft: 20,
  flex: 1,
  maxWidth: 700,
}));

const StyledInput = styled(InputBase)(() => ({
  marginLeft: 8,
  flex: 1,
  color: 'black',
}));

const hoverClickStyle = {
  textTransform: 'none',
  fontWeight: 500,
  color: 'black',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: '#2874f0',
    color: 'white',
    svg: { color: 'white' },
  },
};

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null); 
  const { user, logout } = useUser();
  const { cartItems } = useCart();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();

  const toggleDrawer = (open) => () => setMobileDrawerOpen(open);
  const openMenu = (event) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  // Common menu items
  const menuItems = [
    { icon: <AccountCircle />, label: user ? (user.fullName || user.userName) : "My Profile" },
    { icon: <Star />, label: "SuperCoin Zone" },
    { icon: <Redeem />, label: "Flipkart Plus Zone" },
    { icon: <ShoppingCart />, label: "Orders" },
    { icon: <FavoriteBorder />, label: "Wishlist" },
    { icon: <CardGiftcard />, label: "Coupons" },
    { icon: <CardGiftcard />, label: "Gift Cards" },
    { icon: <Notifications />, label: "Notifications" },
  ];

  // Handle login/profile click
  const handleProfileClick = (event) => {
    if (user) {
      // Already logged in → open menu/drawer
      isMobile ? toggleDrawer(true)() : openMenu(event);
    } else {
      // Not logged in → go to login page
      navigate('/login');
    }
  };

  return (
    <>
      <AppBar position="fixed" sx={{ backgroundColor: 'white', color: 'black', boxShadow: 1 }}>
        <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton component={Link} to="/" sx={{ p: 0 }}>
              <Box
                component="img"
                src={logo}
                alt="Logo"
                sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
              />
            </IconButton>
          </Box>

          {/* Search */}
          {!isMobile && (
            <SearchBox>
              <Search sx={{ color: 'black' }} />
              <StyledInput placeholder="Search for Products, Brands and More" />
            </SearchBox>
          )}

          {/* Right Buttons */}
          <Box sx={{ display: 'flex', alignItems: 'center', ml: -19, gap: 2, mt: isMobile ? 1 : 0 }}>
            <Box
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer' }}
              onClick={handleProfileClick}
            >
              {user ? (
                <>
                  <AccountCircle sx={{ fontSize: 20, color: "#1f2125ff" }} />
                  <Typography sx={{ fontSize: 14, fontWeight: 400, color: "#121315ff" }}>
                    {user.fullName || user.userName}
                  </Typography>
                </>
              ) : (
                <>
                  <PersonOutline />
                  <Typography sx={{ fontSize: 14 }}>Login</Typography>
                </>
              )}
            </Box>

            {/* Cart with Badge (desktop only) */}
            {!isMobile && (
              <Box
                component={Link}
                to="/cart"
                sx={{
                  ...hoverClickStyle,
                  display: 'flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                }}
              >
                <Badge badgeContent={cartItems?.length || 0} color="error">
  <ShoppingCart />
</Badge>

                <Typography>Cart</Typography>
              </Box>
            )}
          </Box>

          {/* Mobile search */}
          {isMobile && (
            <Box sx={{ mt: 1, width: '100%' }}>
              <SearchBox sx={{ margin: '0 auto' }}>
                <Search sx={{ color: 'black' }} />
                <StyledInput placeholder="Search for Products, Brands and More" />
              </SearchBox>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Desktop Menu */}
      {!isMobile && (
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
          {menuItems.map((item, index) => (
            <MenuItem key={index} onClick={closeMenu}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText>{item.label}</ListItemText>
            </MenuItem>
          ))}
          {user && (
            <MenuItem
              onClick={() => {
                logout();
                closeMenu();
              }}
            >
              <ListItemIcon><LogoutIcon /></ListItemIcon>
              <ListItemText>Logout</ListItemText>
            </MenuItem>
          )}
        </Menu>
      )}

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={mobileDrawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            <ListItem button component={Link} to="/cart">
              <ListItemIcon>
                <Badge badgeContent={cartItems.length} color="error">
                  <ShoppingCart />
                </Badge>
              </ListItemIcon>
              <ListItemText primary="Cart" />
            </ListItem>
          </List>
          <Divider />
          <List>
            {menuItems.map((item, index) => (
              <ListItem button key={index}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItem>
            ))}
            {user && (
              <ListItem button onClick={logout}>
                <ListItemIcon><LogoutIcon /></ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItem>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;

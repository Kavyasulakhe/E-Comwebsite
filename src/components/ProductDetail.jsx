



// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Typography,
//   Grid,
//   Button,
//   Paper,
//   Divider,
//   Chip,
//   Container,
//   useMediaQuery
// } from '@mui/material';
// import { useParams, useNavigate } from 'react-router-dom';
// import { useCart } from '../components/CartContext';
// import { getProductById } from '../components/API/ProductApi';
// import StarIcon from '@mui/icons-material/Star';
// import LocalOfferIcon from '@mui/icons-material/LocalOffer';
// import { useTheme } from '@mui/material/styles';

// const ProductDetail = () => {
//   const { productId } = useParams();
//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);
//   const [cartClicked, setCartClicked] = useState(false);
//   const [buyClicked, setBuyClicked] = useState(false);

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   // ✅ check if logged in
//   const isLoggedIn = !!localStorage.getItem("authToken");

//   useEffect(() => {
//     if (!productId) return;

//     getProductById(productId)
//       .then((data) => setProduct(data))
//       .catch((err) => console.error("Error fetching product details:", err));
//   }, [productId]);

//   if (!product) return <Typography>Loading product...</Typography>;

//   const handleAddToCart = () => {
//     if (!isLoggedIn) {
//       navigate("/login");   // redirect if not logged in
//       return;
//     }
//     addToCart({
//       id: product.productId,
//       name: product.productName,
//       price: product.sellingcost,
//       specification: product.specification,
//       image: product.productPicPath,
//     });
//     setCartClicked(true);
//   };

//   const handleBuyNow = () => {
//     if (!isLoggedIn) {
//       navigate("/login");   // redirect if not logged in
//       return;
//     }
//     setBuyClicked(true);
//     setTimeout(() => navigate("/cart"), 1000);
//   };

//   // ✅ Reusable Buttons
//   const ActionButtons = () => (
//     <Box mt={2} display="flex" justifyContent="center" flexWrap="wrap" gap={2}>
//       <Button
//         variant={cartClicked ? "contained" : "outlined"}
//         color={cartClicked ? "success" : "warning"}
//         onClick={handleAddToCart}
//         sx={{
//           flex:1,
//           fontSize: "14px",
//           padding: "12px 28px",
//           borderRadius: "10px",
//           transition: "all 0.3s ease",
//           "&:hover": {
//             backgroundColor: cartClicked ? "#2e7d32" : "#ff9800",
//             transform: "scale(1.08)",
//           },
//         }}
//       >
//         {cartClicked ? "✓ Added to Cart" : "🛒 ADD TO CART"}
//       </Button>

//       <Button
//         variant={buyClicked ? "contained" : "outlined"}
//         color={buyClicked ? "success" : "primary"}
//         onClick={handleBuyNow}
//         sx={{
//           flex:1,
//           fontSize: "14px",
//           padding: "12px 28px",
//           borderRadius: "10px",
//           transition: "all 0.3s ease",
//           "&:hover": {
//             backgroundColor: buyClicked ? "#2e7d32" : "#1976d2",
//             color: "#101215ff",
//             transform: "scale(1.08)",
//           },
//         }}
//       >
//         {buyClicked ? "✓ Proceeding..." : "⚡ BUY NOW"}
//       </Button>
//     </Box>
//   );

//   return (
//     <Container maxWidth="lg" sx={{ p: { xs: 2, sm: 4 }, mt: { xs: 6, sm: 10 } }}>
//       <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 } }}>
//         <Grid container spacing={4} justifyContent="center">
//           {/* LEFT: Image */}
//           <Grid item xs={12} md={5} sx={{ textAlign: "center" }}>
//             <Box
//               component="img"
//               src={product.productPicPath}
//               alt={product.productName}
//               sx={{
//                 width: { xs: "100%", sm: 500 },
//                 maxWidth: { xs: "auto", sm: 500 }, 
//                 height:{ xs: "auto", sm: 500 }, 
//                 maxHeight: { xs: 300, sm: 500 },
//                 objectFit: "contain",
//                 borderRadius: 2,
//                 mx: "auto",
//                 display: "block",
//               }}
//             />
//             {/* Show buttons here only on desktop */}
//             {!isMobile && <ActionButtons />}
//           </Grid>

//           {/* RIGHT: Product Info */}
//           <Grid item xs={12} md={7}>
//             <Typography variant="h6">{product.productName}</Typography>

//             <Box display="flex" alignItems="center" mt={1}>
//               <Chip
//                 icon={<StarIcon sx={{ color: "white" }} />}
//                 label="4.1"
//                 size="small"
//                 sx={{ backgroundColor: "green", color: "white", mr: 1 }}
//               />
//               <Typography variant="body2" color="text.secondary">
//                 160,045 Ratings & 12,406 Reviews
//               </Typography>
//             </Box>

//             <Divider sx={{ my: 2 }} />

//             <Typography variant="h6" color="green">
//               Special price
//             </Typography>
//             <Box display="flex" alignItems="center" gap={2} mt={1} flexWrap="wrap">
//               <Typography variant="h4">₹{product.sellingcost}</Typography>
//               <Typography variant="body1" color="text.secondary">
//                 <s>₹{product.productMrp}</s>
//               </Typography>
//               <Typography variant="body1" sx={{ color: "green" }}>
//                 {product.discount}% off
//               </Typography>
//             </Box>

//             <Divider sx={{ my: 2 }} />

//             <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
//               Specification
//             </Typography>
//             <Typography variant="body2" color="text.secondary" mb={2}>
//               {product.specification}
//             </Typography>

//             <Divider sx={{ my: 2 }} />

//             <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
//               Available offers
//             </Typography>
//             {[
//               "5% cashback on Flipkart Axis Bank Credit Card",
//               "5% cashback on Axis Bank Flipkart Debit Card",
//               "10% off up to ₹1500 on Axis Bank Credit Card EMI Txn",
//               "Extra 23% off (price inclusive of cashback/coupon)",
//             ].map((offer, i) => (
//               <Box display="flex" alignItems="center" gap={1} key={i} mb={0.5}>
//                 <LocalOfferIcon fontSize="small" sx={{ color: "green" }} />
//                 <Typography variant="body2">
//                   {offer} <a href="#">T&C</a>
//                 </Typography>
//               </Box>
//             ))}

//             {/* ✅ Show buttons below product details in mobile */}
//             {isMobile && <ActionButtons />}
//           </Grid>
//         </Grid>
//       </Paper>
//     </Container>
//   );
// };

// export default ProductDetail;

//correct code

// import React, { useState, useEffect } from 'react';
// import {
//   Box,
//   Typography,
//   Grid,
//   Button,
//   Paper,
//   Divider,
//   Chip,
//   Container,
//   useMediaQuery
// } from '@mui/material';
// import { useParams, useNavigate } from 'react-router-dom';
// import { useCart } from './CartContext';
// import { getProductById } from './API/ProductApi';
// import StarIcon from '@mui/icons-material/Star';
// import LocalOfferIcon from '@mui/icons-material/LocalOffer';
// import { useTheme } from '@mui/material/styles';

// const ProductDetail = () => {
//   const { productId } = useParams();
//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);
//   const [cartClicked, setCartClicked] = useState(false);
//   const [buyClicked, setBuyClicked] = useState(false);

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
//   const isLoggedIn = !!localStorage.getItem("authToken");

//   useEffect(() => {
//     if (!productId) return;

//     getProductById(productId)
//       .then((data) => setProduct(data))
//       .catch((err) => console.error("Error fetching product:", err));
//   }, [productId]);

//   if (!product) return <Typography>Loading product...</Typography>;

//   const handleAddToCart = async () => {
//     if (!isLoggedIn) {
//       navigate("/login");
//       return;
//     }
//     await addToCart({
//       id: product.productId,
//       name: product.productName,
//       price: product.sellingcost,
//       specification: product.specification,
//       image: product.productPicPath,
//     });
//     setCartClicked(true);
//   };

//   const handleBuyNow = async () => {
//     if (!isLoggedIn) {
//       navigate("/login");
//       return;
//     }
//     await addToCart({
//       id: product.productId,
//       name: product.productName,
//       price: product.sellingcost,
//       specification: product.specification,
//       image: product.productPicPath,
//     });
//     setBuyClicked(true);
//     setTimeout(() => navigate("/cart"), 1000);
//   };

//   const ActionButtons = () => (
//     <Box mt={2} display="flex" justifyContent="center" flexWrap="wrap" gap={2}>
//       <Button
//         variant={cartClicked ? "contained" : "outlined"}
//         color={cartClicked ? "success" : "warning"}
//         onClick={handleAddToCart}
//         sx={{
//           flex:1,
//           fontSize: "14px",
//           padding: "12px 28px",
//           borderRadius: "10px",
//           "&:hover": {
//             backgroundColor: cartClicked ? "#2e7d32" : "#ff9800",
//           },
//         }}
//       >
//         {cartClicked ? "✓ Added to Cart" : "🛒 ADD TO CART"}
//       </Button>

//       <Button
//         variant={buyClicked ? "contained" : "outlined"}
//         color={buyClicked ? "success" : "primary"}
//         onClick={handleBuyNow}
//         sx={{
//           flex:1,
//           fontSize: "14px",
//           padding: "12px 28px",
//           borderRadius: "10px",
//           "&:hover": {
//             backgroundColor: buyClicked ? "#2e7d32" : "#1976d2",
//             color: "#101215ff",
//           },
//         }}
//       >
//         {buyClicked ? "✓ Proceeding..." : "⚡ BUY NOW"}
//       </Button>
//     </Box>
//   );

//   return (
//     <Container maxWidth="lg" sx={{ p: { xs: 2, sm: 4 }, mt: { xs: 6, sm: 10 } }}>
//       <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 } }}>
//         <Grid container spacing={4} justifyContent="center">
//           {/* LEFT: Image */}
//           <Grid item xs={12} md={5} sx={{ textAlign: "center" }}>
//             <Box
//               component="img"
//               src={product.productPicPath}
//               alt={product.productName}
//               sx={{
//                 width: { xs: "100%", sm: 500 },
//                 height:{ xs: "auto", sm: 500 }, 
//                 objectFit: "contain",
//                 borderRadius: 2,
//                 mx: "auto",
//                 display: "block",
//               }}
//             />
//             {!isMobile && <ActionButtons />}
//           </Grid>

//           {/* RIGHT: Product Info */}
//           <Grid item xs={12} md={7}>
//             <Typography variant="h6">{product.productName}</Typography>

//             <Box display="flex" alignItems="center" mt={1}>
//               <Chip
//                 icon={<StarIcon sx={{ color: "white" }} />}
//                 label="4.1"
//                 size="small"
//                 sx={{ backgroundColor: "green", color: "white", mr: 1 }}
//               />
//               <Typography variant="body2" color="text.secondary">
//                 160,045 Ratings & 12,406 Reviews
//               </Typography>
//             </Box>

//             <Divider sx={{ my: 2 }} />

//             <Typography variant="h6" color="green">
//               Special price
//             </Typography>
//             <Box display="flex" alignItems="center" gap={2} mt={1} flexWrap="wrap">
//               <Typography variant="h4">₹{product.sellingcost}</Typography>
//               <Typography variant="body1" color="text.secondary">
//                 <s>₹{product.productMrp}</s>
//               </Typography>
//               <Typography variant="body1" sx={{ color: "green" }}>
//                 {product.discount}% off
//               </Typography>
//             </Box>

//             <Divider sx={{ my: 2 }} />

//             <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
//               Specification
//             </Typography>
//             <Typography variant="body2" color="text.secondary" mb={2}>
//               {product.specification}
//             </Typography>

//             <Divider sx={{ my: 2 }} />

//             <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
//               Available offers
//             </Typography>
//             {[
//               "5% cashback on Flipkart Axis Bank Credit Card",
//               "5% cashback on Axis Bank Flipkart Debit Card",
//               "10% off up to ₹1500 on Axis Bank Credit Card EMI Txn",
//               "Extra 23% off (price inclusive of cashback/coupon)",
//             ].map((offer, i) => (
//               <Box display="flex" alignItems="center" gap={1} key={i} mb={0.5}>
//                 <LocalOfferIcon fontSize="small" sx={{ color: "green" }} />
//                 <Typography variant="body2">
//                   {offer} <a href="#">T&C</a>
//                 </Typography>
//               </Box>
//             ))}

//             {isMobile && <ActionButtons />}
//           </Grid>
//         </Grid>
//       </Paper>
//     </Container>
//   );
// };

// export default ProductDetail;
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Paper,
  Divider,
  Chip,
  Container,
  useMediaQuery
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { getProductById } from './API/ProductApi';
import StarIcon from '@mui/icons-material/Star';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { useTheme } from '@mui/material/styles';
import { BaseUrl } from './Baseurl'; // ✅ import BaseUrl

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [cartClicked, setCartClicked] = useState(false);
  const [buyClicked, setBuyClicked] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isLoggedIn = !!localStorage.getItem("authToken");

  const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

  useEffect(() => {
    if (!productId) return;

    getProductById(productId)
      .then((data) => setProduct(data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [productId]);

  if (!product) return <Typography>Loading product...</Typography>;

  // ✅ Build image URL correctly
  const imageUrl = `${imageBaseUrl}${encodeURIComponent(product.productPicPath)}`;

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    await addToCart({
      id: product.productId,
      name: product.productName,
      price: product.sellingcost,
      specification: product.specification,
      image: imageUrl, // ✅ store correct image url in cart
    });
    setCartClicked(true);
  };

  const handleBuyNow = async () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    await addToCart({
      id: product.productId,
      name: product.productName,
      price: product.sellingcost,
      specification: product.specification,
      image: imageUrl, // ✅ same fix here
    });
    setBuyClicked(true);
    setTimeout(() => navigate("/cart"), 1000);
  };

  const ActionButtons = () => (
    <Box mt={2} display="flex" justifyContent="center" flexWrap="wrap" gap={2}>
      <Button
        variant={cartClicked ? "contained" : "outlined"}
        color={cartClicked ? "success" : "warning"}
        onClick={handleAddToCart}
        sx={{
          flex:1,
          fontSize: "14px",
          padding: "12px 28px",
          borderRadius: "10px",
          "&:hover": {
            backgroundColor: cartClicked ? "#2e7d32" : "#ff9800",
          },
        }}
      >
        {cartClicked ? "✓ Added to Cart" : "🛒 ADD TO CART"}
      </Button>

      <Button
        variant={buyClicked ? "contained" : "outlined"}
        color={buyClicked ? "success" : "primary"}
        onClick={handleBuyNow}
        sx={{
          flex:1,
          fontSize: "14px",
          padding: "12px 28px",
          borderRadius: "10px",
          "&:hover": {
            backgroundColor: buyClicked ? "#2e7d32" : "#1976d2",
            color: "#101215ff",
          },
        }}
      >
        {buyClicked ? "✓ Proceeding..." : "⚡ BUY NOW"}
      </Button>
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ p: { xs: 2, sm: 4 }, mt: { xs: 6, sm: 10 } }}>
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 } }}>
        <Grid container spacing={4} justifyContent="center">
          {/* LEFT: Image */}
          <Grid item xs={12} md={5} sx={{ textAlign: "center" }}>
            <Box
              component="img"
              src={imageUrl} // ✅ use fixed image url
              alt={product.productName}
              sx={{
                width: { xs: "100%", sm: 500 },
                height:{ xs: "auto", sm: 500 }, 
                objectFit: "contain",
                borderRadius: 2,
                mx: "auto",
                display: "block",
              }}
            />
            {!isMobile && <ActionButtons />}
          </Grid>

          {/* RIGHT: Product Info */}
          <Grid item xs={12} md={7}>
            <Typography variant="h6">{product.productName}</Typography>

            <Box display="flex" alignItems="center" mt={1}>
              <Chip
                icon={<StarIcon sx={{ color: "white" }} />}
                label="4.1"
                size="small"
                sx={{ backgroundColor: "green", color: "white", mr: 1 }}
              />
              <Typography variant="body2" color="text.secondary">
                160,045 Ratings & 12,406 Reviews
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" color="green">
              Special price
            </Typography>
            <Box display="flex" alignItems="center" gap={2} mt={1} flexWrap="wrap">
              <Typography variant="h4">₹{product.sellingcost}</Typography>
              <Typography variant="body1" color="text.secondary">
                <s>₹{product.productMrp}</s>
              </Typography>
              <Typography variant="body1" sx={{ color: "green" }}>
                {product.discount}% off
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Specification
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              {product.specification}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Available offers
            </Typography>
            {[
              "5% cashback on Flipkart Axis Bank Credit Card",
              "5% cashback on Axis Bank Flipkart Debit Card",
              "10% off up to ₹1500 on Axis Bank Credit Card EMI Txn",
              "Extra 23% off (price inclusive of cashback/coupon)",
            ].map((offer, i) => (
              <Box display="flex" alignItems="center" gap={1} key={i} mb={0.5}>
                <LocalOfferIcon fontSize="small" sx={{ color: "green" }} />
                <Typography variant="body2">
                  {offer} <a href="#">T&C</a>
                </Typography>
              </Box>
            ))}

            {isMobile && <ActionButtons />}
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProductDetail;

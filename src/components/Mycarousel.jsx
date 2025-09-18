// // import React from 'react';
// // import Carousel from 'react-material-ui-carousel';
// // import { Paper, Typography, Box } from '@mui/material';

// // import sky from '../images/sky.jpg';
// // import purple from '../images/purple.webp';
// // import realme from '../images/realme.jpeg';
// // import lap from '../images/lap.jpg';

// // const items = [
// //   {
// //     image: sky,
// //     label: 'Beds',
// //     price: 'From ₹8,999',
// //   },
 
// //   {
// //     image: purple,
// //     label: 'Dining Sets',
// //     price: 'From ₹15,999',
// //   },
// //   {
// //     image: realme,
// //     label: 'Mobile',
// //     price: 'From ₹12,000',
// //   },
// //    {
// //     image: lap,
// //     label: 'laptop',
// //     price: 'From ₹9,499',
// //   },
// // ];

// // export default function MyCarousel() {
// //   return (
// //     <Carousel
// //       autoPlay
// //       interval={4000}
// //       navButtonsAlwaysVisible
// //       indicators
// //       navButtonsProps={{
// //         style: {
// //           backgroundColor: '#1976d2',
// //           borderRadius: 0,
// //           height: 40,
// //           width: 40,
// //         },
// //       }}
// //     >
// //       {items.map((item, i) => (
// //         <Paper key={i} sx={{ position: 'relative' }}>
// //           <Box
// //             component="img"
// //             src={item.image}
// //             alt={item.label}
// //             sx={{
// //               width: '100%',
// //               height: { xs: 150, sm: 180, md: 220 }, // ⬅️ Reduced height
// //               objectFit: 'cover',
// //             }}
// //           />
// //           <Typography
// //             variant="subtitle1"
// //             sx={{
// //               position: 'absolute',
// //               bottom: 12,
// //               left: 12,
// //               color: 'white',
// //               backgroundColor: 'rgba(0,0,0,0.5)',
// //               px: 1.5,
// //               py: 0.5,
// //               borderRadius: 1,
// //               fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
// //             }}
// //           >
// //             {item.label} — {item.price}
// //           </Typography>
// //         </Paper>
// //       ))}
// //     </Carousel>
// //   );
// // }

// // import React, { useEffect, useState } from 'react';
// // import Carousel from 'react-material-ui-carousel';
// // import { Paper, Typography, Box } from '@mui/material';
// // import { getCustomerCarouselItems } from '../components/API/CustomerAPI';
// // import { BaseUrl } from './Baseurl';

// // const BASE_IMAGE_URL = `${BaseUrl}/file/downloadFile?filePath=`; // ✅ Replace with your backend domain

// // export default function MyCarousel() {
// //   const [items, setItems] = useState([]);

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const data = await getCustomerCarouselItems();
// //         if (Array.isArray(data)) {
// //           const transformed = data.map(item => ({
// //             ...item,
// //             imageUrl: `${BASE_IMAGE_URL}${encodeURIComponent(item.filePath)}`
// //           }));
// //           setItems(transformed);
// //         } else {
// //           console.error("Expected array but got:", data);
// //           setItems([]);
// //         }
// //       } catch (error) {
// //         console.error("Failed to load carousel items:", error);
// //       }
// //     };

// //     fetchData();
// //   }, []);

// //   return (
// //     <Box sx={{ maxWidth: '100%', mx: 'auto', mt: 4 }}>
// //       <Carousel autoPlay animation="fade" indicators={false}>
// //         {items.map((item, index) => (
// //           <Paper key={index} sx={{ p: 2, textAlign: 'center' }}>
// //             <img
// //               src={item.imageUrl}
// //               alt={item.advertisementName}
// //               style={{ width: '100%', height: 'auto', maxHeight: 400, objectFit: 'cover' }}
// //             />
// //             <Typography variant="h6">{item.advertisementName}</Typography>
// //             <Typography variant="body2">{item.description}</Typography>
// //           </Paper>
// //         ))}
// //       </Carousel>
// //     </Box>
// //   );
// // }

// import React, { useState, useEffect } from 'react';
// import Box from '@mui/material/Box';
// import Grid from '@mui/material/Grid';
// import { Carousel } from 'react-responsive-carousel';
// import 'react-responsive-carousel/lib/styles/carousel.min.css';
//  import { getCustomerCarouselItems } from '../components/API/CustomerAPI';
// import { BaseUrl } from './Baseurl';

 
// const Mycarousel = () => {
//   const [advertisement, setAdvertisement] = useState([]);
//   const [loading, setLoading] = useState(true);
 
//   // const user = JSON.parse(sessionStorage.getItem('userData'));
//   // const headers = {
//   //   'Content-type': 'application/json',
//   //   Authorization: 'Bearer ' + user.accessToken
//   // };
// //   const storedUser = sessionStorage.getItem('userData');
// // const user = storedUser ? JSON.parse(storedUser) : null;

// // const headers = {
// //   'Content-type': 'application/json',
// //   ...(user?.accessToken && { Authorization: 'Bearer ' + user.accessToken })
// // };

// const user = JSON.parse(sessionStorage.getItem('user'));
//  console.log("user : "+user);
 
//   const headers = {
//     'Content-type': 'application/json',
//     Authorization: 'Bearer ' + user?.accessToken
//   };

 
//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;
 
//   const fetchData = async () => {
//     try {
//       const res = await getCustomerCarouselItems(headers);
//       const fetchedData = res.data;
 
//       if (Array.isArray(fetchedData)) {
//         const formattedData = fetchedData.map((item) => ({
//           advertisementId: item.advertisementId,
//           bannerImage: item.filePath ? `${imageBaseUrl}${item.filePath}` : null
//         }));
//         setAdvertisement(formattedData);
//       } else {
//         setAdvertisement([]);
//       }
//     } catch (error) {
//       console.error('Error fetching banner data:', error);
//       setAdvertisement([]);
//     } finally {
//       setLoading(false);
//     }
//   };
 
//   useEffect(() => {
//     fetchData();
//   }, []);
 
//   return (
//     <Box sx={{
//       marginTop: "5px",
//       width: '100%',
//       maxWidth: '100%',
//       overflow: 'hidden',
//        maxHeight: '380px',
//     }}>
//       <Grid container direction="column">
//         <Grid item xs={12}>
//           {loading ? (
//             <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>
//           ) : advertisement.length > 0 ? (
//             <Carousel
//               showThumbs={false}
//               infiniteLoop
//               autoPlay
//               interval={3000}
//               transitionTime={500}
//               showStatus={false}
//               dynamicHeight={false}
//               emulateTouch={true}
//               swipeable={true}
//               useKeyboardArrows={true}
//             >
//               {advertisement.map((ad) =>
//                 ad.bannerImage ? (
//                   <div key={ad.advertisementId}>
//                     <img
//                       src={ad.bannerImage}
//                       alt={`Banner ${ad.advertisementId}`}
//                       style={{
//                         width: '100%',
//                         height: 'auto',
//                         maxHeight: '380px',
//                         // objectFit: 'contain',
//                         objectFit: 'cover',
//                         display: 'block'
//                       }}
//                       loading="lazy"
//                     />
//                   </div>
//                 ) : null
//               )}
//             </Carousel>
//           ) : (
//             <div style={{ textAlign: 'center', padding: '20px' }}>No Banners Available</div>
//           )}
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };
 
// export default Mycarousel;

// import React, { useEffect, useState } from 'react';
// import { Carousel } from 'react-responsive-carousel';
// import 'react-responsive-carousel/lib/styles/carousel.min.css';
// import axios from 'axios';
// import { BaseUrl } from './Baseurl';
// import { getCustomerCarouselItems } from './API/CustomerAPI';
// const Mycarousel = () => {
//   const [banners, setBanners] = useState([]);
//   const [advertisement, setAdvertisement] = useState([]);
//   const [loading, setLoading] = useState(true);
 

//   const user = JSON.parse(sessionStorage.getItem('userData'));
//   const headers = {
//     'Content-type': 'application/json',
//   };

//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;
//  const fetchData = async () => {
//     try {
//       const res = await getCustomerCarouselItems(headers);
//       const fetchedData = res.data;
 
//       if (Array.isArray(fetchedData)) {
//         const formattedData = fetchedData.map((item) => ({
//           advertisementId: item.advertisementId,
//           bannerImage: item.filePath ? `${imageBaseUrl}${item.filePath}` : null
//         }));
//         setAdvertisement(formattedData);
//       } else {
//         setAdvertisement([]);
//       }
//     } catch (error) {
//       console.error('Error fetching banner data:', error);
//       setAdvertisement([]);
//     } finally {
//       setLoading(false);
//     }
//   };
 
//   useEffect(() => {
//     fetchData();
//   }, []);
 
 

//   return (
//     <div style={{ maxWidth: '1200px', margin: 'auto', paddingTop: '20px' }}>
//       <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false}>
//         {banners.map((item, idx) => (
//           <div key={idx}>
//             <img
//               src={`${BaseUrl}/advertisement/v1/queryAllAdvertisement`} // ✅ Adjust to your image API route
//               alt={item.advertisementName}
//               style={{ height: '300px', objectFit: 'cover' }}
//             />
//             <p className="legend">{item.advertisementName}</p>
//           </div>
//         ))}
//       </Carousel>
//     </div>
//   );
// };

// export default Mycarousel;

// import React, { useEffect, useState } from 'react';
// import { Carousel } from 'react-responsive-carousel';
// import 'react-responsive-carousel/lib/styles/carousel.min.css';
// import { BaseUrl } from './Baseurl';
// import { getCustomerCarouselItems } from './API/CustomerAPI';

// const Mycarousel = () => {
//   const [advertisement, setAdvertisement] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

//   const fetchData = async () => {
//     try {
//       const res = await getCustomerCarouselItems();
//       const fetchedData = res.data;

//       if (Array.isArray(fetchedData)) {
//         const formattedData = fetchedData.map((item) => ({
//           advertisementId: item.advertisementId,
//           advertisementName: item.advertisementName,
//           bannerImage: item.filePath ? `${imageBaseUrl}${item.filePath}` : null
//         }));
//         setAdvertisement(formattedData);
//       } else {
//         setAdvertisement([]);
//       }
//     } catch (error) {
//       console.error('Error fetching banner data:', error);
//       setAdvertisement([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div style={{ maxWidth: '1200px', margin: 'auto', paddingTop: '20px' }}>
//       <Carousel autoPlay infiniteLoop showThumbs={false} showStatus={false}>
//         {advertisement.map((item, idx) => (
//           <div key={idx}>
//             <img
//               src={item.bannerImage}
//               alt={item.advertisementName || `Ad ${item.advertisementId}`}
//               style={{ height: '300px', objectFit: 'cover' }}
//             />
//             <p className="legend">{item.advertisementName}</p>
//           </div>
//         ))}
//       </Carousel>
//     </div>
//   );
// };

// export default Mycarousel;

import React, { useEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { BaseUrl } from './Baseurl';
import { getCustomerCarouselItems } from './API/CustomerAPI';

const Mycarousel = () => {
  const [advertisement, setAdvertisement] = useState([]);
  const [loading, setLoading] = useState(true);

  const imageBaseUrl = `${BaseUrl}/file/downloadFile/?filePath=`;

  const fetchData = async () => {
    try {
      const res = await getCustomerCarouselItems();
      const fetchedData = res.data;

      if (Array.isArray(fetchedData)) {
        const formattedData = fetchedData.map((item) => ({
          advertisementId: item.advertisementId,
          advertisementName: item.advertisementName,
          bannerImage: item.filePath ? `${imageBaseUrl}${item.filePath}` : null
        }));
        setAdvertisement(formattedData);
      } else {
        setAdvertisement([]);
      }
    } catch (error) {
      console.error('Error fetching banner data:', error);
      setAdvertisement([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ width: '100%', margin: 0, padding: 0 }}>
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        swipeable
        emulateTouch
      >
        {advertisement.map((item, idx) => (
          <div key={idx}>
            <img
              src={item.bannerImage}
              alt={item.advertisementName || `Ad ${item.advertisementId}`}
              style={{
                width: '100%',
                height: '280px',
                objectFit: 'cover'
              }}
            />
            {/* <p className="legend">{item.advertisementName}</p> */}
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Mycarousel;

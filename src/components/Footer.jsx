// import React from 'react';
// import { Box, Grid, Typography, Link, IconButton, Container } from '@mui/material';
// import { Facebook, Instagram, YouTube, Twitter } from '@mui/icons-material';

// const Footer = () => {
//   return (
//     <Box sx={{ bgcolor: '#172337', color: '#fff', py: 6 }}>
//       <Container maxWidth="xl">
//         <Grid container spacing={{ xs: 4, sm: 3, md: 6 }}>
//           {/* ABOUT */}
//           <Grid item xs={12} sm={6} md={2.4}>
//             <Typography variant="subtitle2" gutterBottom sx={{ color: 'gray' }}>ABOUT</Typography>
//             {['Contact Us', 'About Us', 'Careers', 'Flipkart Stories', 'Press', 'Corporate Information'].map((text) => (
//               <Typography key={text} variant="body2" sx={{ my: 0.5 }}>{text}</Typography>
//             ))}
//           </Grid>

//           {/* HELP */}
//           <Grid item xs={12} sm={6} md={2.4}>
//             <Typography variant="subtitle2" gutterBottom sx={{ color: 'gray' }}>HELP</Typography>
//             {['Payments', 'Shipping', 'Cancellation & Returns', 'FAQ'].map((text) => (
//               <Typography key={text} variant="body2" sx={{ my: 0.5 }}>{text}</Typography>
//             ))}
//           </Grid>

//           {/* CONSUMER POLICY */}
//           <Grid item xs={12} sm={6} md={2.4}>
//             <Typography variant="subtitle2" gutterBottom sx={{ color: 'gray' }}>CONSUMER POLICY</Typography>
//             {['Cancellation & Returns', 'Terms Of Use', 'Security', 'Privacy', 'Sitemap', 'Grievance Redressal', 'EPR Compliance'].map((text) => (
//               <Typography key={text} variant="body2" sx={{ my: 0.5 }}>
//                 {text === 'Privacy' ? (
//                   <Link href="#" underline="hover" sx={{ color: '#fff' }}>{text}</Link>
//                 ) : text}
//               </Typography>
//             ))}
//           </Grid>

//           {/* MAIL US */}
//           <Grid item xs={12} sm={6} md={2.4}>
//             <Typography variant="subtitle2" gutterBottom sx={{ color: 'gray' }}>Mail Us:</Typography>
//             <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
//               Walkinsoftwares,{"\n"}
//               info@kwintalentlabs.com
//             </Typography>
//           </Grid>

//           {/* OFFICE ADDRESS & SOCIAL */}
//           <Grid item xs={12} sm={12} md={2.4}>
//             <Typography variant="subtitle2" gutterBottom sx={{ color: 'gray' }}>Registered Office Address:</Typography>
//             <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
//               Walkinsoftwares,{"\n"}
//               #34, 3rd Floor, 36th Main Road,{"\n"}
//               2nd Block, Rajajinagar,{"\n"}
//               Bengaluru-560010,{"\n"}
//               Telephone:{" "}
//               <Link href="tel:6363722597" underline="hover" sx={{ color: '#2874f0' }}>
//                 044-45614700
//               </Link>
//             </Typography>

//             <Box mt={2}>
//               <Typography variant="subtitle2" sx={{ color: 'gray' }}>Social</Typography>
//               <Box>
//                 <IconButton sx={{ color: '#fff' }}><Facebook /></IconButton>
//                 <IconButton sx={{ color: '#fff' }}><Twitter /></IconButton>
//                 <IconButton sx={{ color: '#fff' }}><YouTube /></IconButton>
//                 <IconButton sx={{ color: '#fff' }}><Instagram /></IconButton>
//               </Box>
//             </Box>
//           </Grid>
//         </Grid>
//       </Container>
//     </Box>
//   );
// };

// export default Footer;

import React from 'react';
import {
  Box,
  Grid,
  Typography,
  Link,
  IconButton,
  Container
} from '@mui/material';
import {
  Facebook,
  Instagram,
  YouTube,
  Twitter
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#0195A3', color: '#fff', py: 6 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4} justifyContent="space-between">
          {/* ABOUT */}
          <Grid item xs={12} sm={6} md={2}>
            <Box>
              <Typography variant="subtitle2" sx={{ color: 'white',fontWeight:'bold', mb: 1 }}>ABOUT</Typography>
              {['Contact Us', 'About Us', 'Careers', 'Flipkart Stories', 'Press', 'Corporate Information'].map((text) => (
                <Typography key={text} variant="body2" sx={{ my: 0.5 }}>{text}</Typography>
              ))}
            </Box>
          </Grid>

          {/* HELP */}
          <Grid item xs={12} sm={6} md={2}>
            <Box>
              <Typography variant="subtitle2" sx={{ color: 'white',fontWeight:'bold', mb: 1 }}>HELP</Typography>
              {['Payments', 'Shipping', 'Cancellation & Returns', 'FAQ'].map((text) => (
                <Typography key={text} variant="body2" sx={{ my: 0.5 }}>{text}</Typography>
              ))}
            </Box>
          </Grid>

          {/* CONSUMER POLICY */}
          <Grid item xs={12} sm={6} md={2}>
            <Box>
              <Typography variant="subtitle2" sx={{ color:'white',fontWeight:'bold', mb: 1 }}>CONSUMER POLICY</Typography>
              {['Cancellation & Returns', 'Terms Of Use', 'Security', 'Privacy', 'Sitemap', 'Grievance Redressal', 'EPR Compliance'].map((text) => (
                <Typography key={text} variant="body2" sx={{ my: 0.5 }}>
                  {text === 'Privacy' ? (
                    <Link href="#" underline="hover" sx={{ color: '#fff' }}>{text}</Link>
                  ) : text}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* MAIL US */}
          <Grid item xs={12} sm={6} md={3}>
            <Box>
              <Typography variant="subtitle2" sx={{ color:'white',fontWeight:'bold', mb: 1 }}>Mail Us:</Typography>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                Walkinsoftwares,{"\n"}
                info@kwintalentlabs.com
              </Typography>
            </Box>
          </Grid>

          {/* REGISTERED OFFICE & SOCIAL */}
          <Grid item xs={12} sm={12} md={3}>
            <Box>
              <Typography variant="subtitle2" sx={{ color:'white',fontWeight:'bold', mb: 1 }}>
                Registered Office Address:
              </Typography>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                Walkinsoftwares,{"\n"}
                #34, 3rd Floor, 36th Main Road,{"\n"}
                2nd Block, Rajajinagar,{"\n"}
                Bengaluru-560010,{"\n"}
                Telephone:{" "}
                <Link href="tel:6363722597" underline="hover" sx={{ color: '#2874f0' }}>
                  044-45614700
                </Link>
              </Typography> 

              <Box mt={2}>
                <Typography variant="subtitle2" sx={{ color: 'white',fontWeight:'bold' }}>Social</Typography>
                <Box>
                  <IconButton sx={{ color: '#fff' }}><Facebook /></IconButton>
                  <IconButton sx={{ color: '#fff' }}><Twitter /></IconButton>
                  <IconButton sx={{ color: '#fff' }}><YouTube /></IconButton>
                  <IconButton sx={{ color: '#fff' }}><Instagram /></IconButton>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;

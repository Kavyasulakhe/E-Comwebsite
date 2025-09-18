// pages/Home.jsx
import React from 'react';
import { Box } from '@mui/material';
import Navbar from './Navbar';

import CategoryCarousel from './CategoryCarousel';
import CategoryMenu from './Categorymenu';
import MyCarousel from './Mycarousel';
import BestElectro from './BestElectro';

import Footer from './Footer';
import MobileandTab from './MobileandTab';
import BeautyFood from './BeautyFood';
import Homeandfurn from './Homeandfurn';

const Home = () => {
  return (
    
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      <Navbar />
      

      <Box sx={{ p: 2}}>
        <Box sx={{ mb: 3 }}>
          <CategoryMenu/>
        </Box>

        <Box sx={{ mb: 3 }}>
          <MyCarousel />
        </Box>

        <Box sx={{ mb: 3,bgcolor:'white' }}>
          {/* <CategoryCarousel /> */}
          <CategoryCarousel categoryId={15} title="Best Electronics" />

        </Box>
        <Box sx={{ mb: 3, bgcolor:'white' }}>
          <BestElectro />
        </Box>
      
        <Box sx={{ mb: 3, bgcolor:'white' }}>
          <MobileandTab />
        </Box>
        <Box sx={{ mb: 3, bgcolor:'white' }}>
          <BeautyFood />
        </Box>
         <Box sx={{ mb: 3, bgcolor:'white' }}>
          <Homeandfurn />
        </Box>
        <Box sx={{ mb: 3, bgcolor:'white' }}>
          <Footer />
        </Box>
      </Box>
    </Box>
  );
};

export default Home;

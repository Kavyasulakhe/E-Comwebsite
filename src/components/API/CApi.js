// // src/components/api/CustomerAPI.js
// import axios from 'axios';
// import { BaseUrl } from '../Baseurl';


// export const getAllCategories = async () => {
//   try {
//     const res = await axios.get(`${BaseUrl}/category/v1/queryAllCategory`);
//     return res.data.content || res.data;  // adjust based on API response
//   } catch (err) {
//     console.error('Error fetching categories:', err);
//     return [];
//   }
// };

// import axios from 'axios';
// import { BaseUrl } from '../Baseurl';

// export const getAllCategories = async () => {
//   try {
//     const res = await axios.get(`${BaseUrl}//category/v1/queryAllCategory`);
//     return res;
//   } catch (err) {
//     console.error("API error:", err);
//     return { data: [] };
//   }
// };

import axios from 'axios';
import { BaseUrl } from '../Baseurl';

export const getAllCategories = async () => {
  try {
    const response = await axios.get(`${BaseUrl}/category/v1/queryAllCategory`);
    return response.data;
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
};


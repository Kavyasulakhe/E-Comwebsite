// // src/components/api/RayzorpayApi.js
// import axios from "axios";
// import { BaseUrl } from "../Baseurl"; // adjust path to your Baseurl.js

// // get payment order from backend
// export const getRayzorpayPayment = async (amount) => {
//   try {
//     const response = await axios.get(`${BaseUrl}/rayzorpay/v1/rayzorPayPayment/${amount}`);
//     return response.data; // this should contain orderId, key, amount etc.
//   } catch (error) {
//     console.error("Error in getRayzorpayPayment API:", error);
//     throw error;
//   }
// };

// src/components/api/RayzorpayApi.js
// import axios from "axios";
// import { BaseUrl } from "../Baseurl";

// // get payment order from backend
// export const getRayzorpayPayment = async (amount) => {
//   try {
//     const response = await axios.get(
//       `${BaseUrl}/rayzorpay/v1/rayzorPayPayment/${amount}`
//     );
//     return response.data; 
//   } catch (error) {
//     console.error("Error in getRayzorpayPayment API:", error);
//     throw error;
//   }
// };
// import axios from "axios";
// import { BaseUrl } from "../Baseurl";

// export const getRayzorpayPayment = async (amount) => {
//   try {
//     const token = localStorage.getItem("token");
//     console.log("Token:", localStorage.getItem("token"));
//  // 👈 must exist
//     if (!token) {
//       throw new Error("No token found in localStorage");
//     }

//     const res = await axios.get(
//       `${BaseUrl}/rayzorpay/v1/rayzorPayPayment/${amount}`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`, // 👈 send same as Postman
//         },
//       }
//     );

//     return res.data;
//   } catch (error) {
//     console.error("Error in getRayzorpayPayment API:", error);
//     throw error;
//   }
// };

// import axios from "axios";
// import { BaseUrl } from "../Baseurl";
// export const getRayzorpayPayment = async (amount) => {
//   try {
//     // read user from sessionStorage
//     const user = JSON.parse(sessionStorage.getItem("user"));

//     if (!user || !user.accessToken) {
//       throw new Error("You must login first to make a payment!");
//     }

//     const token = user.accessToken;
//     const tokenType = user.tokenType || "Bearer"; // fallback to Bearer

//     const res = await axios.get(
//       `${BaseUrl}/rayzorpay/v1/rayzorPayPayment/${amount}`,
//       {
//         headers: {
//           Authorization: `${tokenType} ${token}`,
//         },
//       }
//     );

//     return res.data;
//   } catch (error) {
//     console.error("Error in getRayzorpayPayment API:", error.response || error);
//     throw error;
//   }
// };

import axios from "axios";
import { BaseUrl } from "../Baseurl";

export const getRayzorpayPayment = async (amount) => {
  try {
    // Get logged-in user from sessionStorage
    const user = JSON.parse(sessionStorage.getItem("user"));
    if (!user || !user.accessToken) {
      throw new Error("You must login first to make a payment!");
    }

    const token = user.accessToken;
    const tokenType = user.tokenType || "Bearer";

    const res = await axios.get(
      `${BaseUrl}/rayzorpay/v1/rayzorPayPayment/${amount}`,
      {
        headers: {
          Authorization: `${tokenType} ${token}`,
        },
      }
    );

    return res.data;
  } catch (error) {
    console.error("Error in getRayzorpayPayment API:", error.response || error);
    throw error;
  }
};


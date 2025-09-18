// import axios from "axios";
// import { BaseUrl } from "../Baseurl";

// // ✅ Create Address API
// export const createAddress = async (addressData) => {
//   try {
//     // Read user token dynamically
//     const user = JSON.parse(sessionStorage.getItem("user"));
//       console.log("🔑 Session User:", user);
//       console.log("📦 Token type:", user?.tokenType);
//     console.log("🔑 Access Token:", user?.accessToken);
//     const headers = {
//       "Content-Type": "application/json",
//       Authorization: "Bearer " + (user ? user.accessToken : ""),
//     };

//     const response = await axios.post(
//       `${BaseUrl}/address/v1/createAddress`,
//       addressData,
//       { headers }
//     );

//     return response.data;
//   } catch (error) {
//     console.error(
//       "❌ API Error [createAddress]:",
//       error.response?.data || error
//     );
//     throw error;
//   }
// };
// // ✅ Get all addresses by customerId
// export const getAddressesByCustomerId = async (customerId) => {
//   try {
//     const res = await axios.get(`${BaseUrl}/address/v1/getAddressesByCustomerId/${customerId}`);
//     return res.data;
//   } catch (err) {
//     console.error("❌ API Error [getAddressesByCustomerId]:", err.response?.data || err);
//     throw err;
//   }
// };

// // ✅ Get single address by addressId
// export const getAddressByAddressId = async (addressId) => {
//   try {
//     const res = await axios.get(`${BaseUrl}/address/v1/getAddressByAddressId/${addressId}`);
//     return res.data;
//   } catch (err) {
//     console.error("❌ API Error [getAddressByAddressId]:", err.response?.data || err);
//     throw err;
//   }
// };

import axios from "axios";
import { BaseUrl } from "../Baseurl";

// 🔑 helper: get auth headers with token from sessionStorage
const getAuthHeaders = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + (user?.accessToken || ""),
  };
};

// ✅ Create Address API
export const createAddress = async (addressData) => {
  try {
    const headers = getAuthHeaders();
    const response = await axios.post(
      `${BaseUrl}/address/v1/createAddress`,
      addressData,
      { headers }
    );
    return response.data;
  } catch (error) {
    console.error("❌ API Error [createAddress]:", error.response?.data || error);
    throw error;
  }
};

// ✅ Get all addresses by customerId
// ✅ Get all addresses by customerId
export const getAddressesByCustomerId = async (customerId) => {
  try {
    const headers = getAuthHeaders();
    const res = await axios.get(
      `${BaseUrl}/address/v1/getAddressesByCustomerId/${customerId}?customerId=${customerId}`,
      { headers }
    );
    return res.data;
  } catch (err) {
    console.error("❌ API Error [getAddressesByCustomerId]:", err.response?.data || err);
    throw err;
  }
};


// ✅ Get single address by addressId
export const getAddressByAddressId = async (addressId) => {
  try {
    const headers = getAuthHeaders();
    const res = await axios.get(
      `${BaseUrl}/address/v1/getAddressByAddressId/${addressId}`,
      { headers }
    );
    return res.data;
  } catch (err) {
    console.error("❌ API Error [getAddressByAddressId]:", err.response?.data || err);
    throw err;
  }
};
export const deleteAddressById = async (addressId) => {
  try {
    const headers = getAuthHeaders();
    const res = await axios.delete(
      `${BaseUrl}/address/v1/deleteAddressByAddressId/${addressId}`,
      { headers }
    );
    return res.data;
  } catch (err) {
    console.error("❌ API Error [deleteAddressById]:", err.response?.data || err);
    throw err;
  }
};
// ✅ Update address
export const updateAddress = async (data) => {
  try {
    const headers = getAuthHeaders();
    const res = await axios.put(`${BaseUrl}/address/v1/updateAddress`, data, {
      headers,
    });
    return res.data;
  } catch (err) {
    console.error("❌ API Error [updateAddress]:", err.response?.data || err);
    throw err;
  }
};


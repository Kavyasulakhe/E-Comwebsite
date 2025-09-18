import axios from "axios";
import { BaseUrl } from "../Baseurl";

// Add product to cart
export const addCart = async (cartData) => {
  try {
    const response = await axios.post(`${BaseUrl}/cart/v1/addCart`, cartData, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
};



export const deleteCartById = async (cartId) => {
  try {
    const token = localStorage.getItem("accessToken"); // 👈 from login API
    if (!token) throw new Error("No access token found");

    const response = await axios.delete(`${BaseUrl}/cart/v1/deleteCart/${cartId}`, {
      headers: {
        Authorization: `Bearer ${token}`, // 👈 required
      },
    });

    return response.data;
  } catch (error) {
    console.error("Delete cart error:", error.response?.data || error.message);
    throw error;
  }
};



// Get product details by cartId
export const getProductByCartId = async (cartId) => {
  try {
    const response = await axios.get(`${BaseUrl}/cart/v1/getProductByCartId`, {
      params: { cartId }, // ✅ sends ?cartId=6
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching product by cartId:", error);
    throw error;
  }
};


// Retrieve all cart elements by customerId
export const retriveCartElements = async (customerId) => {
  try {
    const response = await axios.get(
      `${BaseUrl}/cart/v1/retriveCartElements/${customerId}`,
      {
        params: { customerId }, // ✅ adds ?customerId=5
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error retrieving cart elements:", error);
    throw error;
  }
};

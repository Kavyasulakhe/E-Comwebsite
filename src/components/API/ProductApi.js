import axios from "axios";
import { BaseUrl } from "../Baseurl";  // adjust path if needed

export const getProductById = async (productId) => {
  try {
    const response = await axios.get(
      `${BaseUrl}/product/v1/getProductByProductId/${productId}?productId=${productId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    throw error;
  }
};

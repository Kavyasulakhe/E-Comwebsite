import axios from "axios";
import { BaseUrl } from "../Baseurl";

export const registerCustomer = async (customerData) => {
  try {
    const response = await axios.post(
      `${BaseUrl}/login/v1/registerCustomer`,
      customerData
    );
    return response.data; // backend response
  } catch (error) {
    console.error(
      "Error registering customer:",
      error.response?.data || error.message
    );
    throw error; // rethrow so UI can handle
  }
};

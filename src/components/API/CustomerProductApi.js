import { BaseUrl } from "../Baseurl";

export const getProductsByCategoryId = async (categoryId) => {
  try {
    const response = await fetch(
      `${BaseUrl}/product/v1/getProductsByCategoryId/${categoryId}?categoryId=${categoryId}`
    );

    if (!response.ok) {
      throw new Error(
        `Error fetching product with ID ${categoryId}: ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(
      `Error in getProductsByCategoryId for ID ${categoryId}:`,
      error
    );
    throw error; // Re-throw for the component to handle
  }
};

// import axios from "axios";


// export const getProductsByCategoryId = async (categoryId) => {
//   try {
//     const response = await fetch(
//       `${BaseUrl}/product/v1/getProductsByCategoryId/${categoryId}`
//     );
//     return response.data; // return only the API data
//   } catch (error) {
//     console.error("Error fetching products by category:", error);
//     throw error;
//   }
// };

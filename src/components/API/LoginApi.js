// // // import axios from "axios";
// // // import { BaseUrl } from "../Baseurl";

// // // // User Login API
// // // export const userLogin = async (loginData) => {
// // //   try {
// // //     const response = await axios.post(
// // //       `${BaseUrl}/login/v1/userLogin`,
// // //       loginData
// // //     );
// // //     return response.data;
// // //   } catch (error) {
// // //     console.error("Error logging in:", error.response?.data || error.message);
// // //     throw error;
// // //   }
// // // };

// // // import axios from "axios";
// // // import { BaseUrl } from "../Baseurl";


// // // // Call login API
// // // export const userLogin = async (data) => {
// // //   try {
// // //     const response = await axios.post(`${BaseUrl}/login/v1/userLogin`, data);
// // //     return response.data; // backend should return { token: "...", message: "..."}
// // //   } catch (error) {
// // //     throw error;
// // //   }
// // // };

// // import axios from "axios";
// // import { BaseUrl } from "../Baseurl";

// // // Call login API
// // export const userLogin = async (data) => {
// //   try {
// //     // backend expects { userName, password }
// //     const response = await axios.post(`${BaseUrl}/login/v1/userLogin`, data);
// //     return response.data; // backend returns { token: "...", message: "..." }
// //   } catch (error) {
// //     console.error("Login API error:", error.response?.data || error.message);
// //     throw error;
// //   }
// // };


// import axios from "axios";
// import { BaseUrl } from "../Baseurl";

// // Call login API
// export const userLogin = async (data) => {
//   try {
//     // backend expects { userName, password }
//     const response = await axios.post(`${BaseUrl}/login/v1/userLogin`, data, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
//     return response.data; // backend returns { token: "...", message: "..." }
//   } catch (error) {
//     console.error("Login API error:", error.response?.data || error.message);
//     throw error;
//   }
// };





import axios from "axios";
import { BaseUrl } from "../Baseurl";

// Call login API
// export const userLogin = async (data) => {
//   try {
//     // backend expects { userName, password }
//     const response = await axios.post(`${BaseUrl}/login/v1/userLogin`, data, {
//       headers: { "Content-Type": "application/json" },
//     });
//     return response.data; // backend returns { accessToken, tokenType, userName, ... }
//   } catch (error) {
//     console.error("Login API error:", error.response?.data || error.message);
//     throw error;
//   }
// };

// Call login API
export const userLogin = async (data) => {
  try {
    const response = await axios.post(`${BaseUrl}/login/v1/userLogin`, data, {
      headers: { "Content-Type": "application/json" },
    });

    const result = response.data;
     // backend returns { accessToken, tokenType, customerDto, ... }

console.log("📦 Login response:", result);


    // ✅ Save to sessionStorage so AddressApi can use it
    sessionStorage.setItem("user", JSON.stringify(result));

    return result;
  } catch (error) {
    console.error("❌ Login failed", error.response?.data || error);
    throw error;
  }
};

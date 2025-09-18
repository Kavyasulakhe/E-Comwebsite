import axios from "axios";
import { BaseUrl } from "../Baseurl";



export const getUserByUserName = async (userName) => {
  const token = localStorage.getItem("authToken"); // stored after login
  const tokenType = localStorage.getItem("tokenType") || "Bearer";

  return await axios.get(
    `${BaseUrl}/login/v1/queryMobileUserByUserName/${userName}`,
    {
      headers: {
        Authorization: `${tokenType} ${token}`, // e.g. "Bearer eyJhbGciOi..."
      },
    }
  );
};

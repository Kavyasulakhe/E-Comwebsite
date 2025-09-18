import axios from "axios";
import { BaseUrl } from "../Baseurl";

export const createPlaceOrder = async (payload, token, tokenType = "Bearer") => {
  try {
    console.log("🟢 Payload:", JSON.stringify(payload, null, 2));
console.log("🔑 Token received in API:", token);
    const res = await axios.post(
      `${BaseUrl}/placeorder/v1/createOrder`,
      payload,
      {
        headers: {
          Authorization: `${tokenType} ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return res.data;
  } catch (err) {
    console.error("Error creating order:", err);
    throw err;
  }
};

export const getOrderByPlaceOrderId = async (placeOrderId, token, tokenType = "Bearer") => {
  try {
    const res = await axios.get(
      `${BaseUrl}/placeorder/v1/getOrderByPlaceOrderId/${placeOrderId}`,
      {
        headers: {
          Authorization: `${tokenType} ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    console.error("Error fetching order:", err);
    throw err;
  }
};

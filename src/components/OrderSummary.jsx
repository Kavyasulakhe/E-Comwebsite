import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrderByPlaceOrderId } from "./API/PlaceorderAPi";
import { useUser } from "./UserContext";

const OrderSummary = () => {
  const { placeOrderId } = useParams();
  const { user } = useUser();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrderByPlaceOrderId(placeOrderId, user?.token);
        setOrder(res?.data);
      } catch (error) {
        console.error("❌ Failed to fetch order:", error);
      }
    };
    if (placeOrderId) fetchOrder();
  }, [placeOrderId, user]);

  if (!order) return <h2>Loading order summary...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Summary</h2>
      <p>Order ID: {order.placeOrderId}</p>
      <p>Customer: {order.orderedBy?.fullName}</p>
      <p>Total: ₹ {order.grandTotal}</p>

      <h3>Products:</h3>
      {order.orderItems?.map((item) => (
        <div key={item.productId}>
          <p>
            {item.productName} - Qty: {item.quantity} - ₹ {item.price}
          </p>
        </div>
      ))}

      <button style={{ marginTop: "20px" }}>Continue</button>
    </div>
  );
};

export default OrderSummary;

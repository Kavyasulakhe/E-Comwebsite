// // // // // import React, { useState } from "react";
// // // // // import { Button, TextField, Box } from "@mui/material";
// // // // // import { getRayzorpayPayment } from "./API/RayzorpayApi";

// // // // // const RazorpayPayment = () => {
// // // // //   const [amount, setAmount] = useState("");

// // // // //   const loadScript = (src) => {
// // // // //     return new Promise((resolve) => {
// // // // //       const script = document.createElement("script");
// // // // //       script.src = src;
// // // // //       script.onload = () => resolve(true);
// // // // //       script.onerror = () => resolve(false);
// // // // //       document.body.appendChild(script);
// // // // //     });
// // // // //   };

// // // // //   const handlePayment = async () => {
// // // // //     if (!amount) {
// // // // //       alert("Please enter amount");
// // // // //       return;
// // // // //     }

// // // // //     // load razorpay checkout script
// // // // //     const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
// // // // //     if (!res) {
// // // // //       alert("Razorpay SDK failed to load");
// // // // //       return;
// // // // //     }

// // // // //     try {
// // // // //       // call backend API to create order
// // // // //       const orderData = await getRayzorpayPayment(amount);

// // // // //       const options = {
// // // // //         key: orderData.key, // from backend
// // // // //         amount: orderData.amount, // in paise
// // // // //         currency: orderData.currency,
// // // // //         name: "Your Company",
// // // // //         description: "Test Transaction",
// // // // //         order_id: orderData.orderId, // from backend
// // // // //         handler: function (response) {
// // // // //           alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
// // // // //           // you can call backend API here to verify
// // // // //         },
// // // // //         prefill: {
// // // // //           name: "Test User",
// // // // //           email: "test@example.com",
// // // // //           contact: "9999999999",
// // // // //         },
// // // // //         theme: {
// // // // //           color: "#3399cc",
// // // // //         },
// // // // //       };

// // // // //       const rzp = new window.Razorpay(options);
// // // // //       rzp.open();
// // // // //     } catch (error) {
// // // // //       console.error("Error while processing payment:", error);
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <Box sx={{ p: 2, mt:10 }}>
// // // // //       <TextField
// // // // //         label="Enter Amount"
// // // // //         value={amount}
// // // // //         onChange={(e) => setAmount(e.target.value)}
// // // // //         type="number"
// // // // //         sx={{ mr: 2 }}
// // // // //       />
// // // // //       <Button variant="contained" color="primary" onClick={handlePayment}>
// // // // //         Pay Now
// // // // //       </Button>
// // // // //     </Box>
// // // // //   );
// // // // // };

// // // // // export default RazorpayPayment;
// // // // import React, { useState } from "react";
// // // // import { Button, TextField, Box } from "@mui/material";
// // // // import { getRayzorpayPayment } from "./API/RayzorpayApi";

// // // // const RazorpayPayment = () => {
// // // //   const [amount, setAmount] = useState("");

// // // //   const loadScript = (src) => {
// // // //     return new Promise((resolve) => {
// // // //       const script = document.createElement("script");
// // // //       script.src = src;
// // // //       script.onload = () => resolve(true);
// // // //       script.onerror = () => resolve(false);
// // // //       document.body.appendChild(script);
// // // //     });
// // // //   };

// // // //   const handlePayment = async () => {
// // // //     if (!amount) {
// // // //       alert("Please enter amount");
// // // //       return;
// // // //     }

// // // //     // load razorpay checkout script
// // // //     const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
// // // //     if (!res) {
// // // //       alert("Razorpay SDK failed to load");
// // // //       return;
// // // //     }

// // // //     try {
// // // //       // call backend API to create order
// // // //       const orderData = await getRayzorpayPayment(amount);

// // // //       const options = {
// // // //         key: "rzp_test_xxxxx", // 🔑 hardcode your test key here
// // // //         amount: orderData.amount, // amount in paise
// // // //         currency: orderData.currency,
// // // //         name: "Your Company",
// // // //         description: "Test Transaction",
// // // //         order_id: orderData.orderTd, // ✅ use orderTd from backend
// // // //         handler: function (response) {
// // // //           alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
// // // //           // TODO: you can call backend API here to verify payment
// // // //         },
// // // //         prefill: {
// // // //           name: "Test User",
// // // //           email: "test@example.com",
// // // //           contact: "9999999999",
// // // //         },
// // // //         theme: {
// // // //           color: "#3399cc",
// // // //         },
// // // //       };

// // // //       const rzp = new window.Razorpay(options);
// // // //       rzp.open();
// // // //     } catch (error) {
// // // //       console.error("Error while processing payment:", error);
// // // //       alert("Payment failed, please try again.");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <Box sx={{ p: 2, mt: 10 }}>
// // // //       <TextField
// // // //         label="Enter Amount"
// // // //         value={amount}
// // // //         onChange={(e) => setAmount(e.target.value)}
// // // //         type="number"
// // // //         sx={{ mr: 2 }}
// // // //       />
// // // //       <Button variant="contained" color="primary" onClick={handlePayment}>
// // // //         Pay Now
// // // //       </Button>
// // // //     </Box>
// // // //   );
// // // // };

// // // // export default RazorpayPayment;
// // // import React, { useState } from "react";
// // // import { Button, TextField, Box } from "@mui/material";
// // // import { getRayzorpayPayment } from "./API/RayzorpayApi";

// // // const RazorpayPayment = () => {
// // //   const [amount, setAmount] = useState("");

// // //   const loadScript = (src) => {
// // //     return new Promise((resolve) => {
// // //       const script = document.createElement("script");
// // //       script.src = src;
// // //       script.onload = () => resolve(true);
// // //       script.onerror = () => resolve(false);
// // //       document.body.appendChild(script);
// // //     });
// // //   };

// // //   const handlePayment = async () => {
// // //     if (!amount) {
// // //       alert("Please enter amount");
// // //       return;
// // //     }

// // //     // Check token before proceeding
// // //     const token = localStorage.getItem("token");
// // //     if (!token) {
// // //       alert("You must login first to make a payment!");
// // //       return;
// // //     }

// // //     // Load Razorpay checkout script
// // //     const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
// // //     if (!res) {
// // //       alert("Razorpay SDK failed to load");
// // //       return;
// // //     }

// // //     try {
// // //       // Call backend API to create order
// // //       const orderData = await getRayzorpayPayment(amount);

// // //       const options = {
// // //         key: "rzp_test_xxxxx", // 🔑 Replace with your test key
// // //         amount: orderData.amount, // amount in paise
// // //         currency: orderData.currency,
// // //         name: "Your Company",
// // //         description: "Test Transaction",
// // //         order_id: orderData.orderTd, // ✅ Use orderTd from backend
// // //         handler: function (response) {
// // //           alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
// // //           // TODO: call backend API to verify payment if needed
// // //         },
// // //         prefill: {
// // //           name: "Test User",
// // //           email: "test@example.com",
// // //           contact: "9999999999",
// // //         },
// // //         theme: {
// // //           color: "#3399cc",
// // //         },
// // //       };

// // //       const rzp = new window.Razorpay(options);
// // //       rzp.open();
// // //     } catch (error) {
// // //       console.error("Error while processing payment:", error);
// // //       alert("Payment failed, please try again.");
// // //     }
// // //   };

// // //   return (
// // //     <Box sx={{ p: 2, mt: 10 }}>
// // //       <TextField
// // //         label="Enter Amount"
// // //         value={amount}
// // //         onChange={(e) => setAmount(e.target.value)}
// // //         type="number"
// // //         sx={{ mr: 2 }}
// // //       />
// // //       <Button variant="contained" color="primary" onClick={handlePayment}>
// // //         Pay Now
// // //       </Button>
// // //     </Box>
// // //   );
// // // };

// // // export default RazorpayPayment;

// // import React, { useState } from "react";
// // import { Button, TextField, Box } from "@mui/material";
// // import { getRayzorpayPayment } from "./API/RayzorpayApi";
// // import { useNavigate } from "react-router-dom";

// // const RazorpayPayment = () => {
// //   const [amount, setAmount] = useState("");
// //   const navigate = useNavigate();

// //   const loadScript = (src) => {
// //     return new Promise((resolve) => {
// //       const script = document.createElement("script");
// //       script.src = src;
// //       script.onload = () => resolve(true);
// //       script.onerror = () => resolve(false);
// //       document.body.appendChild(script);
// //     });
// //   };

// //   const handlePayment = async () => {
// //     const token = localStorage.getItem("token");
// //     if (!token) {
// //       alert("You must login first to make a payment!");
// //       navigate("/login");
// //       return;
// //     }

// //     if (!amount) {
// //       alert("Please enter amount");
// //       return;
// //     }

// //     const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
// //     if (!res) {
// //       alert("Razorpay SDK failed to load");
// //       return;
// //     }

// //     try {
// //       const orderData = await getRayzorpayPayment(amount);

// //       const options = {
// //         key: "rzp_test_xxxxx",
// //         amount: orderData.amount,
// //         currency: orderData.currency,
// //         name: "Your Company",
// //         description: "Test Transaction",
// //         order_id: orderData.orderTd,
// //         handler: function (response) {
// //           alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
// //         },
// //         prefill: {
// //           name: JSON.parse(localStorage.getItem("user"))?.fullName || "Test User",
// //           email: "test@example.com",
// //           contact: "9999999999",
// //         },
// //         theme: { color: "#3399cc" },
// //       };

// //       const rzp = new window.Razorpay(options);
// //       rzp.open();
// //     } catch (error) {
// //       console.error("Error while processing payment:", error);
// //       alert("Payment failed, please try again.");
// //     }
// //   };

// //   return (
// //     <Box sx={{ p: 2, mt: 10 }}>
// //       <TextField
// //         label="Enter Amount"
// //         value={amount}
// //         onChange={(e) => setAmount(e.target.value)}
// //         type="number"
// //         sx={{ mr: 2 }}
// //       />
// //       <Button variant="contained" color="primary" onClick={handlePayment}>
// //         Pay Now
// //       </Button>
// //     </Box>
// //   );
// // };

// // export default RazorpayPayment;
// import React, { useState } from "react";
// import { Button, TextField, Box } from "@mui/material";
// import { getRayzorpayPayment } from "./API/RayzorpayApi";

// const RazorpayPayment = () => {
//   const [amount, setAmount] = useState("");

//   const loadScript = (src) => {
//     return new Promise((resolve) => {
//       const script = document.createElement("script");
//       script.src = src;
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });
//   };

//   const handlePayment = async () => {
//     if (!amount) {
//       alert("Please enter amount");
//       return;
//     }

//     const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
//     if (!res) {
//       alert("Razorpay SDK failed to load");
//       return;
//     }

//     try {
//       // Create order on backend
//       const orderData = await getRayzorpayPayment(amount);

//       const options = {
//         key: "rzp_test_c09ktph3IirGmG", // ✅ Your Razorpay key
//         amount: orderData.amount, // in paise
//         currency: orderData.currency,
//         name: "Acme Corp",
//         description: "Test Transaction",
//         order_id: orderData.orderTd,
//         handler: function (response) {
//           alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
//           // Optionally call your backend to verify payment here
//         },
//         prefill: {
//           name: "Test User",
//           email: "test@example.com",
//           contact: "9999999999",
//         },
//         theme: {
//           color: "#3399cc",
//         },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (error) {
//       console.error("Error while processing payment:", error);
//       alert("Payment failed, please try again.");
//     }
//   };

//   return (
//     <Box sx={{ p: 2, mt: 10 }}>
//       <TextField
//         label="Enter Amount"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//         type="number"
//         sx={{ mr: 2 }}
//       />
//       <Button variant="contained" color="primary" onClick={handlePayment}>
//         Pay Now
//       </Button>
//     </Box>
//   );
// };

// export default RazorpayPayment;

import React, { useEffect } from "react";
import { Button, Box } from "@mui/material";
import { getRayzorpayPayment } from "./API/RayzorpayApi";
import { useLocation, useNavigate } from "react-router-dom";

const RazorpayPayment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalAmount, addressId } = location.state || {};

  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    if (!totalAmount) {
      alert("Cart total is missing!");
      navigate("/cart");
      return;
    }

    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!res) {
      alert("Razorpay SDK failed to load");
      return;
    }

    try {
      // ✅ Create Razorpay order on backend
      const orderData = await getRayzorpayPayment(totalAmount * 100);

      const options = {
        key: "rzp_test_c09ktph3IirGmG",
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Acme Corp",
        description: "Test Transaction",
        order_id: orderData.orderTd,
        handler: function (response) {
          alert("✅ Payment successful: " + response.razorpay_payment_id);

          // 👉 Call createPlaceOrder API here using addressId + cartItems if needed
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999",
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Error while processing payment:", error);
      alert("Payment failed, please try again.");
    }
  };

  // ✅ Auto-open payment popup when page loads
  useEffect(() => {
    handlePayment();
  }, []);

  return (
    <Box sx={{ p: 4, textAlign: "center" }}>
      <h2>Processing Payment of ₹{totalAmount}</h2>
      <Button variant="contained" onClick={handlePayment}>
        Retry Payment
      </Button>
    </Box>
  );
};

export default RazorpayPayment;

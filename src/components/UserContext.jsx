// // // import React, { createContext, useContext, useState, useEffect } from "react";
// // // import { getUserByUserName } from "./API/ProfileApi"; // adjust path

// // // const UserContext = createContext();

// // // export const useUser = () => useContext(UserContext);

// // // export const UserProvider = ({ children }) => {
// // //   const [user, setUser] = useState(null);

// // //   // Initialize user on app load
// // //   useEffect(() => {
// // //     const token = localStorage.getItem("authToken");
// // //     const userName = localStorage.getItem("userName");
// // //     if (token && userName) {
// // //       getUserByUserName(userName)
// // //         .then((res) => setUser(res.data))
// // //         .catch((err) => console.error("Failed to fetch user:", err));
// // //     }
// // //   }, []);

// // //   // Login function
// // //   const login = (userData, token) => {
// // //     localStorage.setItem("authToken", token);
// // //     localStorage.setItem("userName", userData.userName);
// // //     localStorage.setItem("customerId", userData.customerId);
// // //     setUser(userData);
// // //   };

// // //   // Logout function
// // //   const logout = () => {
// // //     localStorage.removeItem("authToken");
// // //     localStorage.removeItem("userName");
// // //     localStorage.removeItem("customerId");
// // //     setUser(null);
// // //   };

// // //   return (
// // //     <UserContext.Provider value={{ user, login, logout }}>
// // //       {children}
// // //     </UserContext.Provider>
// // //   );
// // // };

// // import React, { createContext, useContext, useState, useEffect } from "react";
// // import { getUserByUserName } from "./API/ProfileApi";
// // import { useCart } from "./CartContext"; // 👈 import cart context

// // const UserContext = createContext();
// // export const useUser = () => useContext(UserContext);

// // export const UserProvider = ({ children }) => {
// //   const [user, setUser] = useState(null);
// //   const { clearCart } = useCart(); // 👈 access clearCart

// //   // Initialize user on app load
// //   useEffect(() => {
// //     const token = localStorage.getItem("authToken");
// //     const userName = localStorage.getItem("userName");
// //     if (token && userName) {
// //       getUserByUserName(userName)
// //         .then((res) => setUser(res.data))
// //         .catch((err) => console.error("Failed to fetch user:", err));
// //     }
// //   }, []);

// //   // Login function
// //   const login = (userData, token) => {
// //     localStorage.setItem("authToken", token);
// //     localStorage.setItem("userName", userData.userName);
// //     localStorage.setItem("customerId", userData.customerId);
// //     setUser(userData);
// //   };

// //   // Logout function
// //   const logout = () => {
// //     localStorage.removeItem("authToken");
// //     localStorage.removeItem("userName");
// //     localStorage.removeItem("customerId");
// //     setUser(null);
// //     clearCart(); // 👈 clear cart on logout
// //   };

// //   return (
// //     <UserContext.Provider value={{ user, login, logout }}>
// //       {children}
// //     </UserContext.Provider>
// //   );
// // };

// import React, { createContext, useContext, useState, useEffect } from "react";
// import { getUserByUserName } from "./API/ProfileApi";
// import { useCart } from "./CartContext"; // 👈 import cart context

// const UserContext = createContext();
// export const useUser = () => useContext(UserContext);

// export const UserProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const { clearCart, fetchCart } = useCart(); // ✅ get fetchCart as well

//   // Initialize user on app load
//   useEffect(() => {
//     const token = localStorage.getItem("authToken");
//     const userName = localStorage.getItem("userName");
//     const customerId = localStorage.getItem("customerId");

//     if (token && userName) {
//       getUserByUserName(userName)
//         .then((res) => {
//           setUser(res.data);
//           if (customerId) fetchCart(customerId); // ✅ load cart on reload
//         })
//         .catch((err) => console.error("Failed to fetch user:", err));
//     }
//   }, []);

//   // Login function
//   const login = (userData, token) => {
//     localStorage.setItem("authToken", token);
//     localStorage.setItem("userName", userData.userName);
//     localStorage.setItem("customerId", userData.customerId);
//     setUser(userData);

//     fetchCart(userData.customerId); // ✅ instantly load cart after login
//   };

//   // Logout function
//   const logout = () => {
//     localStorage.removeItem("authToken");
//     localStorage.removeItem("userName");
//     localStorage.removeItem("customerId");
//     setUser(null);
//     clearCart(); // ✅ clear cart immediately on logout
//   };

//   return (
//     <UserContext.Provider value={{ user, login, logout }}>
//       {children}
//     </UserContext.Provider>
//   );
// };

import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserByUserName } from "./API/ProfileApi";
import { useCart } from "./CartContext";

const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const { clearCart, fetchCart } = useCart();

  // Initialize user on app load
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userName = localStorage.getItem("userName");
    const customerId = localStorage.getItem("customerId");

    if (token && userName) {
      getUserByUserName(userName)
        .then((res) => {
          // Attach token to user object
          const restoredUser = {
            ...res.data,
            token, // ✅ important for API
          };
          setUser(restoredUser);

          if (customerId) fetchCart(customerId);
        })
        .catch((err) => console.error("Failed to fetch user:", err));
    }
  }, []);

  // Login function
  const login = (userData, token) => {
    localStorage.setItem("authToken", token);
    localStorage.setItem("userName", userData.userName);
    localStorage.setItem("customerId", userData.customerId);

    // Save token inside user object
    setUser({ ...userData, token });

    fetchCart(userData.customerId);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("customerId");
    setUser(null);
    clearCart();
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

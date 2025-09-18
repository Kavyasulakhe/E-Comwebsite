
// import React, { useState } from "react";
// import { Box, Button, TextField, Typography, Paper, Link } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import { userLogin } from "./API/LoginApi";
// import { useUser } from "./UserContext";

// const Login = () => {
//   const navigate = useNavigate();
//   const { login } = useUser();
//   const [formData, setFormData] = useState({ userName: "", password: "" });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const validate = () => {
//     let newErrors = {};
//     if (!formData.userName) newErrors.userName = "Username is required";
//     if (!formData.password) newErrors.password = "Password is required";
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await userLogin(formData);
//       if (response.accessToken) {
//         login(
//           {
//             userName: response.userName,
//             fullName: response.fullName || response.userName,
//             customerId: response.customerId,
//           },
//           response.accessToken
//         );
//         navigate("/");
//       } else {
//         alert(response.message || "Invalid username or password");
//       }
//     } catch (error) {
//       alert(error.response?.data?.message || "Invalid username or password");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         bgcolor: "#f1f3f6",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         p: 2,
//       }}
//     >
//       <Paper
//         elevation={3}
//         sx={{
//           width: "100%",
//           maxWidth: 900,
//           display: "flex",
//           flexDirection: "row", // row layout always
//           borderRadius: 2,
//           overflow: "hidden",
//         }}
//       >
//         {/* Left Section (only visible on md and up) */}
//         <Box
//           sx={{
//             flex: 1,
//             bgcolor: "#2874f0",
//             color: "white",
//             p: 4,
//             display: { xs: "none", md: "flex" }, // ✅ hide on mobile/tablet
//             flexDirection: "column",
//             justifyContent: "center",
//             textAlign: "left",
//           }}
//         >
//           <Typography variant="h5" fontWeight="bold" gutterBottom>
//             Login
//           </Typography>
//           <Typography variant="body1">
//             Get access to your Orders, Wishlist and Recommendations
//           </Typography>
//         </Box>

//         {/* Right Section (Form) */}
//         <Box
//           sx={{
//             flex: 1,
//             p: { xs: 3, sm: 4 },
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             bgcolor: "white",
//           }}
//         >
//           <Box component="form" onSubmit={handleSubmit} noValidate>
//             <TextField
//               label="Enter Username"
//               name="userName"
//               fullWidth
//               margin="normal"
//               value={formData.userName}
//               onChange={handleChange}
//               error={Boolean(errors.userName)}
//               helperText={errors.userName}
//             />
//             <TextField
//               label="Enter Password"
//               name="password"
//               type="password"
//               fullWidth
//               margin="normal"
//               value={formData.password}
//               onChange={handleChange}
//               error={Boolean(errors.password)}
//               helperText={errors.password}
//             />

//             <Typography
//               variant="body2"
//               sx={{
//                 color: "#2874f0",
//                 mt: 1,
//                 cursor: "pointer",
//                 textAlign: "left",
//               }}
//               onClick={() => alert("Forgot password clicked")}
//             >
//               Forgot Password?
//             </Typography>

//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               sx={{
//                 mt: 3,
//                 bgcolor: "#fb641b",
//                 "&:hover": { bgcolor: "#e95b13" },
//                 py: 1.5,
//                 fontWeight: "bold",
//                 fontSize: "16px",
//               }}
//               disabled={loading}
//             >
//               {loading ? "Logging in..." : "LOGIN"}
//             </Button>

//             <Typography
//               variant="body2"
//               align="center"
//               sx={{ mt: 3, color: "grey.600" }}
//             >
//               New to Flipkart?{" "}
//               <Link
//                 component="button"
//                 onClick={() => navigate("/signup")}
//                 sx={{ color: "#2874f0", fontWeight: "bold" }}
//               >
//                 Create an account
//               </Link>
//             </Typography>
//           </Box>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { Box, Button, TextField, Typography, Paper, Link } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import { userLogin } from "./API/LoginApi";
// import { useUser } from "./UserContext";

// const Login = () => {
//   const navigate = useNavigate();
//   const { login } = useUser();
//   const [formData, setFormData] = useState({ userName: "", password: "" });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const validate = () => {
//     let newErrors = {};
//     if (!formData.userName) newErrors.userName = "Username is required";
//     if (!formData.password) newErrors.password = "Password is required";
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     setLoading(true);
//     try {
//       const response = await userLogin(formData);

//       if (response.accessToken) {
//         // ✅ Build user object
//         const userData = {
//           userName: response.userName,
//           fullName: response.fullName || response.userName,
//           customerId: response.customerId,
//           accessToken: response.accessToken,
//         };

//         // ✅ Save to context
//         login(userData, response.accessToken);

//         // ✅ Save to sessionStorage
//         sessionStorage.setItem("user", JSON.stringify(userData));

//         navigate("/");
//       } else {
//         alert(response.message || "Invalid username or password");
//       }
//     } catch (error) {
//       alert(error.response?.data?.message || "Invalid username or password");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         bgcolor: "#f1f3f6",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         p: 2,
//       }}
//     >
//       <Paper
//         elevation={3}
//         sx={{
//           width: "100%",
//           maxWidth: 900,
//           display: "flex",
//           flexDirection: "row",
//           borderRadius: 2,
//           overflow: "hidden",
//         }}
//       >
//         {/* Left Section */}
//         <Box
//           sx={{
//             flex: 1,
//             bgcolor: "#2874f0",
//             color: "white",
//             p: 4,
//             display: { xs: "none", md: "flex" },
//             flexDirection: "column",
//             justifyContent: "center",
//             textAlign: "left",
//           }}
//         >
//           <Typography variant="h5" fontWeight="bold" gutterBottom>
//             Login
//           </Typography>
//           <Typography variant="body1">
//             Get access to your Orders, Wishlist and Recommendations
//           </Typography>
//         </Box>

//         {/* Right Section (Form) */}
//         <Box
//           sx={{
//             flex: 1,
//             p: { xs: 3, sm: 4 },
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "center",
//             bgcolor: "white",
//           }}
//         >
//           <Box component="form" onSubmit={handleSubmit} noValidate>
//             <TextField
//               label="Enter Username"
//               name="userName"
//               fullWidth
//               margin="normal"
//               value={formData.userName}
//               onChange={handleChange}
//               error={Boolean(errors.userName)}
//               helperText={errors.userName}
//             />
//             <TextField
//               label="Enter Password"
//               name="password"
//               type="password"
//               fullWidth
//               margin="normal"
//               value={formData.password}
//               onChange={handleChange}
//               error={Boolean(errors.password)}
//               helperText={errors.password}
//             />

//             <Typography
//               variant="body2"
//               sx={{
//                 color: "#2874f0",
//                 mt: 1,
//                 cursor: "pointer",
//                 textAlign: "left",
//               }}
//               onClick={() => alert("Forgot password clicked")}
//             >
//               Forgot Password?
//             </Typography>

//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               sx={{
//                 mt: 3,
//                 bgcolor: "#fb641b",
//                 "&:hover": { bgcolor: "#e95b13" },
//                 py: 1.5,
//                 fontWeight: "bold",
//                 fontSize: "16px",
//               }}
//               disabled={loading}
//             >
//               {loading ? "Logging in..." : "LOGIN"}
//             </Button>

//             <Typography
//               variant="body2"
//               align="center"
//               sx={{ mt: 3, color: "grey.600" }}
//             >
//               New to Flipkart?{" "}
//               <Link
//                 component="button"
//                 onClick={() => navigate("/signup")}
//                 sx={{ color: "#2874f0", fontWeight: "bold" }}
//               >
//                 Create an account
//               </Link>
//             </Typography>
//           </Box>
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// export default Login;
import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { userLogin } from "./API/LoginApi";
import { useUser } from "./UserContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [formData, setFormData] = useState({ userName: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.userName) newErrors.userName = "Username is required";
    if (!formData.password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await userLogin(formData);

      if (response.accessToken) {
        // ✅ Build user object
        const userData = {
          userName: response.userName,
          fullName: response.fullName || response.userName,
          customerId: response.customerId,
          accessToken: response.accessToken,
        };

        // ✅ Save to context
        login(userData, response.accessToken);

        // ✅ Save to localStorage (important!)
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", response.accessToken); // 🔑 Save token in localStorage

        navigate("/");
      } else {
        alert(response.message || "Invalid username or password");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f1f3f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 900,
          display: "flex",
          flexDirection: "row",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            flex: 1,
            bgcolor: "#2874f0",
            color: "white",
            p: 4,
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            justifyContent: "center",
            textAlign: "left",
          }}
        >
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Login
          </Typography>
          <Typography variant="body1">
            Get access to your Orders, Wishlist and Recommendations
          </Typography>
        </Box>

        <Box
          sx={{
            flex: 1,
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            bgcolor: "white",
          }}
        >
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              label="Enter Username"
              name="userName"
              fullWidth
              margin="normal"
              value={formData.userName}
              onChange={handleChange}
              error={Boolean(errors.userName)}
              helperText={errors.userName}
            />
            <TextField
              label="Enter Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              value={formData.password}
              onChange={handleChange}
              error={Boolean(errors.password)}
              helperText={errors.password}
            />

            <Typography
              variant="body2"
              sx={{ color: "#2874f0", mt: 1, cursor: "pointer", textAlign: "left" }}
              onClick={() => alert("Forgot password clicked")}
            >
              Forgot Password?
            </Typography>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                bgcolor: "#fb641b",
                "&:hover": { bgcolor: "#e95b13" },
                py: 1.5,
                fontWeight: "bold",
                fontSize: "16px",
              }}
              disabled={loading}
            >
              {loading ? "Logging in..." : "LOGIN"}
            </Button>

            <Typography variant="body2" align="center" sx={{ mt: 3, color: "grey.600" }}>
              New to Flipkart?{" "}
              <Link
                component="button"
                onClick={() => navigate("/signup")}
                sx={{ color: "#2874f0", fontWeight: "bold" }}
              >
                Create an account
              </Link>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;

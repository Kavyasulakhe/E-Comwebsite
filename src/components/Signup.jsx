
import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Link,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { registerCustomer } from "./API/AuthApi";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // mobile breakpoint

  const [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "", // ✅ Added confirmPassword field
    gender: "",
    alterMobileNumber: "",
    imeiNumber: "",
    otp: "",
  });

  // ✅ State for password mismatch error
  const [passwordError, setPasswordError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // ✅ Check password match live when typing
    if (name === "password" || name === "confirmPassword") {
      setPasswordError(
        name === "password"
          ? formData.confirmPassword !== value && formData.confirmPassword !== ""
          : formData.password !== value
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Prevent submit if passwords don’t match
    if (formData.password !== formData.confirmPassword) {
      setPasswordError(true);
      alert("Passwords do not match!");
      return;
    }

    const payload = {
      ...formData,
      customerId: 0,
      insertedDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };

    try {
      const response = await registerCustomer(payload);
      console.log("Signup success:", response);
      alert("Customer registered successfully!");
      navigate("/login");
    } catch (error) {
      console.error("Signup failed:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Error while registering");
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
        px: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          mt: 8,
          width: "100%",
          maxWidth: 950,
          display: "flex",
          flexDirection: { xs: "column", md: "row" }, // column on mobile, row on desktop
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        {/* LEFT PANEL (hidden on mobile) */}
        <Box
          sx={{
            flex: 1,
            bgcolor: "#2874f0",
            color: "white",
            p: 4,
            display: { xs: "none", md: "flex" }, // hide on xs/sm, show on md+
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Looks like you are new here!
          </Typography>
          <Typography variant="body1">
            Sign up with your mobile number to get started
          </Typography>
        </Box>

        {/* RIGHT PANEL */}
        <Box
          sx={{
            flex: 2,
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            bgcolor: "white",
          }}
        >
          <Typography variant="h5" mb={2}>
            Create Account
          </Typography>
          <form onSubmit={handleSubmit}>
            {/* Username + Email */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", sm: "row" }, // stack on mobile
              }}
            >
              <TextField
                fullWidth
                label="Username"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                margin="normal"
                required
                variant="standard"
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                margin="normal"
                required
                variant="standard"
              />
            </Box>

            {/* Password + Confirm Password */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <TextField
                fullWidth
                label="New Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                margin="normal"
                required
                variant="standard"
              />
              <TextField
                fullWidth
                label="Re-type Password"
                name="confirmPassword" // ✅ fixed name
                type="password"
                value={formData.confirmPassword} // ✅ fixed value
                onChange={handleChange}
                margin="normal"
                required
                variant="standard"
                error={passwordError} // ✅ red border if mismatch
                helperText={passwordError ? "Passwords do not match" : ""} // ✅ error message
              />
            </Box>

            {/* Mobile + OTP */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <TextField
                fullWidth
                label="Mobile Number"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                margin="normal"
                required
                variant="standard"
              />
              <TextField
                fullWidth
                label="OTP"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                margin="normal"
                variant="standard"
              />
            </Box>

            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{
                mt: 3,
                bgcolor: "#fb641b",
                "&:hover": { bgcolor: "#e95b13" },
                py: 1.3,
                fontWeight: "bold",
                fontSize: "16px",
              }}
            >
              Continue
            </Button>
          </form>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "grey.600" }}
          >
            Existing User?{" "}
            <Link
              component="button"
              onClick={() => navigate("/login")}
              sx={{ color: "#2874f0", fontWeight: "bold" }}
            >
              Log in
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Signup;

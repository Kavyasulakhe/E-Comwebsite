// // // import React, { useState } from "react";
// // // import {
// // //   Dialog,
// // //   DialogTitle,
// // //   DialogContent,
// // //   DialogActions,
// // //   TextField,
// // //   Button,
// // //   Grid,
// // // } from "@mui/material";
// // // import { createAddress } from "./API/AddressAPi";
// // // import { useUser } from "./UserContext"; // 👈 use context instead of prop

// // // export default function AddressDialog({ open, onClose }) {
// // //   const { user } = useUser(); // 👈 logged-in customer data
// // //   const [formData, setFormData] = useState({
// // //     fullName: "",
// // //     mobileNumber: "",
// // //     pincode: "",
// // //     city: "",
// // //     state: "",
// // //     address: "",
// // //   });

// // //   // ✅ Handle input change
// // //   const handleChange = (e) => {
// // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // //   };

// // //   // ✅ Save address
// // //   const handleSaveAddress = async () => {
// // //     try {
// // //       if (!user || !user.customerId) {
// // //         alert("You must be logged in to save an address!");
// // //         return;
// // //       }

// // //       const payload = {
// // //         address: formData.address,
// // //         city: formData.city,
// // //         fullName: formData.fullName,
// // //         pincode: formData.pincode,
// // //         state: formData.state,
// // //         insertedDate: new Date().toISOString(),
// // //         updatedDate: new Date().toISOString(),
// // //         customerDto: {
// // //           customerId: user.customerId,
// // //           fullName: user.fullName || "",
// // //           mobileNumber: user.mobileNumber || "",
// // //           email: user.email || "",
// // //           userName: user.userName,
// // //           password: user.password || "",
// // //           gender: user.gender || "",
// // //           insertedDate: user.insertedDate || new Date().toISOString(),
// // //           updatedDate: new Date().toISOString(),
// // //         },
// // //       };

// // //       const res = await createAddress(payload);
// // //       console.log("✅ Address Saved:", res);
// // //       onClose(); // Close dialog after save
// // //     } catch (error) {
// // //       console.error("❌ Failed to save address", error);
// // //     }
// // //   };

// // //   return (
// // //     <Dialog open={open} onClose={onClose} fullWidth>
// // //       <DialogTitle>Add New Address</DialogTitle>
// // //       <DialogContent>
// // //         <Grid container spacing={2} sx={{ mt: 1 }}>
// // //           <Grid item xs={12}>
// // //             <TextField fullWidth label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={12}>
// // //             <TextField fullWidth label="Mobile Number" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={6}>
// // //             <TextField fullWidth label="Pincode" name="pincode" value={formData.pincode} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={6}>
// // //             <TextField fullWidth label="City" name="city" value={formData.city} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={6}>
// // //             <TextField fullWidth label="State" name="state" value={formData.state} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={12}>
// // //             <TextField fullWidth label="Address" name="address" value={formData.address} onChange={handleChange} multiline rows={3} />
// // //           </Grid>
// // //         </Grid>
// // //       </DialogContent>
// // //       <DialogActions>
// // //         <Button onClick={onClose} color="secondary">Cancel</Button>
// // //         <Button onClick={handleSaveAddress} variant="contained" color="primary">Save</Button>
// // //       </DialogActions>
// // //     </Dialog>
// // //   );
// // // }

// // // // import React, { useState } from "react";
// // // // import {
// // // //   Dialog,
// // // //   DialogTitle,
// // // //   DialogContent,
// // // //   DialogActions,
// // // //   TextField,
// // // //   Button,
// // // //   Grid,
// // // // } from "@mui/material";
// // // // import { createAddress } from "./API/AddressAPi";
// // // // import { useUser } from "./UserContext"; 

// // // // export default function AddressDialog({ open, onClose }) {
// // // //   const { user } = useUser(); // logged-in customer data

// // // //   const [formData, setFormData] = useState({
// // // //     fullName: "",
// // // //     mobileNumber: "",
// // // //     pincode: "",
// // // //     city: "",
// // // //     state: "",
// // // //     address: "",
// // // //   });

// // // //   // Handle input change
// // // //   const handleChange = (e) => {
// // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // //   };

// // // //   // Save address
// // // //   const handleSaveAddress = async () => {
// // // //     try {
// // // //       if (!user || !user.customerId) {
// // // //         alert("You must be logged in to save an address!");
// // // //         return;
// // // //       }

// // // //       // ✅ Exact payload matching backend spec
// // // //       const payload = {
// // // //         address: formData.address,
// // // //         addressId: 0, // always 0 for new address
// // // //         city: formData.city,
// // // //         fullName: formData.fullName,
// // // //         pincode: formData.pincode,
// // // //         state: formData.state,
// // // //         insertedDate: new Date().toISOString(),
// // // //         updatedDate: new Date().toISOString(),
// // // //         customerDto: {
// // // //           customerId: user.customerId,
// // // //           fullName: user.fullName || formData.fullName,
// // // //           mobileNumber: user.mobileNumber || formData.mobileNumber,
// // // //           email: user.email || "",
// // // //           userName: user.userName || "",
// // // //           password: user.password || "",
// // // //           alterMobileNumber: user.alterMobileNumber || "",
// // // //           gender: user.gender || "",
// // // //           imeiNumber: user.imeiNumber || "",
// // // //           otp: user.otp || "",
// // // //           newPassword: user.newPassword || "",
// // // //           insertedDate: user.insertedDate || new Date().toISOString(),
// // // //           updatedDate: new Date().toISOString(),
// // // //         },
// // // //       };

// // // //       console.log("📤 Sending payload:", payload);

// // // //       const res = await createAddress(payload);
// // // //       console.log("✅ Address Saved:", res);
// // // //       onClose();
// // // //     } catch (error) {
// // // //       console.error("❌ Failed to save address", error);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <Dialog open={open} onClose={onClose} fullWidth>
// // // //       <DialogTitle>Add New Address</DialogTitle>
// // // //       <DialogContent>
// // // //         <Grid container spacing={2} sx={{ mt: 1 }}>
// // // //           <Grid item xs={12}>
// // // //             <TextField
// // // //               fullWidth
// // // //               label="Full Name"
// // // //               name="fullName"
// // // //               value={formData.fullName}
// // // //               onChange={handleChange}
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={12}>
// // // //             <TextField
// // // //               fullWidth
// // // //               label="Mobile Number"
// // // //               name="mobileNumber"
// // // //               value={formData.mobileNumber}
// // // //               onChange={handleChange}
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               label="Pincode"
// // // //               name="pincode"
// // // //               value={formData.pincode}
// // // //               onChange={handleChange}
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               label="City"
// // // //               name="city"
// // // //               value={formData.city}
// // // //               onChange={handleChange}
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               label="State"
// // // //               name="state"
// // // //               value={formData.state}
// // // //               onChange={handleChange}
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={12}>
// // // //             <TextField
// // // //               fullWidth
// // // //               label="Address"
// // // //               name="address"
// // // //               value={formData.address}
// // // //               onChange={handleChange}
// // // //               multiline
// // // //               rows={3}
// // // //             />
// // // //           </Grid>
// // // //         </Grid>
// // // //       </DialogContent>
// // // //       <DialogActions>
// // // //         <Button onClick={onClose} color="secondary">
// // // //           Cancel
// // // //         </Button>
// // // //         <Button
// // // //           onClick={handleSaveAddress}
// // // //           variant="contained"
// // // //           color="primary"
// // // //         >
// // // //           Save
// // // //         </Button>
// // // //       </DialogActions>
// // // //     </Dialog>
// // // //   );
// // // // }

// // // // import React, { useState } from "react";
// // // // import {
// // // //   Dialog,
// // // //   DialogTitle,
// // // //   DialogContent,
// // // //   DialogActions,
// // // //   TextField,
// // // //   Button,
// // // //   Grid,
// // // //   Typography,
// // // //   RadioGroup,
// // // //   FormControlLabel,
// // // //   Radio,
// // // //   Divider,
// // // // } from "@mui/material";
// // // // import { createAddress } from "./API/AddressAPi";
// // // // import { useUser } from "./UserContext";

// // // // export default function AddressDialog({ open, onClose }) {
// // // //   const { user } = useUser(); // logged-in customer data

// // // //   const [formData, setFormData] = useState({
// // // //     fullName: "",
// // // //     mobileNumber: "",
// // // //     pincode: "",
// // // //     city: "",
// // // //     state: "",
// // // //     address: "",
// // // //     type: "Home", // default address type
// // // //   });

// // // //   // Handle input change
// // // //   const handleChange = (e) => {
// // // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // // //   };

// // // //   // Save address
// // // //   const handleSaveAddress = async () => {
// // // //     try {
// // // //       if (!user || !user.customerId) {
// // // //         alert("You must be logged in to save an address!");
// // // //         return;
// // // //       }

// // // //       const payload = {
// // // //         address: formData.address,
// // // //         addressId: 0,
// // // //         city: formData.city,
// // // //         fullName: formData.fullName,
// // // //         pincode: formData.pincode,
// // // //         state: formData.state,
// // // //         insertedDate: new Date().toISOString(),
// // // //         updatedDate: new Date().toISOString(),
// // // //         addressType: formData.type, // 🆕
// // // //         customerDto: {
// // // //           customerId: user.customerId,
// // // //           fullName: user.fullName || formData.fullName,
// // // //           mobileNumber: user.mobileNumber || formData.mobileNumber,
// // // //           email: user.email || "",
// // // //           userName: user.userName || "",
// // // //           password: user.password || "",
// // // //           alterMobileNumber: user.alterMobileNumber || "",
// // // //           gender: user.gender || "",
// // // //           imeiNumber: user.imeiNumber || "",
// // // //           otp: user.otp || "",
// // // //           newPassword: user.newPassword || "",
// // // //           insertedDate: user.insertedDate || new Date().toISOString(),
// // // //           updatedDate: new Date().toISOString(),
// // // //         },
// // // //       };

// // // //       console.log("📤 Sending payload:", payload);

// // // //       const res = await createAddress(payload);
// // // //       console.log("✅ Address Saved:", res);
// // // //       onClose();
// // // //     } catch (error) {
// // // //       console.error("❌ Failed to save address", error);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
// // // //       <DialogTitle sx={{ fontWeight: 600, fontSize: "1.2rem" }}>
// // // //         Add a New Address
// // // //       </DialogTitle>
// // // //       <Divider />
// // // //       <DialogContent sx={{ mt: 2 }}>
// // // //         <Grid container spacing={2}>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               size="small"
// // // //               label="Full Name"
// // // //               name="fullName"
// // // //               value={formData.fullName}
// // // //               onChange={handleChange}
// // // //               variant="outlined"
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               size="small"
// // // //               label="Mobile Number"
// // // //               name="mobileNumber"
// // // //               value={formData.mobileNumber}
// // // //               onChange={handleChange}
// // // //               variant="outlined"
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               size="small"
// // // //               label="Pincode"
// // // //               name="pincode"
// // // //               value={formData.pincode}
// // // //               onChange={handleChange}
// // // //               variant="outlined"
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               size="small"
// // // //               label="City"
// // // //               name="city"
// // // //               value={formData.city}
// // // //               onChange={handleChange}
// // // //               variant="outlined"
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={6}>
// // // //             <TextField
// // // //               fullWidth
// // // //               size="small"
// // // //               label="State"
// // // //               name="state"
// // // //               value={formData.state}
// // // //               onChange={handleChange}
// // // //               variant="outlined"
// // // //             />
// // // //           </Grid>
// // // //           <Grid item xs={12}>
// // // //             <TextField
// // // //               fullWidth
// // // //               size="small"
// // // //               label="Address (House No, Street, Area)"
// // // //               name="address"
// // // //               value={formData.address}
// // // //               onChange={handleChange}
// // // //               variant="outlined"
// // // //               multiline
// // // //               rows={3}
// // // //             />
// // // //           </Grid>

// // // //           {/* Address Type - Home / Work / Other */}
// // // //           <Grid item xs={12}>
// // // //             <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 500 }}>
// // // //               Address Type
// // // //             </Typography>
// // // //             <RadioGroup
// // // //               row
// // // //               name="type"
// // // //               value={formData.type}
// // // //               onChange={handleChange}
// // // //             >
// // // //               <FormControlLabel value="Home" control={<Radio />} label="Home" />
// // // //               <FormControlLabel value="Work" control={<Radio />} label="Work" />
// // // //               <FormControlLabel value="Other" control={<Radio />} label="Other" />
// // // //             </RadioGroup>
// // // //           </Grid>
// // // //         </Grid>
// // // //       </DialogContent>
// // // //       <Divider />
// // // //       <DialogActions sx={{ px: 3, pb: 2 }}>
// // // //         <Button onClick={onClose} color="secondary" sx={{ textTransform: "none" }}>
// // // //           Cancel
// // // //         </Button>
// // // //         <Button
// // // //           onClick={handleSaveAddress}
// // // //           variant="contained"
// // // //           sx={{
// // // //             backgroundColor: "#fb641b",
// // // //             textTransform: "none",
// // // //             fontWeight: 600,
// // // //             px: 3,
// // // //             "&:hover": { backgroundColor: "#e45712" },
// // // //           }}
// // // //         >
// // // //           Save & Deliver Here
// // // //         </Button>
// // // //       </DialogActions>
// // // //     </Dialog>
// // // //   );
// // // // }


// // // import React, { useState, useEffect } from "react";
// // // import {
// // //   Dialog,
// // //   DialogTitle,
// // //   DialogContent,
// // //   DialogActions,
// // //   TextField,
// // //   Button,
// // //   Grid,
// // //   Typography,
// // //   Box,
// // //   Divider,
// // // } from "@mui/material";
// // // import { createAddress, getAddressesByCustomerId, deleteAddressById  } from "./API/AddressAPi";
// // // import { useUser } from "./UserContext";

// // // export default function AddressDialog({ open, onClose }) {
// // //   const { user } = useUser();
// // //   const [formData, setFormData] = useState({
// // //     fullName: "",
// // //     mobileNumber: "",
// // //     pincode: "",
// // //     city: "",
// // //     state: "",
// // //     address: "",
// // //   });

// // //   const [addresses, setAddresses] = useState([]);
// // //   const [loading, setLoading] = useState(false);

// // //   // ✅ Fetch existing addresses when dialog opens
// // //   // useEffect(() => {
// // //   //   const fetchAddresses = async () => {
// // //   //     if (open && user?.customerId) {
// // //   //       setLoading(true);
// // //   //       try {
// // //   //         const res = await getAddressesByCustomerId(user.customerId);
// // //   //         setAddresses(res || []);
// // //   //       } catch (error) {
// // //   //         console.error("❌ Failed to fetch addresses:", error);
// // //   //       }
// // //   //       setLoading(false);
// // //   //     }
// // //   //   };
// // //   //   fetchAddresses();
// // //   // }, [open, user]);
// // //   useEffect(() => {
// // //   const fetchAddresses = async () => {
// // //     if (open && user?.customerId) {
// // //       try {
// // //         const res = await getAddressesByCustomerId(user.customerId);
// // //         setAddresses(res || []);
// // //       } catch (error) {
// // //         console.error("❌ Failed to fetch addresses:", error);
// // //       }
// // //     }
// // //   };
// // //   fetchAddresses();
// // // }, [open, user]);

// // // const handleDelete = async (addressId) => {
// // //   try {
// // //     await deleteAddressById(addressId);
// // //     // ✅ Refresh address list after delete
// // //     const updated = await getAddressesByCustomerId(user.customerId);
// // //     setAddresses(updated || []);
// // //   } catch (error) {
// // //     console.error("❌ Failed to delete address", error);
// // //   }
// // // };


// // //   const handleChange = (e) => {
// // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // //   };

// // //   const handleSaveAddress = async () => {
// // //     try {
// // //       if (!user || !user.customerId) {
// // //         alert("You must be logged in to save an address!");
// // //         return;
// // //       }

// // //       const payload = {
// // //         address: formData.address,
// // //         city: formData.city,
// // //         fullName: formData.fullName,
// // //         pincode: formData.pincode,
// // //         state: formData.state,
// // //         insertedDate: new Date().toISOString(),
// // //         updatedDate: new Date().toISOString(),
// // //         customerDto: {
// // //           customerId: user.customerId,
// // //           fullName: user.fullName || "",
// // //           mobileNumber: user.mobileNumber || "",
// // //           email: user.email || "",
// // //           userName: user.userName,
// // //           password: user.password || "",
// // //           gender: user.gender || "",
// // //           insertedDate: user.insertedDate || new Date().toISOString(),
// // //           updatedDate: new Date().toISOString(),
// // //         },
// // //       };

// // //       const res = await createAddress(payload);
// // //       console.log("✅ Address Saved:", res);

// // //       // refresh list after save
// // //       const updated = await getAddressesByCustomerId(user.customerId);
// // //       setAddresses(updated || []);

// // //       setFormData({
// // //         fullName: "",
// // //         mobileNumber: "",
// // //         pincode: "",
// // //         city: "",
// // //         state: "",
// // //         address: "",
// // //       });

// // //     } catch (error) {
// // //       console.error("❌ Failed to save address", error);
// // //     }
// // //   };

// // //   return (
// // //     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
// // //       <DialogTitle>Manage Addresses</DialogTitle>
// // //       <DialogContent dividers>
// // //         {/* Show existing addresses like Flipkart */}
// // //         {loading ? (
// // //           <Typography>Loading addresses...</Typography>
// // //         ) : addresses.length > 0 ? (
// // //           addresses.map((addr) => (
// // //             <Box
// // //               key={addr.addressId}
// // //               sx={{
// // //                 border: "1px solid #ddd",
// // //                 borderRadius: 2,
// // //                 p: 2,
// // //                 mb: 2,
// // //               }}
// // //             >
// // //               <Typography fontWeight={600}>{addr.fullName}</Typography>
// // //               <Typography>{addr.address}</Typography>
// // //               <Typography>
// // //                 {addr.city}, {addr.state} - {addr.pincode}
// // //               </Typography>
// // //               <Typography>Mobile: {addr.mobileNumber}</Typography>
// // //               <Box mt={1}>
// // //                 <Button size="small" variant="outlined" sx={{ mr: 1 }}>
// // //                   Edit
// // //                 </Button>
// // //                 {/* <Button size="small" color="error" variant="outlined">
// // //                   Delete
// // //                 </Button> */}
// // //                      <Button
// // //   size="small"
// // //   color="error"
// // //   variant="outlined"
// // //   onClick={() => handleDelete(addr.addressId)}
// // // >
// // //   Delete
// // // </Button>
// // //               </Box>
// // //             </Box>
// // //           ))
// // //         ) : (
// // //           <Typography>No saved addresses yet. Please add one.</Typography>
// // //         )}

// // //         <Divider sx={{ my: 2 }} />

// // //         {/* Add new address form */}
// // //         <Typography variant="h6" gutterBottom>
// // //           Add New Address
// // //         </Typography>
// // //         <Grid container spacing={2}>
// // //           <Grid item xs={12}>
// // //             <TextField fullWidth label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={12}>
// // //             <TextField fullWidth label="Mobile Number" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={6}>
// // //             <TextField fullWidth label="Pincode" name="pincode" value={formData.pincode} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={6}>
// // //             <TextField fullWidth label="City" name="city" value={formData.city} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={6}>
// // //             <TextField fullWidth label="State" name="state" value={formData.state} onChange={handleChange} />
// // //           </Grid>
// // //           <Grid item xs={12}>
// // //             <TextField fullWidth label="Address" name="address" value={formData.address} onChange={handleChange} multiline rows={3} />
// // //           </Grid>
// // //         </Grid>
// // //       </DialogContent>
// // //       <DialogActions>
// // //         <Button onClick={onClose} color="secondary">Close</Button>
// // //         <Button onClick={handleSaveAddress} variant="contained" color="primary">Save</Button>
   

// // //       </DialogActions>
// // //     </Dialog>
// // //   );
// // // }

// // import React, { useState, useEffect } from "react";
// // import {
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   TextField,
// //   Button,
// //   Grid,
// //   Typography,
// //   Box,
// //   Divider,
// // } from "@mui/material";
// // import { createAddress, getAddressesByCustomerId, deleteAddressById } from "./API/AddressAPi";
// // import { useUser } from "./UserContext";

// // export default function AddressDialog({ open, onClose }) {
// //   const { user } = useUser();
// //   const [formData, setFormData] = useState({
// //     fullName: "",
// //     mobileNumber: "",
// //     pincode: "",
// //     city: "",
// //     state: "",
// //     address: "",
// //   });

// //   const [addresses, setAddresses] = useState([]);
// //   const [loading, setLoading] = useState(false);
// //   const [showAddForm, setShowAddForm] = useState(false); // 👈 toggle state

// //   useEffect(() => {
// //     const fetchAddresses = async () => {
// //       if (open && user?.customerId) {
// //         try {
// //           const res = await getAddressesByCustomerId(user.customerId);
// //           setAddresses(res || []);
// //         } catch (error) {
// //           console.error("❌ Failed to fetch addresses:", error);
// //         }
// //       }
// //     };
// //     fetchAddresses();
// //   }, [open, user]);

// //   const handleDelete = async (addressId) => {
// //     try {
// //       await deleteAddressById(addressId);
// //       const updated = await getAddressesByCustomerId(user.customerId);
// //       setAddresses(updated || []);
// //     } catch (error) {
// //       console.error("❌ Failed to delete address", error);
// //     }
// //   };

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSaveAddress = async () => {
// //     try {
// //       if (!user || !user.customerId) {
// //         alert("You must be logged in to save an address!");
// //         return;
// //       }

// //       const payload = {
// //         address: formData.address,
// //         city: formData.city,
// //         fullName: formData.fullName,
// //         pincode: formData.pincode,
// //         state: formData.state,
// //         insertedDate: new Date().toISOString(),
// //         updatedDate: new Date().toISOString(),
// //         customerDto: {
// //           customerId: user.customerId,
// //           fullName: user.fullName || "",
// //           mobileNumber: user.mobileNumber || "",
// //           email: user.email || "",
// //           userName: user.userName,
// //           password: user.password || "",
// //           gender: user.gender || "",
// //           insertedDate: user.insertedDate || new Date().toISOString(),
// //           updatedDate: new Date().toISOString(),
// //         },
// //       };

// //       await createAddress(payload);

// //       const updated = await getAddressesByCustomerId(user.customerId);
// //       setAddresses(updated || []);

// //       // Reset form
// //       setFormData({
// //         fullName: "",
// //         mobileNumber: "",
// //         pincode: "",
// //         city: "",
// //         state: "",
// //         address: "",
// //       });

// //       setShowAddForm(false); // 👈 hide form after save

// //     } catch (error) {
// //       console.error("❌ Failed to save address", error);
// //     }
// //   };

// //   return (
// //     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
// //       <DialogTitle>Manage Addresses</DialogTitle>
// //       <DialogContent dividers>
// //         {loading ? (
// //           <Typography>Loading addresses...</Typography>
// //         ) : addresses.length > 0 ? (
// //           addresses.map((addr) => (
// //             <Box
// //               key={addr.addressId}
// //               sx={{
// //                 border: "1px solid #ddd",
// //                 borderRadius: 2,
// //                 p: 2,
// //                 mb: 2,
// //               }}
// //             >
// //               <Typography fontWeight={600}>{addr.fullName}</Typography>
// //               <Typography>{addr.address}</Typography>
// //               <Typography>
// //                 {addr.city}, {addr.state} - {addr.pincode}
// //               </Typography>
// //               <Typography>Mobile: {addr.mobileNumber}</Typography>
// //               <Box mt={1}>
// //                 <Button size="small" variant="outlined" sx={{ mr: 1 }}>
// //                   Edit
// //                 </Button>
// //                 <Button
// //                   size="small"
// //                   color="error"
// //                   variant="outlined"
// //                   onClick={() => handleDelete(addr.addressId)}
// //                 >
// //                   Delete
// //                 </Button>
// //               </Box>
// //             </Box>
// //           ))
// //         ) : (
// //           <Typography>No saved addresses yet. Please add one.</Typography>
// //         )}

// //         <Divider sx={{ my: 2 }} />

// //         {/* + Add new address button */}
// //         {!showAddForm ? (
// //           <Button
// //             variant="text"
// //             color="primary"
// //             onClick={() => setShowAddForm(true)}
// //           >
// //             + Add a new address
// //           </Button>
// //         ) : (
// //           <>
// //             <Typography variant="h6" gutterBottom>
// //               Add New Address
// //             </Typography>
// //             <Grid container spacing={2}>
// //               <Grid item xs={12}>
// //                 <TextField fullWidth label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
// //               </Grid>
// //               <Grid item xs={12}>
// //                 <TextField fullWidth label="Mobile Number" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} />
// //               </Grid>
// //               <Grid item xs={6}>
// //                 <TextField fullWidth label="Pincode" name="pincode" value={formData.pincode} onChange={handleChange} />
// //               </Grid>
// //               <Grid item xs={6}>
// //                 <TextField fullWidth label="City" name="city" value={formData.city} onChange={handleChange} />
// //               </Grid>
// //               <Grid item xs={6}>
// //                 <TextField fullWidth label="State" name="state" value={formData.state} onChange={handleChange} />
// //               </Grid>
// //               <Grid item xs={12}>
// //                 <TextField fullWidth label="Address" name="address" value={formData.address} onChange={handleChange} multiline rows={3} />
// //               </Grid>
// //             </Grid>
// //             <Box mt={2}>
// //               <Button
// //                 variant="contained"
// //                 color="primary"
// //                 onClick={handleSaveAddress}
// //                 sx={{ mr: 1 }}
// //               >
// //                 Save and Deliver Here
// //               </Button>
// //               <Button
// //                 variant="text"
// //                 color="secondary"
// //                 onClick={() => setShowAddForm(false)}
// //               >
// //                 Cancel
// //               </Button>
// //             </Box>
// //           </>
// //         )}
// //       </DialogContent>
// //       <DialogActions>
// //         <Button onClick={onClose} color="secondary">Close</Button>
// //       </DialogActions>
// //     </Dialog>
// //   );
// // }

// import React, { useState, useEffect } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   Grid,
//   Typography,
//   Box,
//   Divider,
// } from "@mui/material";
// import { createAddress, getAddressesByCustomerId, deleteAddressById } from "./API/AddressAPi";
// import { useUser } from "./UserContext";

// export default function AddressDialog({ open, onClose }) {
//   const { user } = useUser();
//   const [formData, setFormData] = useState({
//     fullName: "",
//     mobileNumber: "",
//     pincode: "",
//     city: "",
//     state: "",
//     address: "",
//   });

//   const [addresses, setAddresses] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showAddForm, setShowAddForm] = useState(false);

//   useEffect(() => {
//     const fetchAddresses = async () => {
//       if (open && user?.customerId) {
//         try {
//           const res = await getAddressesByCustomerId(user.customerId);
//           setAddresses(res || []);
//         } catch (error) {
//           console.error("❌ Failed to fetch addresses:", error);
//         }
//       }
//     };
//     fetchAddresses();
//   }, [open, user]);

//   const handleDelete = async (addressId) => {
//     try {
//       await deleteAddressById(addressId);
//       const updated = await getAddressesByCustomerId(user.customerId);
//       setAddresses(updated || []);
//     } catch (error) {
//       console.error("❌ Failed to delete address", error);
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSaveAddress = async () => {
//     try {
//       if (!user || !user.customerId) {
//         alert("You must be logged in to save an address!");
//         return;
//       }

//       const payload = {
//         address: formData.address,
//         city: formData.city,
//         fullName: formData.fullName,
//         pincode: formData.pincode,
//         state: formData.state,
//         insertedDate: new Date().toISOString(),
//         updatedDate: new Date().toISOString(),
//         customerDto: {
//           customerId: user.customerId,
//           fullName: user.fullName || "",
//           mobileNumber: user.mobileNumber || "",
//           email: user.email || "",
//           userName: user.userName,
//           password: user.password || "",
//           gender: user.gender || "",
//           insertedDate: user.insertedDate || new Date().toISOString(),
//           updatedDate: new Date().toISOString(),
//         },
//       };

//       await createAddress(payload);

//       const updated = await getAddressesByCustomerId(user.customerId);
//       setAddresses(updated || []);

//       setFormData({
//         fullName: "",
//         mobileNumber: "",
//         pincode: "",
//         city: "",
//         state: "",
//         address: "",
//       });
//       setShowAddForm(false);
//     } catch (error) {
//       console.error("❌ Failed to save address", error);
//     }
//   };

//   // 👉 Use current location
//   const handleUseCurrentLocation = () => {
//     if (!navigator.geolocation) {
//       alert("Geolocation is not supported by your browser");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(async (pos) => {
//       const { latitude, longitude } = pos.coords;
//       try {
//         // Reverse geocode using OpenStreetMap Nominatim (free API)
//         const res = await fetch(
//           `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//         );
//         const data = await res.json();

//         const address = data.address || {};

//         setFormData((prev) => ({
//           ...prev,
//           address: data.display_name || "",
//           city: address.city || address.town || address.village || "",
//           state: address.state || "",
//           pincode: address.postcode || "",
//         }));
//       } catch (error) {
//         console.error("❌ Error fetching location:", error);
//       }
//     });
//   };

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle>Manage Addresses</DialogTitle>
//       <DialogContent dividers>
//         {loading ? (
//           <Typography>Loading addresses...</Typography>
//         ) : addresses.length > 0 ? (
//           addresses.map((addr) => (
//             <Box
//               key={addr.addressId}
//               sx={{ border: "1px solid #ddd", borderRadius: 2, p: 2, mb: 2 }}
//             >
//               <Typography fontWeight={600}>{addr.fullName}</Typography>
//               <Typography>{addr.address}</Typography>
//               <Typography>
//                 {addr.city}, {addr.state} - {addr.pincode}
//               </Typography>
//               <Typography>Mobile: {addr.mobileNumber}</Typography>
//               <Box mt={1}>
//                 <Button size="small" variant="outlined" sx={{ mr: 1 }}>
//                   Edit
//                 </Button>
//                 <Button
//                   size="small"
//                   color="error"
//                   variant="outlined"
//                   onClick={() => handleDelete(addr.addressId)}
//                 >
//                   Delete
//                 </Button>
//               </Box>
//             </Box>
//           ))
//         ) : (
//           <Typography>No saved addresses yet. Please add one.</Typography>
//         )}

//         <Divider sx={{ my: 2 }} />

//         {!showAddForm ? (
//           <Button
//             variant="text"
//             color="primary"
//             onClick={() => setShowAddForm(true)}
//           >
//             + Add a new address
//           </Button>
//         ) : (
//           <>
//             <Typography variant="h6" gutterBottom>
//               Add New Address
//             </Typography>

//             {/* 📍 Use current location button */}
//             <Button
//               variant="outlined"
//               color="secondary"
//               onClick={handleUseCurrentLocation}
//               sx={{ mb: 2 }}
//             >
//               📍 Use My Current Location
//             </Button>

//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Mobile Number"
//                   name="mobileNumber"
//                   value={formData.mobileNumber}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="Pincode"
//                   name="pincode"
//                   value={formData.pincode}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="City"
//                   name="city"
//                   value={formData.city}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="State"
//                   name="state"
//                   value={formData.state}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   multiline
//                   rows={3}
//                 />
//               </Grid>
//             </Grid>
//             <Box mt={2}>
//               <Button
//                 variant="contained"
//                 color="primary"
//                 onClick={handleSaveAddress}
//                 sx={{ mr: 1 }}
//               >
//                 Save and Deliver Here
//               </Button>
//               <Button
//                 variant="text"
//                 color="secondary"
//                 onClick={() => setShowAddForm(false)}
//               >
//                 Cancel
//               </Button>
//             </Box>
//           </>
//         )}
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose} color="secondary">
//           Close
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// }
// import React, { useState, useEffect } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   Grid,
//   Typography,
//   Box,
//   Divider,
//   Radio,
//   RadioGroup,
//   FormControlLabel,
// } from "@mui/material";
// import {
//   createAddress,
//   getAddressesByCustomerId,
//   deleteAddressById,
// } from "./API/AddressAPi";
// import { useUser } from "./UserContext";

// export default function AddressDialog({ open, onClose, onConfirm }) {
//   const { user } = useUser();
//   const [formData, setFormData] = useState({
//     fullName: "",
//     mobileNumber: "",
//     pincode: "",
//     city: "",
//     state: "",
//     address: "",
//   });

//   const [addresses, setAddresses] = useState([]);
//   const [selectedAddressId, setSelectedAddressId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showAddForm, setShowAddForm] = useState(false);

//   useEffect(() => {
//     const fetchAddresses = async () => {
//       if (open && user?.customerId) {
//         try {
//           const res = await getAddressesByCustomerId(user.customerId);
//           setAddresses(res || []);
//         } catch (error) {
//           console.error("❌ Failed to fetch addresses:", error);
//         }
//       }
//     };
//     fetchAddresses();
//   }, [open, user]);

//   const handleDelete = async (addressId) => {
//     try {
//       await deleteAddressById(addressId);
//       const updated = await getAddressesByCustomerId(user.customerId);
//       setAddresses(updated || []);
//     } catch (error) {
//       console.error("❌ Failed to delete address", error);
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSaveAddress = async () => {
//     try {
//       if (!user || !user.customerId) {
//         alert("You must be logged in to save an address!");
//         return;
//       }

//       const payload = {
//         address: formData.address,
//         city: formData.city,
//         fullName: formData.fullName,
//         pincode: formData.pincode,
//         state: formData.state,
//         insertedDate: new Date().toISOString(),
//         updatedDate: new Date().toISOString(),
//         customerDto: {
//           customerId: user.customerId,
//           fullName: user.fullName || "",
//           mobileNumber: user.mobileNumber || "",
//           email: user.email || "",
//           userName: user.userName,
//           password: user.password || "",
//           gender: user.gender || "",
//           insertedDate: user.insertedDate || new Date().toISOString(),
//           updatedDate: new Date().toISOString(),
//         },
//       };

//       await createAddress(payload);

//       const updated = await getAddressesByCustomerId(user.customerId);
//       setAddresses(updated || []);

//       setFormData({
//         fullName: "",
//         mobileNumber: "",
//         pincode: "",
//         city: "",
//         state: "",
//         address: "",
//       });
//       setShowAddForm(false);
//     } catch (error) {
//       console.error("❌ Failed to save address", error);
//     }
//   };

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle>Manage Addresses</DialogTitle>
//       <DialogContent dividers>
//         {loading ? (
//           <Typography>Loading addresses...</Typography>
//         ) : addresses.length > 0 ? (
//           <RadioGroup
//             value={selectedAddressId}
//             onChange={(e) => setSelectedAddressId(Number(e.target.value))}
//           >
//             {addresses.map((addr) => (
//               <Box
//                 key={addr.addressId}
//                 sx={{ border: "1px solid #ddd", borderRadius: 2, p: 2, mb: 2 }}
//               >
//                 <FormControlLabel
//                   value={addr.addressId}
//                   control={<Radio />}
//                   label={
//                     <Box>
//                       <Typography fontWeight={600}>{addr.fullName}</Typography>
//                       <Typography>{addr.address}</Typography>
//                       <Typography>
//                         {addr.city}, {addr.state} - {addr.pincode}
//                       </Typography>
//                       <Typography>Mobile: {addr.mobileNumber}</Typography>
//                     </Box>
//                   }
//                 />
//                 <Box mt={1}>
//                   <Button size="small" variant="outlined" sx={{ mr: 1 }}>
//                     Edit
//                   </Button>
//                   <Button
//                     size="small"
//                     color="error"
//                     variant="outlined"
//                     onClick={() => handleDelete(addr.addressId)}
//                   >
//                     Delete
//                   </Button>
//                 </Box>
//               </Box>
//             ))}
//           </RadioGroup>
//         ) : (
//           <Typography>No saved addresses yet. Please add one.</Typography>
//         )}

//         <Divider sx={{ my: 2 }} />

//         {!showAddForm ? (
//           <Button
//             variant="text"
//             color="primary"
//             onClick={() => setShowAddForm(true)}
//           >
//             + Add a new address
//           </Button>
//         ) : (
//           <>
//             <Typography variant="h6" gutterBottom>
//               Add New Address
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Mobile Number"
//                   name="mobileNumber"
//                   value={formData.mobileNumber}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="Pincode"
//                   name="pincode"
//                   value={formData.pincode}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="City"
//                   name="city"
//                   value={formData.city}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="State"
//                   name="state"
//                   value={formData.state}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   multiline
//                   rows={3}
//                 />
//               </Grid>
//             </Grid>
//             <Box mt={2}>
//               <Button
//                 variant="contained"
//                 color="primary"
//                 onClick={handleSaveAddress}
//                 sx={{ mr: 1 }}
//               >
//                 Save and Deliver Here
//               </Button>
//               <Button
//                 variant="text"
//                 color="secondary"
//                 onClick={() => setShowAddForm(false)}
//               >
//                 Cancel
//               </Button>
//             </Box>
//           </>
//         )}
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose} color="secondary">
//           Close
//         </Button>
//         <Button
//           onClick={() => {
//             if (selectedAddressId) {
//               onConfirm(selectedAddressId);
//             } else {
//               alert("Please select an address to continue");
//             }
//           }}
//           variant="contained"
//           color="primary"
//         >
//           Deliver Here
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// }
// import React, { useState, useEffect } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   Grid,
//   Typography,
//   Box,
//   Divider,
//   Radio,
//   RadioGroup,
//   FormControlLabel,
// } from "@mui/material";
// import {
//   createAddress,
//   getAddressesByCustomerId,
//   deleteAddressById,
// } from "./API/AddressAPi";
// import { useUser } from "./UserContext";

// export default function AddressDialog({ open, onClose, onConfirm }) {
//   const { user } = useUser();
//   const [formData, setFormData] = useState({
//     fullName: "",
//     mobileNumber: "",
//     pincode: "",
//     city: "",
//     state: "",
//     address: "",
//   });

//   const [addresses, setAddresses] = useState([]);
//   const [selectedAddressId, setSelectedAddressId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showAddForm, setShowAddForm] = useState(false);

//   useEffect(() => {
//     const fetchAddresses = async () => {
//       if (open && user?.customerId) {
//         try {
//           const res = await getAddressesByCustomerId(user.customerId);
//           setAddresses(res || []);
//         } catch (error) {
//           console.error("❌ Failed to fetch addresses:", error);
//         }
//       }
//     };
//     fetchAddresses();
//   }, [open, user]);

//   const handleDelete = async (addressId) => {
//     try {
//       await deleteAddressById(addressId);
//       const updated = await getAddressesByCustomerId(user.customerId);
//       setAddresses(updated || []);
//     } catch (error) {
//       console.error("❌ Failed to delete address", error);
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // 🔥 Updated Save + Deliver handler
//   const handleSaveAddress = async () => {
//     try {
//       if (!user || !user.customerId) {
//         alert("You must be logged in to save an address!");
//         return;
//       }

//       const payload = {
//         address: formData.address,
//         city: formData.city,
//         fullName: formData.fullName,
//         pincode: formData.pincode,
//         state: formData.state,
//         insertedDate: new Date().toISOString(),
//         updatedDate: new Date().toISOString(),
//         customerDto: {
//           customerId: user.customerId,
//           fullName: user.fullName || "",
//           mobileNumber: user.mobileNumber || "",
//           email: user.email || "",
//           userName: user.userName,
//           password: user.password || "",
//           gender: user.gender || "",
//           insertedDate: user.insertedDate || new Date().toISOString(),
//           updatedDate: new Date().toISOString(),
//         },
//       };

//       // 1️⃣ Save new address
//       const saved = await createAddress(payload);

//       // 2️⃣ Refresh addresses
//       const updated = await getAddressesByCustomerId(user.customerId);
//       setAddresses(updated || []);

//       // 3️⃣ Auto-select new address
//       const newAddrId =
//         saved?.data?.addressId || updated[updated.length - 1]?.addressId;
//       setSelectedAddressId(newAddrId);

//       // 4️⃣ Immediately confirm (this triggers Cart.jsx → PlaceOrder API)
//       if (newAddrId) {
//         onConfirm(newAddrId);
//       }

//       // reset form
//       setFormData({
//         fullName: "",
//         mobileNumber: "",
//         pincode: "",
//         city: "",
//         state: "",
//         address: "",
//       });
//       setShowAddForm(false);
//     } catch (error) {
//       console.error("❌ Failed to save address", error);
//     }
//   };

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle>Manage Addresses</DialogTitle>
//       <DialogContent dividers>
//         {loading ? (
//           <Typography>Loading addresses...</Typography>
//         ) : addresses.length > 0 ? (
//           <RadioGroup
//             value={selectedAddressId}
//             onChange={(e) => setSelectedAddressId(Number(e.target.value))}
//           >
//             {addresses.map((addr) => (
//               <Box
//                 key={addr.addressId}
//                 sx={{ border: "1px solid #ddd", borderRadius: 2, p: 2, mb: 2 }}
//               >
//                 <FormControlLabel
//                   value={addr.addressId}
//                   control={<Radio />}
//                   label={
//                     <Box>
//                       <Typography fontWeight={600}>{addr.fullName}</Typography>
//                       <Typography>{addr.address}</Typography>
//                       <Typography>
//                         {addr.city}, {addr.state} - {addr.pincode}
//                       </Typography>
//                       <Typography>Mobile: {addr.mobileNumber}</Typography>
//                     </Box>
//                   }
//                 />
//                 <Box mt={1}>
//                   <Button size="small" variant="outlined" sx={{ mr: 1 }}>
//                     Edit
//                   </Button>
//                   <Button
//                     size="small"
//                     color="error"
//                     variant="outlined"
//                     onClick={() => handleDelete(addr.addressId)}
//                   >
//                     Delete
//                   </Button>
//                 </Box>
//               </Box>
//             ))}
//           </RadioGroup>
//         ) : (
//           <Typography>No saved addresses yet. Please add one.</Typography>
//         )}

//         <Divider sx={{ my: 2 }} />

//         {!showAddForm ? (
//           <Button
//             variant="text"
//             color="primary"
//             onClick={() => setShowAddForm(true)}
//           >
//             + Add a new address
//           </Button>
//         ) : (
//           <>
//             <Typography variant="h6" gutterBottom>
//               Add New Address
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Full Name"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Mobile Number"
//                   name="mobileNumber"
//                   value={formData.mobileNumber}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="Pincode"
//                   name="pincode"
//                   value={formData.pincode}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="City"
//                   name="city"
//                   value={formData.city}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={6}>
//                 <TextField
//                   fullWidth
//                   label="State"
//                   name="state"
//                   value={formData.state}
//                   onChange={handleChange}
//                 />
//               </Grid>
//               <Grid item xs={12}>
//                 <TextField
//                   fullWidth
//                   label="Address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   multiline
//                   rows={3}
//                 />
//               </Grid>
//             </Grid>
//             <Box mt={2}>
//               <Button
//                 variant="contained"
//                 color="primary"
//                 onClick={handleSaveAddress}
//                 sx={{ mr: 1 }}
//               >
//                 Save and Deliver Here
//               </Button>
//               <Button
//                 variant="text"
//                 color="secondary"
//                 onClick={() => setShowAddForm(false)}
//               >
//                 Cancel
//               </Button>
//             </Box>
//           </>
//         )}
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose} color="secondary">
//           Close
//         </Button>
//         <Button
//           onClick={() => {
//             if (selectedAddressId) {
//               onConfirm(selectedAddressId);
//             } else {
//               alert("Please select an address to continue");
//             }
//           }}
//           variant="contained"
//           color="primary"
//         >
//           Deliver Here
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// }
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Typography,
  Box,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel,
} from "@mui/material";
import {
  createAddress,
  getAddressesByCustomerId,
  deleteAddressById,
} from "./API/AddressAPi";
import { useUser } from "./UserContext";

export default function AddressDialog({ open, onClose, onConfirm }) {
  const { user } = useUser();
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    pincode: "",
    city: "",
    state: "",
    address: "",
  });

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    const fetchAddresses = async () => {
      if (open && user?.customerId) {
        try {
          const res = await getAddressesByCustomerId(user.customerId);
          setAddresses(res || []);
        } catch (error) {
          console.error("❌ Failed to fetch addresses:", error);
        }
      }
    };
    fetchAddresses();
  }, [open, user]);

  const handleDelete = async (addressId) => {
    try {
      await deleteAddressById(addressId);
      const updated = await getAddressesByCustomerId(user.customerId);
      setAddresses(updated || []);
    } catch (error) {
      console.error("❌ Failed to delete address", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔥 Updated Save + Deliver handler
  const handleSaveAddress = async () => {
    try {
      if (!user || !user.customerId) {
        alert("You must be logged in to save an address!");
        return;
      }

      const payload = {
        address: formData.address,
        city: formData.city,
        fullName: formData.fullName,
        pincode: formData.pincode,
        state: formData.state,
        insertedDate: new Date().toISOString(),
        updatedDate: new Date().toISOString(),
        customerDto: {
          customerId: user.customerId,
          fullName: user.fullName || "",
          mobileNumber: user.mobileNumber || "",
          email: user.email || "",
          userName: user.userName,
          password: user.password || "",
          gender: user.gender || "",
          insertedDate: user.insertedDate || new Date().toISOString(),
          updatedDate: new Date().toISOString(),
        },
      };

      // 1️⃣ Save new address
      const saved = await createAddress(payload);

      // 2️⃣ Refresh addresses
      const updated = await getAddressesByCustomerId(user.customerId);
      setAddresses(updated || []);

      // 3️⃣ Auto-select new address
      const newAddrId =
        saved?.data?.addressId || updated[updated.length - 1]?.addressId;
      setSelectedAddressId(newAddrId);

      // 4️⃣ Immediately confirm (this triggers Cart.jsx → PlaceOrder API)
      if (newAddrId) {
        onConfirm(newAddrId);
      }

      // reset form
      setFormData({
        fullName: "",
        mobileNumber: "",
        pincode: "",
        city: "",
        state: "",
        address: "",
      });
      setShowAddForm(false);
    } catch (error) {
      console.error("❌ Failed to save address", error);
    }
  };

  // 🔹 New handler: get current location and fill form
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        console.log("Lat:", latitude, "Lng:", longitude);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await response.json();

          setFormData((prev) => ({
            ...prev,
            address: data.address.road || data.display_name || "",
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "",
            state: data.address.state || "",
            pincode: data.address.postcode || "",
          }));
        } catch (err) {
          console.error("Failed to fetch address from coordinates:", err);
          alert("Unable to fetch address from your location.");
        }
      },
      (error) => {
        console.error(error);
        alert("Unable to retrieve your location. Please try again.");
      }
    );
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Manage Addresses</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Typography>Loading addresses...</Typography>
        ) : addresses.length > 0 ? (
          <RadioGroup
            value={selectedAddressId}
            onChange={(e) => setSelectedAddressId(Number(e.target.value))}
          >
            {addresses.map((addr) => (
              <Box
                key={addr.addressId}
                sx={{ border: "1px solid #ddd", borderRadius: 2, p: 2, mb: 2 }}
              >
                <FormControlLabel
                  value={addr.addressId}
                  control={<Radio />}
                  label={
                    <Box>
                      <Typography fontWeight={600}>{addr.fullName}</Typography>
                      <Typography>{addr.address}</Typography>
                      <Typography>
                        {addr.city}, {addr.state} - {addr.pincode}
                      </Typography>
                      <Typography>Mobile: {addr.mobileNumber}</Typography>
                    </Box>
                  }
                />
                <Box mt={1}>
                  <Button size="small" variant="outlined" sx={{ mr: 1 }}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    variant="outlined"
                    onClick={() => handleDelete(addr.addressId)}
                  >
                    Delete
                  </Button>
                </Box>
              </Box>
            ))}
          </RadioGroup>
        ) : (
          <Typography>No saved addresses yet. Please add one.</Typography>
        )}

        <Divider sx={{ my: 2 }} />

        {!showAddForm ? (
          <Button
            variant="text"
            color="primary"
            onClick={() => setShowAddForm(true)}
          >
            + Add a new address
          </Button>
        ) : (
          <>
            {/* 🔹 Use Current Location button */}
            <Button
              variant="outlined"
              color="secondary"
              sx={{ mb: 2 }}
              onClick={handleUseCurrentLocation}
            >
              Use Current Location
            </Button>

            <Typography variant="h6" gutterBottom>
              Add New Address
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Mobile Number"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Pincode"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="State"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  multiline
                  rows={3}
                />
              </Grid>
            </Grid>
            <Box mt={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveAddress}
                sx={{ mr: 1 }}
              >
                Save and Deliver Here
              </Button>
              <Button
                variant="text"
                color="secondary"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
            </Box>
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Close
        </Button>
        <Button
          onClick={() => {
            if (selectedAddressId) {
              onConfirm(selectedAddressId);
            } else {
              alert("Please select an address to continue");
            }
          }}
          variant="contained"
          color="primary"
        >
          Deliver Here
        </Button>
      </DialogActions>
    </Dialog>
  );
}

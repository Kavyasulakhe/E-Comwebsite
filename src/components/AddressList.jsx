// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Button,
//   Typography,
//   Radio,
//   RadioGroup,
//   FormControlLabel,
//   Divider,
//   IconButton,
//   Grid,
//   Paper,
// } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { getAddressesByCustomerId, deleteAddressByAddressId } from "./API/AddressAPi";
// import AddressDialog from "./AddressDialog";
// import { useUser } from "./UserContext";

// export default function AddressList() {
//   const { user } = useUser();
//   const [addresses, setAddresses] = useState([]);
//   const [selectedAddressId, setSelectedAddressId] = useState(null);
//   const [openDialog, setOpenDialog] = useState(false);
//   const [editData, setEditData] = useState(null);

//   const fetchAddresses = async () => {
//     if (!user?.customerId) return;
//     try {
//       const res = await getAddressesByCustomerId(user.customerId);
//       setAddresses(res || []);
//       if (res?.length > 0 && !selectedAddressId) {
//         setSelectedAddressId(res[0].addressId);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchAddresses();
//   }, [user]);

//   const handleEdit = (addr) => {
//     setEditData(addr);
//     setOpenDialog(true);
//   };

//   const handleDelete = async (addressId) => {
//     if (window.confirm("Are you sure you want to delete this address?")) {
//       try {
//         await deleteAddressByAddressId(addressId);
//         fetchAddresses();
//       } catch (err) {
//         console.error(err);
//       }
//     }
//   };

//   const handleSelect = (addressId) => setSelectedAddressId(addressId);

//   return (
//     <Box p={2}>
//       <Typography variant="h6" sx={{ fontWeight: 600, color: "#2874f0", p: 1 }}>
//         DELIVERY ADDRESS
//       </Typography>

//       <RadioGroup value={selectedAddressId} onChange={(e) => handleSelect(e.target.value)}>
//         {addresses.map((addr) => (
//           <Paper
//             key={addr.addressId}
//             sx={{
//               p: 2,
//               mb: 2,
//               borderRadius: 1,
//               border: selectedAddressId === String(addr.addressId) ? "2px solid #2874f0" : "1px solid #ddd",
//             }}
//           >
//             <Grid container justifyContent="space-between" alignItems="center">
//               <Grid item xs={10}>
//                 <FormControlLabel
//                   value={String(addr.addressId)}
//                   control={<Radio />}
//                   label={
//                     <Box>
//                       <Typography sx={{ fontWeight: 600 }}>
//                         {addr.fullName}{" "}
//                         <span
//                           style={{
//                             fontSize: "0.75rem",
//                             background: "#f1f1f1",
//                             padding: "2px 6px",
//                             borderRadius: "4px",
//                             marginLeft: "6px",
//                           }}
//                         >
//                           {addr.addressType?.toUpperCase()}
//                         </span>{" "}
//                         {addr.mobileNumber}
//                       </Typography>
//                       <Typography variant="body2" color="textSecondary">
//                         {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
//                       </Typography>
//                     </Box>
//                   }
//                 />
//               </Grid>

//               <Grid item>
//                 <IconButton size="small" onClick={() => handleEdit(addr)}>
//                   <EditIcon fontSize="small" />
//                 </IconButton>
//                 <IconButton size="small" color="error" onClick={() => handleDelete(addr.addressId)}>
//                   <DeleteIcon fontSize="small" />
//                 </IconButton>
//               </Grid>
//             </Grid>

//             {String(selectedAddressId) === String(addr.addressId) && (
//               <Box mt={2}>
//                 <Button
//                   fullWidth
//                   variant="contained"
//                   sx={{
//                     backgroundColor: "#fb641b",
//                     "&:hover": { backgroundColor: "#e45712" },
//                   }}
//                 >
//                   DELIVER HERE
//                 </Button>
//               </Box>
//             )}
//           </Paper>
//         ))}
//       </RadioGroup>

//       <Divider sx={{ my: 2 }} />

//       <Button
//         fullWidth
//         onClick={() => {
//           setEditData(null);
//           setOpenDialog(true);
//         }}
//         sx={{ color: "#2874f0", fontWeight: 600, textTransform: "none" }}
//       >
//         + Add a New Address
//       </Button>

//       {openDialog && (
//         <AddressDialog
//           open={openDialog}
//           onClose={() => {
//             setOpenDialog(false);
//             fetchAddresses();
//           }}
//           editData={editData}
//         />
//       )}
//     </Box>
//   );
// }

import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Paper,
  Divider,
} from "@mui/material";
import { getAddresses, deleteAddress } from "./API/AddressAPi";
import AddressDialog from "./AddressDialog"; // For editing/adding addresses

export default function AddressList() {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Fetch addresses
  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    const data = await getAddresses();
    setAddresses(data);
  };

  const handleEdit = (address) => {
    setSelectedAddress(address);
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      await deleteAddress(id);
      fetchAddresses(); // Refresh list after deletion
    }
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedAddress(null);
    fetchAddresses(); // Refresh list after add/edit
  };

  return (
    <Box p={2}>
      {addresses.map((addr) => (
        <Paper
          key={addr.addressId}
          sx={{ p: 2, mb: 2, position: "relative" }}
          elevation={2}
        >
          <Grid container spacing={2}>
            <Grid item xs={10}>
              <Typography variant="subtitle1" fontWeight="bold">
                {addr.fullName} | {addr.phone}
              </Typography>
              <Typography variant="body2">
                {addr.address}, {addr.city} - {addr.pincode}
              </Typography>
            </Grid>
            <Grid item xs={2} container direction="column" justifyContent="center">
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={() => handleEdit(addr)}
                sx={{ mb: 1 }}
              >
                Edit
              </Button>
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => handleDelete(addr.addressId)}
              >
                Delete
              </Button>
            </Grid>
          </Grid>
        </Paper>
      ))}

      {/* Dialog for Add/Edit */}
      {dialogOpen && (
        <AddressDialog
          open={dialogOpen}
          onClose={handleDialogClose}
          address={selectedAddress}
        />
      )}
    </Box>
  );
}

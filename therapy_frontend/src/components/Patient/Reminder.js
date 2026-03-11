// import React, { useState, useEffect } from "react";
// import { 
//     Button, Dialog, DialogActions, DialogContent, DialogTitle, 
//     Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
//     Paper, CircularProgress, Alert 
// } from "@mui/material";

// const Reminder = () => {
//     const [open, setOpen] = useState(false);
//     const [reminders, setNotifications] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     // Fetch notifications when modal opens
//     const handleOpen = async () => {
//         setOpen(true);
//         setLoading(true);
//         setError("");

//         try {
//             const response = await fetch("http://localhost:5000/get-notifications");
//             const data = await response.json();

//             if (response.ok) {
//                 setNotifications(data);
//             } else {
//                 setError("Failed to fetch notifications");
//             }
//         } catch (err) {
//             console.error("Error fetching notifications:", err);
//             setError("An error occurred while fetching notifications");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleClose = () => setOpen(false);

//     return (
//         <div>
//             {/* Notifications Button */}
//             <Button variant="contained" color="primary" onClick={handleOpen}>
//                 NOTIFICATIONS
//             </Button>

//             {/* Notifications Modal */}
//             <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
//                 <DialogTitle>Notifications</DialogTitle>
//                 <DialogContent>
//                     {loading ? (
//                         <CircularProgress />
//                     ) : error ? (
//                         <Alert severity="error">{error}</Alert>
//                     ) : reminders.length === 0 ? (
//                         <Alert severity="info">No notifications available</Alert>
//                     ) : (
//                         <TableContainer component={Paper}>
//                             <Table>
//                                 <TableHead>
//                                     <TableRow>
//                                         <TableCell>Type</TableCell>
//                                         <TableCell>Message</TableCell>
//                                         <TableCell>Date</TableCell>
//                                     </TableRow>
//                                 </TableHead>
//                                 <TableBody>
//                                     {reminders.map((notification) => (
//                                         <TableRow key={notification.id}>
//                                             <TableCell>{notification.type}</TableCell>
//                                             <TableCell>{notification.message}</TableCell>
//                                             <TableCell>{new Date(notification.date).toLocaleDateString()}</TableCell>
//                                         </TableRow>
//                                     ))}
//                                 </TableBody>
//                             </Table>
//                         </TableContainer>
//                     )}
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleClose} color="primary">
//                         Close
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </div>
//     );
// };

// export default Reminder;
import React, { useState } from "react";
import {

  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Badge,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Box
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import CloseIcon from "@mui/icons-material/Close";

const Reminder = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOpen = async () => {
    setOpen(true);
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/get-notifications");
      const data = await res.json();

      if (res.ok) {
        setNotifications(data);
      } else {
        setError("Failed to load notifications");
      }
    } catch {
      setError("Server error while fetching notifications");
    }

    setLoading(false);
  };

  const handleClose = () => setOpen(false);

  return (
    <>
      {/* Notification Button */}
      <IconButton color="primary" onClick={handleOpen}>
        <Badge badgeContent={notifications.length} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontWeight: "bold"
          }}
        >
          Notifications
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent>

          {loading && (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          )}

          {error && <Alert severity="error">{error}</Alert>}

          {!loading && notifications.length === 0 && (
            <Alert severity="info">No notifications available</Alert>
          )}

          {/* Notification Cards */}
          <Box display="flex" flexDirection="column" gap={2}>
            {notifications.map((n) => (
              <Card
                key={n.id}
                sx={{
                  borderLeft: "5px solid #1976d2",
                  boxShadow: 2
                }}
              >
                <CardContent>
                  <Typography
                    variant="subtitle2"
                    color="primary"
                    fontWeight="bold"
                  >
                    {n.type}
                  </Typography>

                  <Typography variant="body1">
                    {n.message}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    {new Date(n.date).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

        </DialogContent>
      </Dialog>
    </>
  );
};

export default Reminder;
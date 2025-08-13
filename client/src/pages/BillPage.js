import React, { useState, useRef, useEffect } from "react";
import {
  Typography,
  TextField,
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  Button,
  Box,
  Grid,
  Paper,
  Divider
} from "@mui/material";
import { useReactToPrint } from "react-to-print";
import { generateBillID, saveBill } from "../utils/storage";

function BillPage({ cart, setCart, medicines, setMedicines }) {
  const [searchQuery, setSearchQuery] = useState("");
  const printRef = useRef();

  useEffect(() => {
    fetch("http://localhost:5000/api/get-medicines")
      .then((res) => res.json())
      .then((data) => setMedicines(data))
      .catch((err) => console.error("Error loading medicines:", err));
  }, [setMedicines]);

  const deleteMedicineFromStock = async (id) => {
    await fetch(`http://localhost:5000/api/delete-medicine/${id}`, { method: "DELETE" });
    const updated = medicines.filter((m) => m.id !== id);
    setMedicines(updated);
  };

  const deleteFromCart = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const addItem = (item) => {
    const qty = parseInt(prompt("Enter quantity:"), 10);
    if (!qty || qty <= 0) return;
    setCart([...cart, { ...item, qty }]);
  };

  const sorted = [...medicines].sort((a, b) => {
    const aMatch =
      a.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id?.toString().includes(searchQuery);
    const bMatch =
      b.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.id?.toString().includes(searchQuery);
    return bMatch - aMatch;
  });

  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const billID = generateBillID();

  const handlePrintAndSave = () => {
    if (!cart.length) return alert("Cart is empty");
    const bill = {
      id: billID,
      date: new Date().toLocaleString(),
      items: cart,
      total
    };
    saveBill(bill);
    setTimeout(() => handlePrint(), 100);
  };

  const handlePrint = useReactToPrint({ content: () => printRef.current });

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" mb={2} fontWeight="bold" align="center">
        🏥 Medical Store - Billing
      </Typography>

      <Grid
        container
        spacing={2}
        sx={{
          height: "calc(100vh - 140px)",
          display: "flex",
        }}
      >
        {/* Medicines List */}
        <Grid item xs={12} md={8} sx={{ display: "flex", flexDirection: "column" }}>
          <Paper elevation={4} sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column" }}>
            <Typography variant="h6" mb={1}>
              Medicine Stock
            </Typography>
            <TextField
              fullWidth
              label="Search by ID or Name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ mb: 2 }}
              size="small"
            />
            <Box sx={{ overflowY: "auto", flex: 1 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell><b>Name</b></TableCell>
                    <TableCell><b>Price</b></TableCell>
                    <TableCell><b>Expiry</b></TableCell>
                    <TableCell align="center"><b>Action</b></TableCell>
                    <TableCell align="center"><b>Delete</b></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sorted.map((item, idx) => (
                    <TableRow key={idx} hover>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.price}</TableCell>
                      <TableCell>{item.expiry}</TableCell>
                      <TableCell align="center">
                        <Button onClick={() => addItem(item)} variant="contained" size="small">
                          Add
                        </Button>
                      </TableCell>
                      <TableCell align="center">
                        <Button
                          onClick={() => deleteMedicineFromStock(item.id)}
                          variant="outlined"
                          size="small"
                          color="error"
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Paper>
        </Grid>

        {/* Cart */}
        <Grid item xs={12} md={4} sx={{ display: "flex", flexDirection: "column" }}>
          <Paper elevation={4} sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column" }}>
            <Typography variant="h6" mb={1}>Current Cart</Typography>
            <Divider sx={{ mb: 1 }} />
            <Box ref={printRef} sx={{ overflowY: "auto", flex: 1 }}>
              <Typography variant="body2">Bill ID: {billID}</Typography>
              <Typography variant="body2" mb={1}>
                Date: {new Date().toLocaleDateString()}
              </Typography>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell><b>Name</b></TableCell>
                    <TableCell><b>Qty</b></TableCell>
                    <TableCell><b>Price</b></TableCell>
                    <TableCell><b>Total</b></TableCell>
                    <TableCell><b>Remove</b></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cart.map((item, idx) => (
                    <TableRow key={idx} hover>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.qty}</TableCell>
                      <TableCell>{item.price}</TableCell>
                      <TableCell>{(item.qty * item.price).toFixed(2)}</TableCell>
                      <TableCell>
                        <Button
                          onClick={() => deleteFromCart(idx)}
                          size="small"
                          color="error"
                          variant="outlined"
                        >
                          X
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
            <Divider sx={{ my: 1 }} />
            <Typography variant="h6">Total: ₹{total.toFixed(2)}</Typography>
            <Box mt={2} display="flex" gap={1}>
              <Button variant="contained" fullWidth onClick={handlePrintAndSave}>
                Save & Print
              </Button>
              <Button variant="outlined" fullWidth onClick={() => setCart([])}>
                Clear
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default BillPage;

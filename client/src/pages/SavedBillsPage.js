import React, { useRef, useState, useEffect } from "react";
import { Button, Paper, Typography, Divider, Box } from "@mui/material";
import { useReactToPrint } from "react-to-print";

export default function SavedBillsPage() {
  const [bills, setBills] = useState([]);
  const [currentBillIndex, setCurrentBillIndex] = useState(null);
  const printRefs = useRef([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bills")) || [];
    setBills(saved);
  }, []);

  const handlePrint = useReactToPrint({
    content: () =>
      currentBillIndex !== null ? printRefs.current[currentBillIndex] : null,
    documentTitle:
      currentBillIndex !== null
        ? `Bill-${bills[currentBillIndex]?.id || currentBillIndex + 1}`
        : "Bill",
    removeAfterPrint: true,
  });

  const printBill = (index) => {
    setCurrentBillIndex(index);
    setTimeout(() => handlePrint(), 0); // Ensure state updates before print
  };

  return (
    <Box>
      {bills.length === 0 ? (
        <Typography>No bills found</Typography>
      ) : (
        bills.map((bill, idx) => (
          <Paper key={bill.id || idx} sx={{ p: 2, mb: 3 }}>
            <div ref={(el) => (printRefs.current[idx] = el)}>
              <Typography variant="h6">Bill ID: {bill.id}</Typography>
              <Typography>Date: {bill.date}</Typography>
              <Divider sx={{ my: 1 }} />
              {bill.items.map((item, i) => (
                <Typography key={i}>
                  {item.name} x {item.qty} = ₹
                  {(item.qty * item.price).toFixed(2)}
                </Typography>
              ))}
              <Divider sx={{ my: 1 }} />
              <Typography variant="h6">Total: ₹{bill.total}</Typography>
            </div>
            <Box mt={2}>
              <Button variant="contained" onClick={() => printBill(idx)}>
                Print Bill
              </Button>
            </Box>
          </Paper>
        ))
      )}
    </Box>
  );
}

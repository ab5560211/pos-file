import React, { useState } from 'react';
import { TextField, Button, Typography, Box } from '@mui/material';
import * as XLSX from 'xlsx';

function ProductEntryPage({ medicines, setMedicines }) {
  const [form, setForm] = useState({ id: '', name: '', units: '', expiry: '', price: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const saveToServer = async (updated) => {
    await fetch('http://localhost:5000/api/save-medicines', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    });
  };

  const handleSave = async () => {
    const updated = [...medicines, form];
    setMedicines(updated);
    await saveToServer(updated);
    alert('Product saved');
    setForm({ id: '', name: '', units: '', expiry: '', price: '' });
  };

  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (!file.name.endsWith('.xlsx')) {
      alert('Only .xlsx files are accepted.');
      return;
    }
    const reader = new FileReader();
    reader.onload = async (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const imported = XLSX.utils.sheet_to_json(sheet);
      const updated = [...medicines, ...imported];
      setMedicines(updated);
      await saveToServer(updated);
      alert('Excel medicines imported');
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <>
      <Typography variant="h5">Add Product</Typography>
      <Box mt={2} display="flex" flexDirection="column" gap={2}>
        {['id', 'name', 'units', 'expiry', 'price'].map((field) => (
          <TextField key={field} label={field} name={field} value={form[field]} onChange={handleChange} />
        ))}
        <Box>
          <Button onClick={handleSave} variant="contained">Save</Button>
          <Button onClick={() => setForm({ id: '', name: '', units: '', expiry: '', price: '' })} sx={{ ml: 2 }}>Cancel</Button>
        </Box>
        <Box mt={2}>
          <input type="file" accept=".xlsx" onChange={handleExcelUpload} />
        </Box>
      </Box>
    </>
  );
}

export default ProductEntryPage;

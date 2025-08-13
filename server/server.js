const express = require('express');
const cors = require('cors');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// ====== Sales Routes ======
app.post('/api/save-sales', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const filePath = `sales-${today}.json`;
  fs.writeFile(filePath, JSON.stringify(req.body, null, 2), err => {
    if (err) return res.status(500).send({ message: 'Failed to save' });
    res.send({ message: 'Sales saved' });
  });
});

// ====== Medicines Routes ======
const medicinesFile = 'medicines.json';

// Get all medicines
app.get('/api/get-medicines', (req, res) => {
  if (!fs.existsSync(medicinesFile)) {
    fs.writeFileSync(medicinesFile, JSON.stringify([]));
  }
  const medicines = JSON.parse(fs.readFileSync(medicinesFile));
  res.json(medicines);
});

// Save all medicines (replace list)
app.post('/api/save-medicines', (req, res) => {
  fs.writeFile(medicinesFile, JSON.stringify(req.body, null, 2), err => {
    if (err) return res.status(500).send({ message: 'Failed to save medicines' });
    res.send({ message: 'Medicines saved successfully' });
  });
});

// Delete a medicine by ID
app.delete('/api/delete-medicine/:id', (req, res) => {
  const id = req.params.id;
  let medicines = JSON.parse(fs.readFileSync(medicinesFile));
  medicines = medicines.filter(med => med.id.toString() !== id.toString());
  fs.writeFileSync(medicinesFile, JSON.stringify(medicines, null, 2));
  res.send({ message: 'Medicine deleted' });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

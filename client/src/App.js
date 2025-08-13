import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import BillPage from './pages/BillPage';
import ProductEntryPage from './pages/ProductEntryPage';
import SavedBillsPage from './pages/SavedBillsPage';
import { Container } from '@mui/material';

function App() {
  const [cart, setCart] = useState([]);
  const [medicines, setMedicines] = useState([]);

  // ✅ Load medicines from backend on first render
  useEffect(() => {
    fetch("http://localhost:5000/api/get-medicines")
      .then(res => res.json())
      .then(data => {
        setMedicines(data);
      })
      .catch(err => console.error("Failed to load medicines:", err));
  }, []);

  return (
    <Router>
      <Container maxWidth="lg">
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <BillPage
                cart={cart}
                setCart={setCart}
                medicines={medicines}
                setMedicines={setMedicines}
              />
            }
          />
          <Route
            path="/add-product"
            element={
              <ProductEntryPage
                medicines={medicines}
                setMedicines={setMedicines}
              />
            }
          />
          <Route path="/saved-bills" element={<SavedBillsPage />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;

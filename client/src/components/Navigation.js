import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Button } from '@mui/material';

const Navigation = () => (
  <Box display="flex" justifyContent="center" gap={2} my={2}>
    <Button component={Link} to="/" variant="outlined">Bill Page</Button>
    <Button component={Link} to="/add-product" variant="outlined">Add Product</Button>
    {/* <Button component={Link} to="/final-bill" variant="outlined">Final Bill</Button> */}
    <Button component={Link} to="/saved-bills" variant="outlined">Saved Bills</Button>
  </Box>
);

export default Navigation;
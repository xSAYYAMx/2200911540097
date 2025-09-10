import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFound() {
  return (
    <Box sx={{ textAlign: 'center', mt: 10 }}>
      <Typography variant="h3" fontWeight={700} gutterBottom>404</Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom>Page Not Found</Typography>
      <Button variant="contained" component={RouterLink} to="/" disableElevation>Go Home</Button>
    </Box>
  );
}

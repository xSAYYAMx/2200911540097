import React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, IconButton, Button } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import LinkIcon from '@mui/icons-material/Link';
import { Link as RouterLink, useLocation } from 'react-router-dom';

export default function Layout({ children }) {
  const location = useLocation();
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={1} color="transparent">
        <Toolbar>
          <IconButton component={RouterLink} to="/" color="primary" size="large" edge="start" sx={{ mr: 1 }}>
            <LinkIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>URL Shortener</Typography>
          <Button
            component={RouterLink}
            to="/"
            color={location.pathname === '/' ? 'primary' : 'inherit'}
            sx={{ fontWeight: 500 }}
          >Dashboard</Button>
          <Button
            component={RouterLink}
            to="/stats"
            color={location.pathname === '/stats' ? 'primary' : 'inherit'}
            startIcon={<BarChartIcon />}
            sx={{ fontWeight: 500 }}
          >Statistics</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
        {children}
      </Container>
      <Box component="footer" sx={{ py: 2, textAlign: 'center', typography: 'caption', color: 'text.secondary' }}>
        © {new Date().getFullYear()} URL Shortener
      </Box>
    </Box>
  );
}

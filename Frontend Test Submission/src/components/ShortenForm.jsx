import React, { useState } from 'react';
import { Box, TextField, Button, Stack, MenuItem, InputAdornment } from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';

export default function ShortenForm({ onCreate }) {
  const [url, setUrl] = useState('');
  const [expiryDays, setExpiryDays] = useState(30);
  const [geo, setGeo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    try {
      await onCreate({ originalUrl: url, expiryDays: Number(expiryDays), geo });
      setUrl('');
      setExpiryDays(30);
      setGeo('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          label="Original URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          fullWidth
          required
          InputProps={{ startAdornment: <InputAdornment position="start"><LinkIcon color="primary" /></InputAdornment> }}
        />
        <TextField
          label="Expiry (days)"
          select
          value={expiryDays}
          onChange={(e) => setExpiryDays(e.target.value)}
          sx={{ minWidth: 140 }}
        >
          {[1,7,15,30,60,90].map(d => <MenuItem key={d} value={d}>{d}</MenuItem>)}
        </TextField>
        <TextField
          label="Geo (Country Code)"
          placeholder="e.g. US"
          value={geo}
          onChange={(e) => setGeo(e.target.value.toUpperCase())}
          sx={{ minWidth: 160 }}
          inputProps={{ maxLength: 2 }}
        />
        <Button type="submit" variant="contained" disableElevation disabled={loading} sx={{ px: 4 }}>
          {loading ? 'Creating...' : 'Shorten'}
        </Button>
      </Stack>
    </Box>
  );
}

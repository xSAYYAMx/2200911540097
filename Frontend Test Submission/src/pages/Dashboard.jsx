import React, { useEffect, useState, useCallback } from 'react';
import { Typography, Paper, Box, Divider, Snackbar, Alert } from '@mui/material';
import ShortenForm from '../components/ShortenForm.jsx';
import LinksTable from '../components/LinksTable.jsx';
import { listLinks, createLink, deleteLink } from '../api/links.js';

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [snack, setSnack] = useState(null);

  const load = useCallback(async () => {
    const data = await listLinks();
    setLinks(data);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (payload) => {
    const created = await createLink(payload);
    setLinks(prev => [created, ...prev]);
    setSnack({ severity: 'success', msg: 'Short URL created' });
  };

  const handleDelete = async (id) => {
    await deleteLink(id);
    setLinks(prev => prev.filter(l => l.id !== id));
    setSnack({ severity: 'info', msg: 'Deleted' });
  };

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={600} gutterBottom>Create a Short URL</Typography>
        <ShortenForm onCreate={handleCreate} />
      </Paper>
      <Typography variant="h6" fontWeight={600}>Your Links</Typography>
      <Divider sx={{ mb: 2 }} />
      <LinksTable rows={links} onDelete={handleDelete} />
      <Snackbar open={!!snack} autoHideDuration={3000} onClose={() => setSnack(null)}>
        {snack && <Alert severity={snack.severity}>{snack.msg}</Alert>}
      </Snackbar>
    </Box>
  );
}

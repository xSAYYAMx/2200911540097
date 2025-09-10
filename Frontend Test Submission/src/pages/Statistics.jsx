import React, { useEffect, useState } from 'react';
import { Typography, Grid, Paper, Box, CircularProgress } from '@mui/material';
import { getStatistics } from '../api/links.js';

function StatCard({ title, value, children }) {
  return (
    <Paper elevation={2} sx={{ p: 2, borderRadius: 3, height: '100%' }}>
      <Typography variant="subtitle2" color="text.secondary">{title}</Typography>
      <Typography variant="h5" fontWeight={600} sx={{ mb: 1 }}>{value}</Typography>
      {children}
    </Paper>
  );
}

export default function Statistics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const s = await getStatistics();
      setStats(s);
      setLoading(false);
    })();
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} gutterBottom>Statistics</Typography>
      <Grid container spacing={3} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Links" value={stats.totalLinks} /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Total Clicks" value={stats.totalClicks} /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Active Links" value={stats.activeLinks} /></Grid>
        <Grid item xs={12} sm={6} md={3}><StatCard title="Expired Links" value={stats.expiredLinks} /></Grid>
      </Grid>
      <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>Geographical Distribution</Typography>
        {stats.geo && Object.keys(stats.geo).length ? (
          <Grid container spacing={2}>
            {Object.entries(stats.geo).map(([country, count]) => (
              <Grid key={country} item xs={6} sm={3} md={2}>
                <Paper variant="outlined" sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                  <Typography variant="body2" fontWeight={600}>{country}</Typography>
                  <Typography variant="caption" color="text.secondary">{count} clicks</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography variant="body2" color="text.secondary">No geo data yet.</Typography>
        )}
      </Paper>
    </Box>
  );
}

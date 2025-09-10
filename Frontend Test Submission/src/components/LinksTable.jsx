import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Box, IconButton, Tooltip, Chip, Stack } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import DeleteIcon from '@mui/icons-material/Delete';
import dayjs from 'dayjs';

export default function LinksTable({ rows, onDelete }) {
  const columns = [
    { field: 'shortCode', headerName: 'Short Code', flex: 0.7, minWidth: 120 },
    { field: 'originalUrl', headerName: 'Original URL', flex: 2, minWidth: 220 },
    { field: 'geo', headerName: 'Geo', flex: 0.4, minWidth: 80, renderCell: (p) => p.value ? <Chip size="small" label={p.value} /> : '-' },
    { field: 'clicks', headerName: 'Clicks', type: 'number', flex: 0.4, minWidth: 80 },
    { field: 'expiry', headerName: 'Expiry', flex: 0.9, minWidth: 140, valueGetter: (p) => p.row.expiry, renderCell: (p) => dayjs(p.value).format('YYYY-MM-DD') },
    { field: 'createdAt', headerName: 'Created', flex: 0.9, minWidth: 140, renderCell: (p) => dayjs(p.value).format('YYYY-MM-DD') },
    {
      field: 'actions', headerName: '', sortable: false, filterable: false, width: 140, renderCell: (params) => {
        const shortUrl = `${window.location.origin}/${params.row.shortCode}`;
        return (
          <Stack direction="row" spacing={1}>
            <Tooltip title="Copy">
              <IconButton size="small" onClick={() => navigator.clipboard.writeText(shortUrl)}>
                <ContentCopyIcon fontSize="inherit" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Open">
              <IconButton size="small" component="a" href={shortUrl} target="_blank" rel="noopener noreferrer">
                <OpenInNewIcon fontSize="inherit" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton size="small" color="error" onClick={() => onDelete(params.row.id)}>
                <DeleteIcon fontSize="inherit" />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      }
    }
  ];

  return (
    <Box sx={{ height: 520, width: '100%', mt: 2 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        pageSizeOptions={[10,25,50]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
      />
    </Box>
  );
}

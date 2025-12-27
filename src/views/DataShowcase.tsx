import React from 'react';
import { Box, Typography, Paper, Chip, Avatar, Stack } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';

const rows = [
  { id: 1, name: 'Alice Johnson', role: 'Full Stack Developer', status: 'Active', lastSeen: '2 hours ago', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Bob Smith', role: 'UI/UX Designer', status: 'Idle', lastSeen: '5 mins ago', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Charlie Brown', role: 'DevOps Engineer', status: 'Offline', lastSeen: '2 days ago', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'Diana Prince', role: 'Product Manager', status: 'Active', lastSeen: 'Just now', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 5, name: 'Ethan Hunt', role: 'Security Analyst', status: 'Busy', lastSeen: '1 hour ago', avatar: 'https://i.pravatar.cc/150?u=5' },
  { id: 6, name: 'Fiona Gallagher', role: 'Frontend Lead', status: 'Active', lastSeen: '10 mins ago', avatar: 'https://i.pravatar.cc/150?u=6' },
  { id: 7, name: 'George Miller', role: 'Data Scientist', status: 'Offline', lastSeen: '1 week ago', avatar: 'https://i.pravatar.cc/150?u=7' },
  { id: 8, name: 'Hannah Abbott', role: 'QA Tester', status: 'Active', lastSeen: '4 hours ago', avatar: 'https://i.pravatar.cc/150?u=8' },
];

const columns: GridColDef[] = [
  { 
    field: 'name', 
    headerName: 'User', 
    width: 280,
    renderCell: (params) => (
      <Stack direction="row" spacing={2} alignItems="center" sx={{ height: '100%', py: 1 }}>
        <Avatar 
          src={params.row.avatar} 
          sx={{ 
            width: 40, 
            height: 40,
            border: '2px solid',
            borderColor: 'divider'
          }} 
        />
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', lineHeight: 1.2 }}>
          <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {params.value}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5 }}>
            {params.row.role}
          </Typography>
        </Box>
      </Stack>
    )
  },
  { 
    field: 'role', 
    headerName: 'Role', 
    width: 200,
    renderCell: (params) => (
      <Typography variant="body2" color="text.secondary">
        {params.value}
      </Typography>
    )
  },
  { 
    field: 'status', 
    headerName: 'Status', 
    width: 150,
    renderCell: (params) => {
      const colorMap: any = {
        Active: 'success',
        Idle: 'warning',
        Offline: 'default',
        Busy: 'error'
      };
      return (
        <Chip 
          label={params.value} 
          size="small" 
          color={colorMap[params.value] || 'default'} 
          variant="outlined"
          sx={{ fontWeight: 600, borderRadius: '6px' }}
        />
      );
    }
  },
  { 
    field: 'lastSeen', 
    headerName: 'Last Activity', 
    width: 180,
    renderCell: (params) => (
      <Typography variant="body2" color="text.secondary">
        {params.value}
      </Typography>
    )
  },
  { 
    field: 'actions', 
    headerName: 'Actions', 
    width: 120,
    sortable: false,
    renderCell: () => (
      <Typography 
        variant="button" 
        color="primary" 
        sx={{ 
          cursor: 'pointer', 
          fontWeight: 700,
          '&:hover': { textDecoration: 'underline' }
        }}
      >
        Manage
      </Typography>
    )
  },
];

const DataShowcase: React.FC = () => {
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>User Management</Typography>
        <Typography color="text.secondary">Advanced data management using MUI X Data Grid.</Typography>
      </Box>

      <Paper 
        elevation={0} 
        sx={{ 
          width: '100%', 
          height: 600, 
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden'
        }}
      >
        <DataGrid
          rows={rows}
          columns={columns}
          rowHeight={80}
          columnHeaderHeight={60}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 5 },
            },
          }}
          pageSizeOptions={[5, 10, 20]}
          checkboxSelection
          disableRowSelectionOnClick
          sx={{
            border: 'none',
            '& .MuiDataGrid-cell': {
              borderBottom: '1px solid',
              borderColor: 'rgba(0, 0, 0, 0.05)',
              display: 'flex',
              alignItems: 'center',
            },
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: 'rgba(0, 0, 0, 0.02)',
              borderBottom: '1px solid',
              borderColor: 'divider',
              fontSize: '0.875rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            },
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 700,
            },
            '& .MuiDataGrid-footerContainer': {
              borderTop: '1px solid',
              borderColor: 'divider',
            },
            '& .MuiDataGrid-cell:focus': { 
              outline: 'none' 
            },
            '& .MuiDataGrid-row:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.01)',
            },
          }}
        />
      </Paper>
    </Box>
  );
};

export default DataShowcase;
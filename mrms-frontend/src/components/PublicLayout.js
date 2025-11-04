import React from 'react';
import { Outlet } from 'react-router-dom';
import PublicNavbar from './PublicNavbar'; // Imports your header
import { Box } from '@mui/material';

function PublicLayout() {
  return (
    <Box>
      {/* This is your top navigation bar */}
      <PublicNavbar />
      
      {/* This <Outlet> renders the active page (e.g., HomePage, LoginPage) */}
      <main>
        <Outlet />
      </main>
    </Box>
  );
}

export default PublicLayout;
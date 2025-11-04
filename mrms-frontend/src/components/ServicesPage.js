import React from 'react';
import { Container, Paper, Typography, Box, Grid, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

// Helper component for a service item
const ServiceItem = ({ icon, title, items }) => (
  // This is the Grid item
  <Grid item xs={12} md={6} lg={4}>
    {/* This is the interactive card */}
    <Paper
      elevation={3}
      sx={{
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        height: '100%', // Makes cards in the same row equal height
        minHeight: '250px', // Ensures all cards have a minimum height
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6, // Lifts the card on hover
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        {icon}
        <Typography variant="h5" component="h3" sx={{ ml: 2, fontWeight: 'bold' }}>
          {title}
        </Typography>
      </Box>
      <List dense>
        {items.map((item, index) => (
          <ListItem key={index} sx={{ pl: 0 }}>
            <ListItemIcon sx={{ minWidth: 40 }}>
              <CheckCircleOutlineIcon color="primary" fontSize="small" />
            </ListItemIcon>
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Paper>
  </Grid>
);

function ServicesPage() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Page Header */}
      <Box sx={{ textAlign: 'center', mb: 5 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          System Capabilities
        </Typography>
        <Typography variant="h6" color="textSecondary">
          A role-based solution for total operational control.
        </Typography>
      </Box>

      {/* Grid Container */}
      <Grid 
        container 
        spacing={4} 
        justifyContent="center" // This centers the last row
      >
        {/* Service 1: Administrator */}
        <ServiceItem
          icon={<AdminPanelSettingsIcon color="primary" sx={{ fontSize: 40 }} />}
          title="Administrator"
          items={[
            "Manage all user accounts and roles.",
            "Assign and update access permissions.",
            "Oversee system security and data backups."
          ]}
        />
        {/* Service 2: Commanding Officer */}
        <ServiceItem
          icon={<AssignmentIndIcon color="primary" sx={{ fontSize: 40 }} />}
          title="Commanding Officer"
          items={[
            "Create, plan, and manage missions.",
            "Assign soldiers and allocate equipment.",
            "Generate mission performance reports."
          ]}
        />
        {/* Service 3: Soldier */}
        <ServiceItem
          icon={<SportsEsportsIcon color="primary" sx={{ fontSize: 40 }} />}
          title="Soldier"
          items={[
            "View personal mission schedules.",
            "Submit real-time progress updates.",
            "Access training and leave details."
          ]}
        />
        {/* Service 4: Resource Manager */}
        <ServiceItem
          icon={<LocalShippingIcon color="primary" sx={{ fontSize: 40 }} />}
          title="Resource Manager"
          items={[
            "Full inventory and logistics control.",
            "Track equipment allocation and status.",
            "Generate resource usage reports."
          ]}
        />
        {/* Service 5: Medical Officer */}
        <ServiceItem
          icon={<MedicalServicesIcon color="primary" sx={{ fontSize: 40 }} />}
          title="Medical Officer"
          items={[
            "Maintain soldier health records.",
            "Update medical examination details.",
            "Approve and recommend medical leave."
          ]}
        />
      </Grid>
    </Container>
  );
}

export default ServicesPage;

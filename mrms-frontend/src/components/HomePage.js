import React from 'react';
import { Box, Typography, Container, Paper, Grid, Button } from '@mui/material';
import { Link } from 'react-router-dom';

// Icons for the features section
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import StorageIcon from '@mui/icons-material/Storage';

// Icons for the benefits section
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import UpdateIcon from '@mui/icons-material/Update';

// The image URL you provided
const militaryImageUrl = 'https://images.pexels.com/photos/20258/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500'; 

function HomePage() {
  return (
    <Box>
      {/* 1. Hero Section (No Search Bar) */}
      <Box
        sx={{
          height: '70vh',
          minHeight: '400px',
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${militaryImageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          textShadow: '2px 2px 6px rgba(0,0,0,0.7)',
          p: 3,
          textAlign: 'center'
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          Military and Resource Management System
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, maxWidth: '700px' }}>
          Streamlining Operations. Enhancing Readiness. Ensuring Security.
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          size="large"
          component={Link}
          to="/services"
        >
          Learn More About Our Services
        </Button>
      </Box>

      {/* 2. Core Features Section */}
      <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
        <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
          A Unified Command Platform
        </Typography>
        <Grid container spacing={4} sx={{ mt: 3 }} justifyContent="center">
          
          {/* Feature 1: Mission Management */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, textAlign: 'center', minHeight: '220px' }}>
              <AssignmentIcon color="primary" sx={{ fontSize: 60 }} />
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mt: 1 }}>
                Mission Management
              </Typography>
              <Typography>
                Create, assign, and monitor mission details in real-time. Manage objectives, locations, and personnel from a single interface.
              </Typography>
            </Paper>
          </Grid>
          
          {/* Feature 2: Personnel & Roles */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, textAlign: 'center', minHeight: '220px' }}>
              <PeopleIcon color="primary" sx={{ fontSize: 60 }} />
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mt: 1 }}>
                Secure Personnel & Roles
              </Typography>
              <Typography>
                Role-based access ensures every user—from Admin to Soldier—sees exactly what they need. Securely manage all user accounts.
              </Typography>
            </Paper>
          </Grid>

          {/* Feature 3: Resource Logistics */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, textAlign: 'center', minHeight: '220px' }}>
              <StorageIcon color="primary" sx={{ fontSize: 60 }} />
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mt: 1 }}>
                Resource Logistics
              </Typography>
              <Typography>
                Track equipment, vehicles, and supplies. Manage inventory, check availability, and allocate resources to missions with precision.
              </Typography>
            </Paper>
          </Grid>

        </Grid>
      </Container>

      {/* 3. Key Benefits Section */}
      <Box sx={{ bgcolor: 'grey.100', p: 5 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ fontWeight: 'bold' }}>
            Key System Benefits
          </Typography>
          <Grid container spacing={4} sx={{ mt: 3 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <SecurityIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>Role-Based Security</Typography>
                <Typography>Data is segregated by user roles, protecting sensitive information.</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <SpeedIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>Increased Efficiency</Typography>
                <Typography>Automate tasks like resource allocation and reporting to save time.</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center', p: 2 }}>
                <UpdateIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 1 }}>Real-Time Data</Typography>
                <Typography>Database triggers provide immediate alerts for low resources or health updates.</Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 4. Final Call to Action (CTA) Section */}
      <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
        <Paper sx={{ p: 5, textAlign: 'center' }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
            Access Your Dashboard
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
            Log in to view your assigned dashboard or sign up to create a new profile.
          </Typography>
          <Button 
            variant="contained" 
            color="primary" 
            size="large"
            component={Link}
            to="/login"
            sx={{ mr: 2 }}
          >
            Sign In
          </Button>
          <Button 
            variant="outlined" 
            color="primary" 
            size="large"
            component={Link}
            to="/signup"
          >
            Sign Up
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}

export default HomePage;

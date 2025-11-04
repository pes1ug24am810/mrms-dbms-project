import React from 'react';
import { Container, Paper, Typography, Box, Grid, Avatar, Divider } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import GroupIcon from '@mui/icons-material/Group';
import PersonIcon from '@mui/icons-material/Person';
import StorageIcon from '@mui/icons-material/Storage';
import CodeIcon from '@mui/icons-material/Code';

function AboutPage() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          About This Project
        </Typography>
        <Typography variant="body1" color="textSecondary" paragraph>
          This Military and Resource Management System (MRMS) is a comprehensive solution designed for robust operational control.
        </Typography>

        <Divider sx={{ my: 3 }} />

        {/* Project Context Section */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <SchoolIcon color="primary" sx={{ fontSize: 40 }} />
            </Grid>
            <Grid item>
              <Typography variant="h5" component="h2">
                Academic Project
              </Typography>
            </Grid>
          </Grid>
          <Typography variant="body1" paragraph sx={{ mt: 2 }}>
            This system is a capstone project for the DBMS (Database Management Systems) course, part of the 5th Semester B.Tech curriculum at PES University.
          </Typography>
          <Typography variant="body1" paragraph>
            It demonstrates the practical application of database design, normalization, and advanced concepts like triggers, procedures, and functions in a real-world scenario.
          </Typography>
          <Typography variant="body1">
            Course: CSE(AIML)
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Development Team Section */}
        <Box>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <GroupIcon color="primary" sx={{ fontSize: 40 }} />
            </Grid>
            <Grid item>
              <Typography variant="h5" component="h2">
                The Development Team
              </Typography>
            </Grid>
          </Grid>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {/* Creator 1: Mithun G */}
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ mr: 2, width: 56, height: 56, bgcolor: 'primary.light' }}>
                  <StorageIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">Mithun G</Typography>
                  <Typography variant="body1" color="textSecondary">
                    Database & Backend
                  </Typography>
                </Box>
              </Paper>
            </Grid>

            {/* Creator 2: Shravan Kumar */}
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ mr: 2, width: 56, height: 56, bgcolor: 'primary.light' }}>
                  <CodeIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6">Shravan Kumar</Typography>
                  <Typography variant="body1" color="textSecondary">
                    Frontend & User Specification engineer
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Guide Section */}
        <Box>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <PersonIcon color="primary" sx={{ fontSize: 40 }} />
            </Grid>
            <Grid item>
              <Typography variant="h5" component="h2">
                Project Guide
              </Typography>
            </Grid>
          </Grid>
          <Typography variant="h6" sx={{ mt: 2, fontWeight: 'normal' }}>
            This project was completed under the guidance of Shubangi S Kanade.
          </Typography>
        </Box>

      </Paper>
    </Container>
  );
}

export default AboutPage;
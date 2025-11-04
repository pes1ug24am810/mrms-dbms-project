import React from 'react';
import { Container, Paper, Typography, Box, Grid, TextField, Button, Link } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import GitHubIcon from '@mui/icons-material/GitHub';

function ContactPage() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Contact & Support
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          
          {/* Contact Info */}
          <Grid item xs={12} md={5}>
            <Typography variant="h6" gutterBottom>
              Get in Touch
            </Typography>
            <Typography variant="body1" paragraph>
              For any questions about the project, feature inquiries, or support, please feel free to reach out.
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <EmailIcon color="primary" sx={{ mr: 2 }} />
              <Link href="mailto:sanjaymithun60@gmail.com" underline="hover">
                sanjaymithun60@gmail.com (Backend)
              </Link>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <EmailIcon color="primary" sx={{ mr: 2 }} />
              <Link href="mailto:shravan@gmail.com" underline="hover">
                shravan@gmail.com (Frontend)
              </Link>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PhoneIcon color="primary" sx={{ mr: 2 }} />
              <Typography variant="body1">
                +91 7349503964
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <LocationOnIcon color="primary" sx={{ mr: 2 }} />
              <Typography variant="body1">
                PES University, Bengaluru, Karnataka
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <GitHubIcon color="primary" sx={{ mr: 2 }} />
              <Link href="#" underline="hover" onClick={(e) => e.preventDefault()}>
                View Project on GitHub (Add Link)
              </Link>
            </Box>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={7}>
            <Typography variant="h6" gutterBottom>
              Send Us a Message
            </Typography>
            <Box component="form" noValidate autoComplete="off" onSubmit={(e) => e.preventDefault()}>
              <TextField
                required fullWidth label="Your Name" margin="normal"
              />
              <TextField
                required fullWidth label="Your Email" margin="normal"
              />
              <TextField
                required fullWidth label="Message" multiline rows={5} margin="normal"
              />
              <Button
                variant="contained" color="primary" size="large"
                type="submit" sx={{ mt: 2 }}
              >
                Send Message
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}

export default ContactPage;
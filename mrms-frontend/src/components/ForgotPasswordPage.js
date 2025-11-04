import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, TextField, Container, Typography, Box, Paper, Alert } from '@mui/material';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // --- YOUR LOGIC GOES HERE ---
    // try {
    //   await apiClient.post('/api/forgot-password', { email });
    //   setMessage('Password reset link sent! Check your email.');
    // } catch (err) {
    //   setMessage('Error: Could not process request.');
    // }
    // ----------------------------

    // Mock success for demo:
    setMessage(`If an account exists for ${email}, a reset link has been sent.`);
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h5">
          Forgot Password
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, textAlign: 'center' }}>
          Enter your email and we'll send you a link to reset your password.
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {message && <Alert severity="info" sx={{ width: '100%', mt: 1 }}>{message}</Alert>}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Send Reset Link
          </Button>
          <Box sx={{ textAlign: 'center' }}>
            <Link to="/login" variant="body2">
              Back to Sign In
            </Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default ForgotPasswordPage;
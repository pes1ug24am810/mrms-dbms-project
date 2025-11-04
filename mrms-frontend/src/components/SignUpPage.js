import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button, TextField, Container, Typography, Box, Paper, Alert } from '@mui/material';
import apiClient from '../apiClient';

function SignUpPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Calls POST /api/register
      await apiClient.post('/register', { username, password });
      alert('Signup successful! Please log in.');
      navigate('/login'); // Redirect to login page
    } catch (err) {
      setError('Username already exists or is invalid.');
      console.error('Signup error:', err);
    }
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8, mb: 8 }}>
      <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h5">
          Sign Up
        </Typography>
        <Box component="form" onSubmit={handleSignUp} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal" required fullWidth id="username" label="Username"
            name="username" autoFocus value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            margin="normal" required fullWidth name="password" label="Password"
            type="password" id="password" value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <Alert severity="error" sx={{ width: '100%', mt: 1 }}>{error}</Alert>}
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
            Ok
          </Button>
          <Box sx={{ textAlign: 'center' }}>
            <Link to="/forgot-password" variant="body2">
              Forgot password?
            </Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default SignUpPage;
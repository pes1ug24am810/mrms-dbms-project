import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { getUser, logout } from '../authService';
import apiClient from '../apiClient';
import { 
  Box, AppBar, Toolbar, Typography, Button, Drawer, List, ListItem, 
  ListItemButton, ListItemText, ListItemIcon, IconButton, Badge,
  Menu, MenuItem
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import StorageIcon from '@mui/icons-material/Storage';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import NotificationsIcon from '@mui/icons-material/Notifications';

// Import all your role-specific dashboards
import AdminDashboard from '../dashboards/AdminDashboard';
import CommandingOfficerDashboard from '../dashboards/CommandingOfficerDashboard';
import SoldierDashboard from '../dashboards/SoldierDashboard';
import ResourceManagerDashboard from '../dashboards/ResourceManagerDashboard';
import MedicalOfficerDashboard from '../dashboards/MedicalOfficerDashboard';
import WelcomePage from '../dashboards/WelcomePage';

const drawerWidth = 240;

function DashboardLayout() {
  const user = getUser();
  
  // --- STATE FOR NOTIFICATION BELL ---
  const [alerts, setAlerts] = useState([]);
  const [alertAnchorEl, setAlertAnchorEl] = useState(null);
  const isAlertMenuOpen = Boolean(alertAnchorEl);

  // --- Notification Polling Logic ---
  useEffect(() => {
    // 1. Fetch alerts immediately when the page loads
    fetchAlerts();

    // 2. Then, set up an interval to poll for new alerts every 30 seconds
    const interval = setInterval(fetchAlerts, 30000); // 30000 milliseconds

    // 3. Clean up the interval when the component unmounts
    return () => clearInterval(interval);
  }, []);

  const fetchAlerts = async () => {
    try {
      // This route is now accessible to all roles who need alerts
      const response = await apiClient.get('/alerts');
      setAlerts(response.data);
    } catch (error) {
      // Don't log 403 errors (e.g., for Soldier, who isn't authorized)
      if (error.response?.status !== 403) {
        console.error("Failed to fetch alerts:", error);
      }
    }
  };

  // --- Alert Menu Handlers ---
  const handleAlertMenuOpen = (event) => {
    setAlertAnchorEl(event.currentTarget);
  };

  const handleAlertMenuClose = () => {
    setAlertAnchorEl(null);
    // When the menu closes, mark all *visible* alerts as read
    const alertIds = alerts.map(alert => alert.report_id);
    if (alertIds.length > 0) {
      apiClient.put('/alerts/mark-read', { alertIds })
        .then(() => setAlerts([])) // Clear the alerts from the frontend badge
        .catch(err => console.error("Failed to mark alerts as read", err));
    }
  };

  // --- Role-Based Dashboard Logic ---
  const renderRoleDashboard = () => {
    if (!user) return <WelcomePage />;
    
    // Uses the roles from your Users table
    switch (user.role) {
      case 'Administrator': return <AdminDashboard />;
      case 'Officer': return <CommandingOfficerDashboard />;
      case 'Soldier': return <SoldierDashboard />;
      case 'Logistics': return <ResourceManagerDashboard />;
      case 'Medic': return <MedicalOfficerDashboard />;
      default: return <WelcomePage />;
    }
  };
  
  // --- Role-Based Sidebar Logic ---
  const getSidebarLinks = () => {
    const role = user ? user.role : '';
    let links = [{ text: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> }];
    
    // Add links based on role
    if (role === 'Administrator') {
      links.push({ text: 'User Management', path: '/dashboard/users', icon: <PeopleIcon /> });
    }
    if (role === 'Officer') {
      links.push({ text: 'Missions', path: '/dashboard/missions', icon: <AssignmentIcon /> });
    }
    if (role === 'Logistics') {
      links.push({ text: 'Resources', path: '/dashboard/resources', icon: <StorageIcon /> });
    }
    if (role === 'Medic') {
      links.push({ text: 'Health Records', path: '/dashboard/health', icon: <MedicalServicesIcon /> });
    }
    if (role === 'Soldier') {
      links.push({ text: 'My Missions', path: '/dashboard/my-missions', icon: <AssignmentIcon /> });
    }
    return links;
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Top App Bar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            MRMS Dashboard
          </Typography>
          <Typography sx={{ mr: 2 }}>
            Welcome, {user ? user.role : 'User'} ({user ? user.username : ''})
          </Typography>
          
          {/* --- NOTIFICATION BELL (Fixed) --- */}
          {/* Now visible to 'Medic' */}
          {(user.role === 'Administrator' || user.role === 'Officer' || user.role === 'Logistics' || user.role === 'Medic') && (
            <IconButton
              size="large"
              color="inherit"
              onClick={handleAlertMenuOpen}
            >
              <Badge badgeContent={alerts.length} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          )}

          <Button color="inherit" onClick={logout}>Logout</Button>
        </Toolbar>
      </AppBar>
      
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth, flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {getSidebarLinks().map((link) => (
              <ListItem key={link.text} disablePadding>
                <ListItemButton component={Link} to={link.path}>
                  <ListItemIcon>{link.icon}</ListItemIcon>
                  <ListItemText primary={link.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      {/* Main Content Area */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {/* This is where the different dashboards are rendered */}
        <Routes>
          <Route path="/" element={renderRoleDashboard()} />
          
          {/* These routes match the sidebar links */}
          <Route path="/users" element={<AdminDashboard />} />
          <Route path="/missions" element={<CommandingOfficerDashboard />} />
          <Route path="/resources" element={<ResourceManagerDashboard />} />
          <Route path="/health" element={<MedicalOfficerDashboard />} />
          <Route path="/my-missions" element={<SoldierDashboard />} />
        </Routes>
      </Box>

      {/* --- NOTIFICATION MENU --- */}
      <Menu
        anchorEl={alertAnchorEl}
        open={isAlertMenuOpen}
        onClose={handleAlertMenuClose}
        MenuListProps={{ 'aria-labelledby': 'basic-button' }}
      >
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <MenuItem key={alert.report_id} onClick={handleAlertMenuClose}>
              <ListItemText 
                primary={alert.report_type} 
                secondary={alert.description} 
              />
            </MenuItem>
          ))
        ) : (
          <MenuItem onClick={handleAlertMenuClose}>No new alerts</MenuItem>
        )}
      </Menu>
    </Box>
  );
}

export default DashboardLayout;


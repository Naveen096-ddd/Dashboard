import React, { useEffect, useState } from 'react';
import {
  Box, Drawer, List, ListItem, ListItemIcon, ListItemText, IconButton, AppBar, Toolbar, Typography,
  Avatar, Button, CssBaseline, Grid, useMediaQuery, useTheme
} from '@mui/material';
import {
  Menu as MenuIcon, Home as HomeIcon, LocalOffer as LocalOfferIcon,
  AccountCircle as AccountCircleIcon, ExitToApp as ExitToAppIcon,
  Description as DescriptionIcon, Event as EventIcon, BrowserUpdated as BrowserUpdatedIcon
} from '@mui/icons-material';
import Home from './Home';
import DailyTracker from './DailyTracker';
import { useNavigate } from 'react-router-dom';
const drawerWidth = 240;
const AdminSidebar = () => {
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const theme = useTheme();
  const navigate = useNavigate();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const handleMenuItemClick = (menuItem) => {
    setSelectedMenuItem(selectedMenuItem === menuItem ? null : menuItem);
  };
  const handleToggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };
  const handleLogout = () => {
    navigate('/');
  };
  return (
    <div className="siden" style={{ overflowX: 'hidden' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          width: `calc(100% - ${sidebarVisible ? drawerWidth : 0}px)`,
          ml: `${sidebarVisible ? drawerWidth : 0}px`,
        }}
      >
        <Toolbar>
          <IconButton edge="start" color="inherit" aria-label="menu" onClick={handleToggleSidebar}>
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              textAlign: "left",
              fontSize: isSmallScreen ? "24px" : "30px",
              fontFamily: "sans-serif, Helvetica Neue",
            }}
          >
             Dashboard
          </Typography>
          <Button color="inherit" onClick={handleLogout}>Logout</Button>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="persistent"
        anchor="left"
        open={sidebarVisible}
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar />
        <Box role="presentation" sx={{ position: 'absolute', top: 0, width: '100%' }}>
          <List>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, px: 2, mt: 1 }}>
              
            </Box>
            <ListItem button onClick={() => handleMenuItemClick('home')}>
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem button onClick={() => handleMenuItemClick('DailyTracker')}>
              <ListItemIcon><EventIcon /></ListItemIcon>
              <ListItemText primary="DailyTracker" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          p: 3,
          marginLeft: sidebarVisible ? `${drawerWidth}px` : '0',
          transition: 'margin-left 0.3s',
        }}
      >
        <Toolbar />
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {selectedMenuItem === 'home' && <Home/>}
            {selectedMenuItem === 'DailyTracker' && <DailyTracker/>}
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default AdminSidebar;

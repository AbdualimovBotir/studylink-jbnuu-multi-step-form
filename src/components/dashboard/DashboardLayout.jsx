import React from "react";
import { Drawer, List, ListItem, ListItemText, AppBar, Toolbar, Typography, Box } from "@mui/material";
import { Link, Outlet } from "react-router-dom";

const drawerWidth = 220;

export default function DashboardLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
        }}
      >
        <Toolbar />
        <List>
          {[
            { text: "Dashboard", path: "/dashboard" },
            { text: "Applicants", path: "/dashboard/applicants" },
            { text: "Reports", path: "/dashboard/reports" },
            { text: "Interviews", path: "/dashboard/interviews" },
            { text: "Settings", path: "/dashboard/settings" },
          ].map((item) => (
            <ListItem button key={item.text} component={Link} to={item.path}>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, bgcolor: "#f9f9f9", p: 3 }}>
        {/* Navbar */}
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
          <Toolbar>
            <Typography variant="h6" noWrap>
              University Admin Panel
            </Typography>
          </Toolbar>
        </AppBar>

        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}

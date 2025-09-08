// Navbar.js
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Button,
  Drawer,
  List,
  ListItemText,
  ListItemButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LanguageIcon from "@mui/icons-material/Language";

const languages = [
  "English",
  "O‘zbekcha",
  "Русский",
  "Français",
  "Deutsch",
  "Español",
  "中文",
  "Arabic",
  "Hindi",
  "Turkish",
  "Other",
];

const navItems = [
  { label: "Home", path: "/" },
  { label: "Register", path: "/register" },
  { label: "Login", path: "/login" },
  { label: "Application Status", path: "/status" },
  { label: "Interview Schedule", path: "/interviews" },
  { label: "Documents", path: "/documents" },
  { label: "About", path: "/about" },
];

export default function Navbar({ toggleTheme, themeMode }) {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const openMenu = (event) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  const handleLanguageChange = (lang) => {
    localStorage.setItem("lang", lang);
    closeMenu();
    alert(`Language changed to: ${lang}`); // Demo uchun
  };

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const drawer = (
    <Box
      sx={{ width: 250, height: "100%", display: "flex", flexDirection: "column" }}
      role="presentation"
      onClick={handleDrawerToggle}
    >
      <List>
        {navItems.map((item) => (
          <ListItemButton key={item.label} onClick={() => navigate(item.path)}>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}

        <ListItemButton onClick={() => navigate("/admin")}>
          <AdminPanelSettingsIcon sx={{ mr: 1 }} /> Admin
        </ListItemButton>

        <ListItemButton onClick={toggleTheme}>
          {themeMode === "dark" ? (
            <LightModeIcon sx={{ mr: 1 }} />
          ) : (
            <DarkModeIcon sx={{ mr: 1 }} />
          )}
          <ListItemText
            primary={
              themeMode === "light"
                ? "Switch to Dark"
                : themeMode === "dark"
                ? "Switch to Blue"
                : themeMode === "blue"
                ? "Switch to Green"
                : "Switch to Light"
            }
          />
        </ListItemButton>

        <ListItemButton onClick={openMenu}>
          <LanguageIcon sx={{ mr: 1 }} /> Language
        </ListItemButton>
      </List>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
        {languages.map((lang) => (
          <MenuItem key={lang} onClick={() => handleLanguageChange(lang)}>
            {lang}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );

  return (
    <>
      {/* 🔹 Yuqori lenta */}
      <Box
        sx={{
          width: "100%",
          background: "linear-gradient(90deg, #ff1744, #f50057)",
          color: "#fff",
          py: 0.5,
          overflow: "hidden",
          position: "relative",
          zIndex: 1301,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            whiteSpace: "nowrap",
            display: "inline-block",
            px: 2,
            animation: "scrollText 12s linear infinite",
          }}
        >
          ⚠️ Sayt test rejimida ishlamoqda. Ma'lumotlar sinov uchun kiritilgan.
        </Typography>

        {/* 🔹 Scroll animatsiya style */}
        <style>
          {`
            @keyframes scrollText {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
          `}
        </style>
      </Box>

      {/* Navbar */}
      <AppBar
        position="sticky"
        sx={{
          width: "100vw",
          left: 0,
          right: 0,
          backdropFilter: "blur(10px)",
          backgroundColor:
            themeMode === "dark"
              ? "rgba(0,0,0,0.85)"
              : themeMode === "light"
              ? "rgba(63,81,181,0.95)"
              : themeMode === "blue"
              ? "rgba(33,150,243,0.95)"
              : "rgba(76,175,80,0.95)",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            minHeight: { xs: 56, sm: 64 },
            px: { xs: 1, sm: 3, md: 5 },
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: "bold",
                color: "#fff",
                fontSize: { xs: "0.8rem", sm: "1rem", md: "1.1rem" },
                lineHeight: 1.2,
              }}
            >
              O‘zbekiston Milliy Universiteti <br /> Jizzax filiali
            </Typography>
          </Box>

          {/* Desktop menyu */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                color="inherit"
                onClick={() => navigate(item.path)}
                sx={{ textTransform: "none" }}
              >
                {item.label}
              </Button>
            ))}

            <IconButton onClick={openMenu} sx={{ color: "#fff" }}>
              <LanguageIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
              {languages.map((lang) => (
                <MenuItem key={lang} onClick={() => handleLanguageChange(lang)}>
                  {lang}
                </MenuItem>
              ))}
            </Menu>

            <IconButton onClick={() => navigate("/admin")} sx={{ color: "#fff" }}>
              <AdminPanelSettingsIcon />
            </IconButton>

            <IconButton onClick={toggleTheme} sx={{ color: "#fff" }}>
              {themeMode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Box>

          {/* Mobile menyu tugmasi */}
          <Box sx={{ display: { xs: "block", md: "none" } }}>
            <IconButton edge="end" color="inherit" aria-label="menu" onClick={handleDrawerToggle}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Drawer (mobil menyu) */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>
    </>
  );
}

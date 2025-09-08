// theme.js
import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) => {
  const paletteModes = {
    light: {
      mode: "light",
      background: { default: "#f5f5f5", paper: "#ffffff" },
      text: { primary: "#000000", secondary: "#333333" },
      primary: { main: "#3f51b5" },
      secondary: { main: "#f50057" },
    },
    dark: {
      mode: "dark",
      background: { default: "#0a1929", paper: "#112240" },
      text: { primary: "#ffffff", secondary: "#bbbbbb" },
      primary: { main: "#90caf9" },
      secondary: { main: "#f48fb1" },
    },
    blue: {
      mode: "light",
      background: { default: "#e3f2fd", paper: "#bbdefb" },
      text: { primary: "#0d47a1", secondary: "#1565c0" },
      primary: { main: "#2196f3" },
      secondary: { main: "#03a9f4" },
    },
    green: {
      mode: "light",
      background: { default: "#e8f5e9", paper: "#c8e6c9" },
      text: { primary: "#1b5e20", secondary: "#2e7d32" },
      primary: { main: "#4caf50" },
      secondary: { main: "#66bb6a" },
    },
  };

  return createTheme({
    palette: paletteModes[mode] || paletteModes.light,
    typography: { fontFamily: "Roboto, Arial, sans-serif" },
  });
};

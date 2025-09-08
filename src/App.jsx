import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Sahifalar
import HomePage from "./pages/HomePage";
import RegistrationPage from "./pages/RegistrationPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import About from "./pages/About";
import ApplicationStatus from "./pages/ApplicationStatus";
import InterviewSchedule from "./pages/InterviewSchedule";
import Documents from "./pages/TermsAndConditions";

// Komponentlar
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./pages/Footer";

// MUI theme
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { getTheme } from "./theme";

// Auth konteksti
import { AuthProvider } from "./context/AuthContext";

function App() {
  const [themeMode, setThemeMode] = useState("light");

  const toggleTheme = () => {
    const modes = ["light", "dark", "blue", "green"];
    const nextMode = modes[(modes.indexOf(themeMode) + 1) % modes.length];
    setThemeMode(nextMode);
  };

  const theme = getTheme(themeMode);

  return (
    <AuthProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          {/* Navbar */}
          <Navbar toggleTheme={toggleTheme} themeMode={themeMode} />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegistrationPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/status" element={<ApplicationStatus />} />
            <Route path="/interviews" element={<InterviewSchedule />} />
            <Route path="/documents" element={<Documents />} />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <AdminPage />
                </ProtectedRoute>
              }
            />
          </Routes>

          {/* Footer */}
          <Footer themeMode={themeMode} />
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;

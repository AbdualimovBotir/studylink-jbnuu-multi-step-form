import React from "react";
import { Typography, Box } from "@mui/material";
import MultiStepForm from "../components/forms/MultiStepForm";

const RegistrationPage = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",     
        width: "100vw",         // ✅ to‘liq kenglik
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
      }}
    >
      <Typography
        variant="h4"
        gutterBottom
        fontWeight="bold"
        align="center"
        sx={{
          mb: 3,
          color: "#fff",
          textShadow: "0 3px 6px rgba(0,0,0,0.7)",
        }}
      >
        Ro‘yxatdan o‘tish
      </Typography>

      <Box
        sx={{
          width: "100%",
          maxWidth: 900,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(12px)",
          borderRadius: 3,
          p: { xs: 2, sm: 4, md: 5 },
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        <MultiStepForm />
      </Box>
    </Box>
  );
};

export default RegistrationPage;

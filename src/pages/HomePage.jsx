import React from "react";
import { Typography, Box, CssBaseline, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          width: "100vw",               // ✅ faqat 100% emas, butun ekran eni
          backgroundImage: "url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 1, sm: 2, md: 4 },
        }}
      >
        <Box
          sx={{
            maxWidth: 800,
            width: "100%",
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(15px)",
            borderRadius: 3,
            p: { xs: 2, sm: 4 },
            textAlign: "center",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            fontWeight="bold"
            sx={{
              fontSize: { xs: "1.6rem", sm: "2rem", md: "2.5rem", lg: "3rem" },
              color: "#fff",
              textShadow: "0 2px 4px rgba(0,0,0,0.4)",
            }}
          >
            O'zbekiston Milliy Universiteti Jizzax filiali Online Admission
          </Typography>

          <Typography
            variant="h6"
            gutterBottom
            sx={{
              fontSize: { xs: "0.9rem", sm: "1rem", md: "1.2rem" },
              color: "#f0f0f0",
              textShadow: "0 1px 3px rgba(0,0,0,0.3)",
            }}
          >
            Xorijiy abituriyentlar uchun onlayn ro‘yxatdan o‘tish platformasi
          </Typography>

          <Box
            sx={{
              mt: 3,
              display: "flex",
              justifyContent: "center",
              gap: { xs: 1, sm: 2, md: 3 },
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{
                fontSize: { xs: "0.8rem", sm: "1rem" },
                px: { xs: 2, sm: 3 },
                py: { xs: 1, sm: 1.5 },
              }}
              onClick={() => navigate("/register")}
            >
              Ro‘yxatdan o‘tish
            </Button>

            <Button
              variant="outlined"
              color="secondary"
              size="large"
              sx={{
                fontSize: { xs: "0.8rem", sm: "1rem" },
                px: { xs: 2, sm: 3 },
                py: { xs: 1, sm: 1.5 },
              }}
              onClick={() => navigate("/admin")}
            >
              Admin Panel
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default HomePage;

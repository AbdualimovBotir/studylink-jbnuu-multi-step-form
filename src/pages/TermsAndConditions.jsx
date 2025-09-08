import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
} from "@mui/material";

export default function TermsAndConditions({ handleNext }) {
  const [agreed, setAgreed] = useState(false);

  const handleCheckboxChange = (e) => {
    setAgreed(e.target.checked);
  };

  const handleSubmit = () => {
    if (agreed) handleNext();
    else alert("You must agree to the terms and conditions to proceed.");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `url("https://images.unsplash.com/photo-1503676260728-1c00da094a0b")`, // orqa fon rasmi
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        px: 2,
        py: 5,
        position: "relative",
      }}
    >
      {/* Shaffof qora qatlam */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.6)",
          zIndex: 0,
        }}
      />

      <Paper
        elevation={8}
        sx={{
          p: 5,
          maxWidth: 900,
          width: "100%",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          zIndex: 1,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          gutterBottom
          sx={{ color: "#fff" }}
        >
          📜 University Regulations & Documents
        </Typography>

        {/* Scroll qism */}
        <Box
          sx={{
            mt: 3,
            maxHeight: 400,
            overflowY: "auto",
            pr: 2,
            "&::-webkit-scrollbar": {
              width: "8px",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "rgba(255,255,255,0.3)",
              borderRadius: "4px",
            },
          }}
        >
          <Typography sx={{ color: "#fff", mb: 2 }}>
            Quyidagi hujjatlar va universitet nizomlari bilan tanishib chiqing:
          </Typography>

          <Typography sx={{ color: "#fff", mb: 1 }}>
            1. Universitet Nizomi (2025-yilgi tahrir).
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            2. Talabalar odob-axloq qoidalari.
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            3. Akademik halollik siyosati (Plagiat va intizomiy choralar).
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            4. Imtihon va baholash tartibi.
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            5. Kutubxona va onlayn resurslardan foydalanish qoidalari.
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            6. Talabalar xavfsizlik qoidalari (yong‘in, texnika xavfsizligi).
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            7. Universitet axborot tizimlaridan foydalanish siyosati.
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            8. Shaxsiy ma’lumotlarni himoya qilish siyosati.
          </Typography>
          <Typography sx={{ color: "#fff", mb: 1 }}>
            9. Barcha hujjatlar universitet rasmiy portalida mavjud.
          </Typography>
        </Box>

        {/* Checkbox */}
        <FormControlLabel
          control={
            <Checkbox
              checked={agreed}
              onChange={handleCheckboxChange}
              sx={{ color: "#fff" }}
            />
          }
          label={
            <Typography sx={{ color: "#fff" }}>
              Men universitet nizomi va hujjatlari bilan tanishdim hamda roziman.
            </Typography>
          }
          sx={{ mt: 3 }}
        />

        {/* Tugma */}
        <Grid container justifyContent="center" sx={{ mt: 3 }}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              borderRadius: "25px",
              fontWeight: "bold",
              background: "linear-gradient(45deg, #ff4081, #ff9800)",
              color: "#fff",
              px: 5,
              py: 1.5,
              fontSize: "1rem",
              "&:hover": {
                background: "linear-gradient(45deg, #ff9800, #ff4081)",
              },
            }}
          >
            Keyingi →
          </Button>
        </Grid>
      </Paper>
    </Box>
  );
}

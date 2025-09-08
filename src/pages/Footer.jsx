import React from "react";
import { Box, Grid, Typography, IconButton, useTheme } from "@mui/material";
import {
  Facebook,
  Instagram,
  YouTube,
  Telegram,
  Email,
  Phone,
  LocationOn,
} from "@mui/icons-material";

export default function Footer() {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: { xs: 3, md: 8 },
        backgroundColor: theme.palette.background.paper, // 🔹 Temaga mos fon
        color: theme.palette.text.primary,              // 🔹 Matn rangi
        mt: "auto",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <Grid container spacing={4}>
        {/* About Section */}
        <Grid item xs={12} md={5}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            MIRZO ULUG‘BEK NOMIDAGI O‘ZBEKISTON MILLIY UNIVERSITETI
          </Typography>
          <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
            Jizzax filiali
          </Typography>
          <Typography
            variant="body2"
            sx={{ mb: 2, color: theme.palette.text.secondary }}
          >
            Ilm, ma’rifat va innovatsiyalar markazi. Kelajak uchun sifatli ta’lim!
          </Typography>
        </Grid>

        {/* Contact Info */}
        <Grid item xs={12} md={3}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Bog‘lanish uchun
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <Email sx={{ mr: 1, color: theme.palette.primary.main }} />
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              info@jbnuu.uz
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <Phone sx={{ mr: 1, color: theme.palette.primary.main }} />
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              (998) 72-226-08-43 / (998) 72-226-69-09
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            Ish kuni: Dushanba - Shanba
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            Ish vaqti: 8:30-12:30 | 13:30-16:30
          </Typography>
        </Grid>

        {/* Social & Location */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Ijtimoiy tarmoqlar
          </Typography>
          <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
            <IconButton href="https://instagram.com" sx={{ color: theme.palette.primary.main }}>
              <Instagram />
            </IconButton>
            <IconButton href="https://facebook.com" sx={{ color: theme.palette.primary.main }}>
              <Facebook />
            </IconButton>
            <IconButton href="https://youtube.com" sx={{ color: theme.palette.primary.main }}>
              <YouTube />
            </IconButton>
            <IconButton href="https://t.me" sx={{ color: theme.palette.primary.main }}>
              <Telegram />
            </IconButton>
          </Box>

          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Manzil
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <LocationOn sx={{ mr: 1, color: theme.palette.primary.main }} />
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              130100, Jizzax viloyati, Jizzax shahri, Sh.Rashidov shox ko‘chasi, 259-uy
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Bottom copyright */}
      <Box
        sx={{
          textAlign: "center",
          mt: 4,
          borderTop: `1px solid ${theme.palette.divider}`,
          pt: 2,
        }}
      >
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
          © 2025 Mirzo Ulug‘bek nomidagi O‘zbekiston Milliy Universiteti Jizzax filiali. 
          Sayt test rejimida ishlamoqda.
        </Typography>
      </Box>
    </Box>
  );
}

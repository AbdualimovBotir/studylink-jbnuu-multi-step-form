import React from "react";
import { Box, Typography, Paper, Grid } from "@mui/material";

export default function About() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')", // 📚 Kutubxona rasmi
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        px: { xs: 3, md: 8 },
        py: 6,
      }}
    >
      {/* Overlay - qora shaffof qatlam */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
        }}
      />

      <Paper
        elevation={8}
        sx={{
          p: { xs: 4, md: 6 },
          maxWidth: 1200,
          width: "100%",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          position: "relative",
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
          🌍 Xorijiy Talabalarni Ro‘yxatga Olish
        </Typography>

        <Typography
          variant="subtitle1"
          align="center"
          sx={{ mb: 4, color: "rgba(255,255,255,0.8)" }}
        >
          Milliy Universitet Jizzax filialida xorijiy talabalarni qabul qilish
          va ro‘yxatga olish tartibi
        </Typography>

        <Grid container spacing={4}>
          {/* Qabul haqida umumiy */}
          <Grid item xs={12}>
            <Typography sx={{ color: "#fff", mb: 2 }} variant="h6">
              📌 Umumiy Ma’lumot
            </Typography>
            <Typography sx={{ color: "#ddd" }}>
              Milliy Universitet Jizzax filiali har yili dunyoning turli
              mamlakatlaridan kelgan xorijiy talabalarni qabul qiladi. Har bir
              talabaga O‘zbekiston Respublikasining oliy ta’lim qonunlari va
              universitet ichki nizomlari asosida ro‘yxatdan o‘tish tartibi
              qo‘llaniladi.
            </Typography>
          </Grid>

          {/* Kerakli hujjatlar */}
          <Grid item xs={12}>
            <Typography sx={{ color: "#fff", mb: 2 }} variant="h6">
              📝 Ro‘yxatga Olish Uchun Kerakli Hujjatlar
            </Typography>
            <Typography sx={{ color: "#ddd" }}>
              - Pasport yoki xorijiy ID hujjati <br />
              - Tug‘ilganlik haqidagi guvohnoma (zarur hollarda) <br />
              - Oldingi ta’lim darajasi haqidagi diplom va ilova <br />
              - 3x4 o‘lchamdagi fotosurat (6 dona) <br />
              - Sog‘liqni tasdiqlovchi tibbiy ma’lumotnoma <br />
              - Til bilish sertifikati (agar mavjud bo‘lsa) <br />
              - Viza va migratsiya hujjatlari
            </Typography>
          </Grid>

          {/* Ro'yxatdan o'tish bosqichlari */}
          <Grid item xs={12}>
            <Typography sx={{ color: "#fff", mb: 2 }} variant="h6">
              🔎 Ro‘yxatga Olish Tartibi
            </Typography>
            <Typography sx={{ color: "#ddd" }}>
              1️⃣ Onlayn ariza topshirish — abituriyent universitetning rasmiy
              platformasi orqali ariza to‘ldiradi. <br />
              2️⃣ Hujjatlarni tekshirish — topshirilgan hujjatlar maxsus
              komissiya tomonidan ko‘rib chiqiladi. <br />
              3️⃣ Suhbat va test (zarur bo‘lsa) — abituriyentlar bilim darajasi
              aniqlanadi. <br />
              4️⃣ Qabul haqida xabarnoma — qabul qilingan talabaga elektron
              pochta orqali ma’lumot yuboriladi. <br />
              5️⃣ Universitetda ro‘yxatdan o‘tish — talaba kelib, o‘qishga kirish
              shartnomasini rasmiylashtiradi. <br />
              6️⃣ Yotoqxona va qo‘shimcha xizmatlar — talabaga yashash joyi va
              qo‘llab-quvvatlovchi xizmatlar taqdim etiladi.
            </Typography>
          </Grid>

          {/* Eslatma */}
          <Grid item xs={12}>
            <Typography sx={{ color: "#fff", mb: 2 }} variant="h6">
              ⚠️ Muhim Eslatma
            </Typography>
            <Typography sx={{ color: "#ddd" }}>
              Ro‘yxatdan o‘tmagan xorijiy talabalar universitet hududida darslarga
              qatnashish huquqiga ega emas. Barcha hujjatlar belgilangan muddat
              ichida topshirilishi shart.
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

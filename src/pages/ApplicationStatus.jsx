import React from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  Chip,
} from "@mui/material";
import { VideoCall, AccessTime, Event } from "@mui/icons-material";

const meetings = [
  {
    id: 1,
    subject: "Mathematics Lecture",
    date: "2025-09-10",
    time: "10:00 - 11:00",
    platform: "Zoom",
    link: "https://zoom.us/j/123456789",
  },
  {
    id: 2,
    subject: "Computer Science Seminar",
    date: "2025-09-12",
    time: "14:00 - 15:30",
    platform: "Google Meet",
    link: "https://meet.google.com/abc-defg-hij",
  },
  {
    id: 3,
    subject: "Business Management Q&A",
    date: "2025-09-14",
    time: "16:00 - 17:00",
    platform: "Microsoft Teams",
    link: "https://teams.microsoft.com/l/meetup-join/xyz",
  },
];

// Platformaga qarab rang berish
const getPlatformColor = (platform) => {
  switch (platform) {
    case "Zoom":
      return "primary"; // ko‘k
    case "Google Meet":
      return "success"; // yashil
    case "Microsoft Teams":
      return "secondary"; // binafsha
    default:
      return "info";
  }
};

export default function MeetingSchedule() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')", // Orqa fon rasmi
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* Overlay (yarim shaffof qora qatlam) */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
        }}
      />

      {/* Asosiy kontent */}
      <Box sx={{ position: "relative", zIndex: 1, p: 4 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          gutterBottom
          sx={{ mb: 4, color: "white" }}
        >
          📅 Online Meeting Schedule
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {meetings.map((meeting) => (
            <Grid item xs={12} md={6} lg={4} key={meeting.id}>
              <Paper
                elevation={6}
                sx={{
                  p: 3,
                  borderRadius: "20px",
                  textAlign: "center",
                  transition: "0.3s",
                  backgroundColor: "rgba(255,255,255,0.9)", // shaffof oq
                  "&:hover": { transform: "translateY(-6px)", boxShadow: 10 },
                }}
              >
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {meeting.subject}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 1,
                    mb: 1,
                  }}
                >
                  <Event color="action" />
                  <Typography variant="body2">{meeting.date}</Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <AccessTime color="action" />
                  <Typography variant="body2">{meeting.time}</Typography>
                </Box>

                <Chip
                  label={meeting.platform}
                  color={getPlatformColor(meeting.platform)}
                  sx={{ mb: 2, fontWeight: "bold" }}
                />

                <Box>
                  <Button
                    variant="contained"
                    color={getPlatformColor(meeting.platform)}
                    startIcon={<VideoCall />}
                    href={meeting.link}
                    target="_blank"
                    sx={{
                      borderRadius: "25px",
                      px: 3,
                      fontWeight: "bold",
                    }}
                  >
                    Join Meeting
                  </Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

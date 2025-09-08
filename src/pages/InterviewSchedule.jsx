import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  Chip,
} from "@mui/material";
import { VideoCall, Event, AccessTime, Person } from "@mui/icons-material";

// Demo data (odatda backenddan keladi)
const demoInterviews = [
  {
    id: 1,
    date: "2025-09-15",
    time: "10:00 AM",
    type: "Online",
    interviewer: "Dr. John Doe",
    location: "Zoom",
    link: "https://zoom.us/j/123456789",
  },
  {
    id: 2,
    date: "2025-09-20",
    time: "02:00 PM",
    type: "On-site",
    interviewer: "Prof. Jane Smith",
    location: "University Campus, Room 101",
    link: "",
  },
  {
    id: 3,
    date: "2025-09-25",
    time: "09:30 AM",
    type: "Online",
    interviewer: "Dr. Alice Brown",
    location: "Google Meet",
    link: "https://meet.google.com/abc-xyz",
  },
];

// Platformaga qarab rang belgilash
const getPlatformColor = (platform) => {
  switch (platform) {
    case "Zoom":
      return "primary"; // ko‘k
    case "Google Meet":
      return "success"; // yashil
    default:
      return "secondary"; // binafsha (on-site va boshqalar)
  }
};

export default function InterviewSchedule() {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    setInterviews(demoInterviews);
  }, []);

  // Yaqin 7 kun ichida bo‘lsa true
  const isUpcoming = (dateStr) => {
    const today = new Date();
    const interviewDate = new Date(dateStr);
    const diff = (interviewDate - today) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 7;
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        p: 4,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Orqa fon rasmi */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url("https://images.unsplash.com/photo-1522071820081-009f0129c71c")`, // Meeting/fon rasmi
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          zIndex: 0,
        }}
      />

      {/* Qora shaffof qatlam */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.55)",
          zIndex: 1,
        }}
      />

      {/* Kontent */}
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          gutterBottom
          sx={{ mb: 4, color: "#fff" }}
        >
          🎓 Interview Schedule
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {interviews.length > 0 ? (
            interviews.map((interview) => (
              <Grid item xs={12} md={6} lg={4} key={interview.id}>
                <Paper
                  elevation={6}
                  sx={{
                    p: 3,
                    borderRadius: "20px",
                    textAlign: "center",
                    transition: "0.3s",
                    border: isUpcoming(interview.date)
                      ? "2px solid #1976d2"
                      : "1px solid #ddd",
                    "&:hover": { transform: "translateY(-6px)", boxShadow: 10 },
                    background: "rgba(255,255,255,0.9)",
                  }}
                >
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {interview.type} Interview
                  </Typography>

                  {/* Sana */}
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
                    <Typography variant="body2">{interview.date}</Typography>
                  </Box>

                  {/* Vaqt */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <AccessTime color="action" />
                    <Typography variant="body2">{interview.time}</Typography>
                  </Box>

                  {/* Intervyuer */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: 1,
                      mb: 2,
                    }}
                  >
                    <Person color="action" />
                    <Typography variant="body2">{interview.interviewer}</Typography>
                  </Box>

                  {/* Platforma yoki joylashuv */}
                  <Chip
                    label={interview.location}
                    color={getPlatformColor(interview.location)}
                    sx={{ mb: 2, fontWeight: "bold" }}
                  />

                  {/* Tugmalar */}
                  <Box>
                    {interview.type === "Online" && interview.link ? (
                      <Button
                        variant="contained"
                        color={getPlatformColor(interview.location)}
                        startIcon={<VideoCall />}
                        href={interview.link}
                        target="_blank"
                        sx={{
                          borderRadius: "25px",
                          px: 3,
                          fontWeight: "bold",
                        }}
                      >
                        Join Now
                      </Button>
                    ) : (
                      <Button
                        variant="outlined"
                        color="secondary"
                        sx={{
                          borderRadius: "25px",
                          px: 3,
                          fontWeight: "bold",
                        }}
                      >
                        View Details
                      </Button>
                    )}
                  </Box>
                </Paper>
              </Grid>
            ))
          ) : (
            <Typography align="center" color="white" sx={{ mt: 3 }}>
              No interview scheduled yet.
            </Typography>
          )}
        </Grid>

        {/* Refresh tugmasi */}
        <Grid container justifyContent="center" sx={{ mt: 4 }}>
          <Button
            variant="contained"
            color="success"
            sx={{ borderRadius: "25px", px: 4 }}
            onClick={() => alert("Fetching updated schedule from backend...")}
          >
            Refresh Schedule
          </Button>
        </Grid>
      </Box>
    </Box>
  );
}

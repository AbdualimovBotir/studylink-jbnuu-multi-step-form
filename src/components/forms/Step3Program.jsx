import React, { useState } from "react";
import {
  TextField,
  Button,
  Grid,
  MenuItem,
  Box,
  Typography,
} from "@mui/material";

export default function Step3Program({ formData, handleNext, handleBack }) {
  const [data, setData] = useState({
    program: formData.program || "",
    faculty: formData.faculty || "",
    language: formData.language || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const validate = () => {
    const newErrors = {};
    if (!data.program) newErrors.program = true;
    if (!data.faculty) newErrors.faculty = true;
    if (!data.language) newErrors.language = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      handleNext(data);
    }
  };

  const textFieldStyle = {
    InputLabelProps: { style: { color: "#fff" } },
    InputProps: { style: { color: "#fff" } },
    sx: {
      "& .MuiOutlinedInput-root": {
        "& fieldset": { borderColor: "rgba(255,255,255,0.6)" },
        "&:hover fieldset": { borderColor: "#fff" },
        "&.Mui-focused fieldset": { borderColor: "#ff4081" },
      },
    },
  };

  return (
    <Box
      sx={{
        maxWidth: 700,
        margin: "auto",
        p: 4,
        borderRadius: "20px",
        background: "rgba(255, 255, 255, 0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Typography
        variant="h5"
        align="center"
        gutterBottom
        sx={{ color: "#fff", fontWeight: "bold", mb: 3 }}
      >
        Study Program Information
      </Typography>

      <Grid container spacing={3}>
        {/* Program */}
        <Grid item xs={12} md={6}>
          <TextField
            select
            required
            fullWidth
            label="Desired Program *"
            name="program"
            value={data.program}
            onChange={handleChange}
            error={errors.program}
            helperText={errors.program ? "Please select program" : ""}
            {...textFieldStyle}
          >
            <MenuItem value="Bachelor">Bachelor</MenuItem>
            <MenuItem value="Master">Master</MenuItem>
            <MenuItem value="PhD">PhD</MenuItem>
          </TextField>
        </Grid>

        {/* Faculty */}
        <Grid item xs={12} md={6}>
          <TextField
            select
            required
            fullWidth
            label="Chosen Faculty *"
            name="faculty"
            value={data.faculty}
            onChange={handleChange}
            error={errors.faculty}
            helperText={errors.faculty ? "Please select faculty" : ""}
            {...textFieldStyle}
          >
            <MenuItem value="Engineering">Engineering</MenuItem>
            <MenuItem value="Computer Science">Computer Science</MenuItem>
            <MenuItem value="Business">Business</MenuItem>
            <MenuItem value="Medicine">Medicine</MenuItem>
            <MenuItem value="Law">Law</MenuItem>
          </TextField>
        </Grid>

        {/* Language */}
        <Grid item xs={12}>
          <TextField
            select
            required
            fullWidth
            label="Language of Study *"
            name="language"
            value={data.language}
            onChange={handleChange}
            error={errors.language}
            helperText={errors.language ? "Please select language" : ""}
            {...textFieldStyle}
          >
            <MenuItem value="English">🇬🇧 English</MenuItem>
            <MenuItem value="Russian">🇷🇺 Russian</MenuItem>
            <MenuItem value="Uzbek">🇺🇿 Uzbek</MenuItem>
          </TextField>
        </Grid>
      </Grid>

      {/* Buttons */}
      <Grid
        container
        spacing={2}
        sx={{ mt: 3, display: "flex", justifyContent: "space-between" }}
      >
        <Grid item xs={6}>
          {handleBack && (
            <Button
              variant="outlined"
              fullWidth
              onClick={handleBack}
              sx={{
                borderRadius: "25px",
                fontWeight: "bold",
                borderColor: "#fff",
                color: "#fff",
                "&:hover": { background: "rgba(255,255,255,0.2)" },
              }}
            >
              ← Back
            </Button>
          )}
        </Grid>

        <Grid item xs={6}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleSubmit}
            sx={{
              borderRadius: "25px",
              fontWeight: "bold",
              background: "linear-gradient(45deg, #ff4081, #ff9800)",
              color: "#fff",
              "&:hover": {
                background: "linear-gradient(45deg, #ff9800, #ff4081)",
              },
            }}
          >
            Next →
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}

import React, { useState, useEffect } from "react";
import { Button, Grid, Typography, Box } from "@mui/material";
import { CloudUpload } from "@mui/icons-material";

export default function Step4Documents({ formData, handleNext, handleBack }) {
  const [files, setFiles] = useState({
    passportFile: null,
    photoFile: null,
    recommendationFile: null,
    certificateFile: null,
  });

  const [errors, setErrors] = useState({});

  // FormData dan initial yuklash
  useEffect(() => {
    setFiles({
      passportFile: formData?.passportFile || null,
      photoFile: formData?.photoFile || null,
      recommendationFile: formData?.recommendationFile || null,
      certificateFile: formData?.certificateFile || null,
    });
  }, [formData]);

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const validate = () => {
    const newErrors = {};
    if (!files.passportFile) newErrors.passportFile = true;
    if (!files.photoFile) newErrors.photoFile = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validate()) {
      handleNext({ ...formData, ...files });
    }
  };

  // File yuklash UI helper
  const renderUploadField = (label, name, file, required = false) => (
    <Box
      sx={{
        mb: 2,
        p: 2,
        borderRadius: 2,
        border: errors[name]
          ? "2px dashed #ff1744"
          : "1px dashed rgba(255,255,255,0.5)",
        textAlign: "center",
        background: "rgba(255,255,255,0.08)",
        transition: "0.3s",
        "&:hover": { background: "rgba(255,255,255,0.15)" },
      }}
    >
      <Typography sx={{ mb: 1, color: "#fff", fontWeight: "bold" }}>
        {label} {required && <span style={{ color: "#ff1744" }}>*</span>}
      </Typography>
      <input
        type="file"
        name={name}
        id={name}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <label htmlFor={name}>
        <Button
          variant="contained"
          component="span"
          startIcon={<CloudUpload />}
          sx={{
            borderRadius: "25px",
            fontWeight: "bold",
            background: "linear-gradient(45deg, #2196f3, #21cbf3)",
            color: "#fff",
            px: 3,
            "&:hover": {
              background: "linear-gradient(45deg, #21cbf3, #2196f3)",
            },
          }}
        >
          {file ? "Change File" : "Upload File"}
        </Button>
      </label>
      {file ? (
        <Typography sx={{ mt: 1, color: "#76ff03", fontSize: "0.9rem" }}>
          ✅ {file.name}
        </Typography>
      ) : errors[name] ? (
        <Typography sx={{ mt: 1, color: "#ff1744", fontSize: "0.85rem" }}>
          ❌ File is required
        </Typography>
      ) : (
        <Typography sx={{ mt: 1, color: "#ccc", fontSize: "0.85rem" }}>
          No file selected
        </Typography>
      )}
    </Box>
  );

  return (
    <Box
      sx={{
        maxWidth: 700,
        margin: "auto",
        p: 4,
        borderRadius: "20px",
        background: "rgba(255, 255, 255, 0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        backdropFilter: "blur(8px)",
      }}
    >
      <Typography
        variant="h5"
        align="center"
        gutterBottom
        sx={{ color: "#fff", fontWeight: "bold", mb: 3 }}
      >
        Upload Required Documents
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12}>
          {renderUploadField("Upload Passport Scan", "passportFile", files.passportFile, true)}
        </Grid>

        <Grid item xs={12}>
          {renderUploadField("Upload Photo", "photoFile", files.photoFile, true)}
        </Grid>

        <Grid item xs={12}>
          {renderUploadField("Upload Recommendation Letter", "recommendationFile", files.recommendationFile)}
        </Grid>

        <Grid item xs={12}>
          {renderUploadField("Upload IELTS/TOEFL Certificate", "certificateFile", files.certificateFile)}
        </Grid>
      </Grid>

      {/* Tugmalar — Step3 bilan bir xil uslubda */}
      <Grid
        container
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          mt: 3,
        }}
      >
        <Grid item>
          <Button
            variant="outlined"
            onClick={handleBack}
            sx={{
              borderRadius: "25px",
              fontWeight: "bold",
              borderColor: "#fff",
              color: "#fff",
              px: 3,
              "&:hover": {
                background: "rgba(255,255,255,0.2)",
              },
            }}
          >
            ← Back
          </Button>
        </Grid>

        <Grid item>
          <Button
            variant="contained"
            onClick={handleNextStep}
            sx={{
              borderRadius: "25px",
              fontWeight: "bold",
              px: 3,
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

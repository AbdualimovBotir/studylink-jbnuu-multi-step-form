import React, { useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Grid,
  Paper,
  Typography,
  Box,
} from "@mui/material";
import Step1Personal from "./Step1Personal";
import Step2Academic from "./Step2Academic";
import Step3Program from "./Step3Program";
import Step4Documents from "./Step4Documents";
import Step5Review from "./Step5Review";

const steps = [
  "Personal Information",
  "Academic Information",
  "Program Selection",
  "Supporting Documents",
  "Review & Submit",
];

export default function MultiStepForm() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({});

  const handleNext = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = () => {
    console.log("✅ Final Form Data: ", formData);
    alert("Application submitted successfully!");
  };

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return <Step1Personal formData={formData} handleNext={handleNext} />;
      case 1:
        return (
          <Step2Academic
            formData={formData}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 2:
        return (
          <Step3Program
            formData={formData}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 3:
        return (
          <Step4Documents
            formData={formData}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 4:
        return (
          <Step5Review
            formData={formData}
            handleSubmit={handleSubmit}
            handleBack={handleBack}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Grid
      container
      justifyContent="center"
      alignItems="center"
      sx={{ minHeight: "100vh", px: { xs: 2, sm: 4 }, py: { xs: 4, sm: 6 } }}
    >
      <Grid item xs={12} sm={11} md={9} lg={7} xl={6}>
        <Paper
          elevation={12}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            background: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(25px) saturate(200%)",
            WebkitBackdropFilter: "blur(25px) saturate(200%)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            minHeight: "85vh",
          }}
        >
          {/* Sarlavha */}
          <Typography
            variant="h5"
            gutterBottom
            fontWeight="bold"
            align="center"
            sx={{
              mb: 4,
              color: "#fff",
              textShadow: "0 4px 10px rgba(0,0,0,0.7)",
            }}
          >
            🎓 Online Application Form
          </Typography>

          {/* Stepper */}
          <Stepper
            activeStep={activeStep}
            alternativeLabel
            sx={{
              mb: 4,
              "& .MuiStepLabel-label": {
                color: "#fff !important",
                fontWeight: "bold",
                textShadow: "0 3px 6px rgba(0,0,0,0.5)",
              },
              "& .MuiStepIcon-root": {
                color: "rgba(255,255,255,0.5)",
              },
              "& .MuiStepIcon-root.Mui-active": {
                color: "#ffeb3b",
              },
              "& .MuiStepIcon-root.Mui-completed": {
                color: "#4caf50",
              },
            }}
          >
            {steps.map((label, index) => (
              <Step key={index}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Step Content */}
          <Box sx={{ flexGrow: 1 }}>{renderStep()}</Box>

          {/* Back Button (har doim, 1-stepdan tashqari) */}
          {activeStep > 0 && (
            <Button
              onClick={handleBack}
              variant="outlined"
              sx={{
                mt: 3,
                borderRadius: "25px",
                fontWeight: "bold",
                borderColor: "#fff",
                color: "#fff",
                px: 4,
                alignSelf: "flex-start",
                "&:hover": {
                  background: "linear-gradient(90deg, #ff4081, #2196f3)",
                  borderColor: "transparent",
                  color: "#fff",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                },
              }}
            >
              ← Back
            </Button>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}

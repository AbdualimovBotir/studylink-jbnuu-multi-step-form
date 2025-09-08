import React from "react";
import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../components/Dashboard/DashboardLayout";
import DashboardHome from "../components/Dashboard/DashboardHome";
import ApplicantsTable from "../components/Dashboard/ApplicantsTable";
import Reports from "../components/Dashboard/Reports";
import InterviewScheduler from "../components/Dashboard/InterviewScheduler";
import Settings from "../components/Dashboard/Settings";
import ApplicantDetails from "../components/dashboard/ApplicantDetails";


const AdminPage = () => {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<DashboardHome />} />
        <Route path="applicants" element={<ApplicantsTable />} />
        <Route path="applicants/:id" element={<ApplicantDetails />} />
        <Route path="interviews" element={<InterviewScheduler />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Routes>
    </DashboardLayout>
  );
};

export default AdminPage;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/student/Dashboard";
import BrowseScholarships from "./pages/student/BrowseScholarships";
import MyApplications from "./pages/student/MyApplications";
import AdminDashboard from "./pages/admin/Dashboard";
import ManageScholarships from "./pages/admin/ManageScholarships";
import ManageApplications from "./pages/admin/ManageApplications";
import Announcements from "./pages/admin/Announcements";
import Analytics from "./pages/admin/Analytics";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename="/finalprojectreview">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/student/scholarships" element={<BrowseScholarships />} />
            <Route path="/student/applications" element={<MyApplications />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/scholarships" element={<ManageScholarships />} />
            <Route path="/admin/applications" element={<ManageApplications />} />
            <Route path="/admin/announcements" element={<Announcements />} />
            <Route path="/admin/analytics" element={<Analytics />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

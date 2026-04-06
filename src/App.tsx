import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import HomeFeed from "./pages/HomeFeed.tsx";
import MissionsPage from "./pages/MissionsPage.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";
import MessagingPage from "./pages/MessagingPage.tsx";
import NotificationsPage from "./pages/NotificationsPage.tsx";
import EventsLPage from "./pages/EventsLPage";
import NetLPage from "./pages/NetLPage";
import FreelancerSignup from "./pages/FreelancerSignup.tsx";
import TalentsPage from "./pages/TalentsPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<HomeFeed />} />
          <Route path="/missions" element={<MissionsPage />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/messaging" element={<MessagingPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/events-l" element={<EventsLPage />} />
          <Route path="/net-l" element={<NetLPage />} />
          <Route path="/talents" element={<TalentsPage />} />
          <Route path="/freelancer-signup" element={<FreelancerSignup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

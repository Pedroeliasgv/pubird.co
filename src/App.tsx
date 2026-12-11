
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/react";

import { LanguageProvider } from "@/i18n/LanguageContext";
import CustomCursor from "@/components/CustomCursor";

import Index from "./pages/index";
import ProjectsPage from "./pages/ProjectsPage";
import WorkPage from "./pages/WorkPage";
import ShowreelPage from "./pages/ShowreelPage";
import WhoIsPubirdPage from "./pages/WhoIsPubirdPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <Toaster />
        <Sonner />

        <BrowserRouter>
          <CustomCursor />

          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/projetos" element={<ProjectsPage />} />
            <Route path="/work/:slug" element={<WorkPage />} />
            <Route path="/showreel" element={<ShowreelPage />} />
            <Route path="/who-is-pubird" element={<WhoIsPubirdPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>

        <Analytics />
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

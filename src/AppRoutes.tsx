import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index.tsx";
import Vision from "./pages/Vision.tsx";
import Johanna from "./pages/Johanna.tsx";
import GlobalReach from "./pages/GlobalReach.tsx";
import Insights from "./pages/Insights.tsx";
import InsightDetail from "./pages/InsightDetail.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";
import { ScrollToTop } from "./components/ScrollToTop.tsx";

export const AppRoutes = () => (
  <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/vision" element={<Vision />} />
      <Route path="/johanna" element={<Johanna />} />
      <Route path="/global-reach" element={<GlobalReach />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/insights/:slug" element={<InsightDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

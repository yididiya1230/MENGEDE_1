import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "./components/Layout";
import MengedeAssistant from "./components/MengedeAssistant";
import About from "./pages/About";
import AgencyCheck from "./pages/AgencyCheck";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Privacy from "./pages/Privacy";
import Quiz from "./pages/Quiz";
import Support from "./pages/Support";
import { LanguageProvider } from "./i18n";

export default function App() {
  return (
    <LanguageProvider>
      <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/agencies" element={<AgencyCheck />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/support" element={<Support />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
      </Layout>
      <MengedeAssistant />
      <Toaster richColors position="bottom-right" closeButton />
    </LanguageProvider>
  );
}
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import { PortfolioProvider } from "./context/PortfolioContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Builder from "./pages/Builder";
import Templates from "./pages/Templates";
import ResumeBuilder from "./pages/ResumeBuilder";
import PublicPortfolio from "./pages/PublicPortfolio";
function AnimatedRoutes() {
  const location = useLocation();
  const isPublicPortfolio = location.pathname.startsWith("/p/");
  const isAuthPage = ["/login", "/signup"].includes(location.pathname);
  return (
    <>
      {!isPublicPortfolio && !isAuthPage && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/p/:username" element={<PublicPortfolio />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/builder"
            element={
              <ProtectedRoute>
                <Builder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume"
            element={
              <ProtectedRoute>
                <ResumeBuilder />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Landing />} />
        </Routes>
      </AnimatePresence>
      {!isPublicPortfolio && !isAuthPage && <Footer />}
    </>
  );
}
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PortfolioProvider>
          <AnimatedRoutes />
        </PortfolioProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
export { App as default };

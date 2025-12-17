// AppRouter.jsx
import { Routes, Route, Navigate,useNavigate } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/about/About";
import Products from "../pages/products/Products";
import Blog from "../components/blogs/Blog";
import Downloads from "../pages/downloads/Downloads";
import Claim from "../pages/Claim";
import Contact from "../pages/contacts/Contact";
import FAQ from "../pages/faq/FAQ";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import BoardOfDirectors from '../pagedetail/BoardOfDirectors';
import ManagementTeam from '../pagedetail/ManagementTeam';
import DepartmentHead from '../pagedetail/DepartmentHeads';
import MotorInsurance from "../pages/products/MotorInsurance";
import PropertyMicroInsurance from "../pages/products/PropertyMicroInsurance";
import BurglaryInsurance from "../pages/products/BurglaryInsurance";
import AccidentInsurance from "../pages/products/AccidentInsurance";
import MarineCargoInsurance from "../pages/products/MarineCargoInsurance";
import CEOMessage from "../pagedetail/ceo/CEOMessage";
import ChairpersonMessage from "../pagedetail/chairperson/ChairpersonMessage";
import NotFoundPage from "../pages/NotFoundPage";
import ScrollToTop from "../components/ScrollToTop";
import VehicleInsuranceCalculator from "../components/calculators/VehicleInsuranceCalculator";
import SiteMap from "../pages/sitemaps/Sitemap";
import Branches from "../pages/branches/branches";
import Team from "../components/teams/Team";
import Login from "../pages/Auth/Login";
const RequireAuth = ({ children }) => {
  const navigate = useNavigate();

  const tokensRaw = localStorage.getItem("adminTokens");
  
  if (!tokensRaw) {
    return <Navigate to="/admin/login" replace />;
  }

  try {
    const tokens = JSON.parse(tokensRaw);
    const { accessToken } = tokens;

    if (!accessToken) {
      throw new Error("No access token");
    }

    // Decode token (UNSIGNED — only for reading payload)
    const decoded = jwtDecode(accessToken);
    
    // Check if expired
    const currentTime = Date.now() / 1000;
    if (decoded.exp < currentTime) {
      throw new Error("Token expired");
    }

    // Optional: check issuer if you want extra safety
    // if (decoded.iss !== 'microinsurance-auth') throw new Error("Invalid issuer");

  } catch (e) {
    console.warn("Auth check failed:", e.message);
    localStorage.removeItem("adminTokens");
    
    // Also clear in-memory token (from api.js)
    // We can trigger a global logout, but at minimum:
    navigate("/admin/login", { replace: true });
    return null; // or loading spinner
  }

  return children ? children : <Outlet />;
};
const AppRouter = () => (
  <>
    <ScrollToTop />

    <Routes>
      {/* Public Routes: wrapped with Navbar + Footer */}
      <Route
        element={
          <>
            <Navbar />
            <Outlet />
            <Footer />
          </>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/products/motor-insurance" element={<MotorInsurance />} />
        <Route path="/products/property-insurance" element={<PropertyMicroInsurance />} />
        <Route path="/products/burglary-insurance" element={<BurglaryInsurance />} />
        <Route path="/products/accident-insurance" element={<AccidentInsurance />} />
        <Route path="/products/marine-cargo-insurance" element={<MarineCargoInsurance />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/claim" element={<Claim />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/premium-calculator" element={<VehicleInsuranceCalculator />} />
        <Route path="/team" element={<Team />} />
        <Route path="/sitemap" element={<SiteMap />} />
        <Route path="/ceo-message" element={<CEOMessage />} />
        <Route path="/chairperson-message" element={<ChairpersonMessage />} />
        <Route path="/pagedetail/board-of-directors" element={<BoardOfDirectors />} />
        <Route path="/pagedetail/management-team" element={<ManagementTeam />} />
        <Route path="/pagedetail/department-head" element={<DepartmentHead />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* 🔐 Admin Auth Routes (no layout) */}
      <Route path="/admin/login" element={<Login />} />
     

      {/* 🔐 Admin Protected Routes */}
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        {/* Redirect /admin → /admin/dashboard */}
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="blogs" element={<BlogManager />} />
        <Route path="popups" element={<PopupManager />} />
        <Route path="downloads" element={<DownloadManager />} />
        <Route path="update-credentials" element={<ChangeCredentials />} />
         <Route path="create-users" element={<UserManager />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Catch-all for non-admin routes */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </>
);

// Add this import at the top if not already present
import { Outlet } from "react-router-dom";
import Dashboard from "../components/admin/Dashboard";
import AdminLayout from "../components/admin/AdminLayout";
import ChangeCredentials from "../components/admin/views/ChangeCredentials";
import PopupManager from "../components/admin/views/PopupManager";
import BlogManager from "../components/admin/views/BlogManager";
import DownloadManager from "../components/admin/views/DownloadManager";
import UserManager from "../components/admin/views/UserManager";
import BlogDetail from "../components/blogs/BlogDetail";
import { jwtDecode } from "jwt-decode";

export default AppRouter;
// AppRouter.jsx
import { Routes, Route,Navigate } from "react-router-dom";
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
import BlogPost from "../components/blogs/BlogPost";
import VehicleInsuranceCalculator from "../components/calculators/VehicleInsuranceCalculator";
import SiteMap from "../pages/sitemaps/Sitemap";
import Branches from "../pages/branches/branches";
import Team from "../components/teams/Team";
import Login from "../pages/Auth/Login";


const RequireAuth=({children})=> {
  const isAuthenticated = !!localStorage.getItem('adminToken');
  return isAuthenticated ? children : <Navigate to="/admin/login" replace/>; 
}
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
        <Route path="/blog/:id" element={<BlogPost />} />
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
      <Route path="auth/admin/register" element={<Register />} />
      
      {/* 🔐 Admin Protected Routes: wrapped with AdminLayout */}
      <Route path="/admin/*" element={
        <RequireAuth>
          <AdminLayout />
        </RequireAuth>
      }>
        <Route index element={<Navigate to ="dashboard" replace/>}></Route>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="blogs" element={<Blogs />} />
       


      </Route>
   
      
    </Routes>
  </>
);

// Add this import at the top if not already present
import { Outlet } from "react-router-dom";
import Register from "../pages/Auth/Register";
import Dashboard from "../components/admin/Dashboard";
import Blogs from "../components/admin/views/Blogs";
import AdminLayout from "../components/admin/AdminLayout";

export default AppRouter;
// AppRouter.jsx
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import Blog from "../pages/Blog";
import Downloads from "../pages/Downloads";
import Claim from "../pages/Claim";
import Contact from "../pages/Contact";
import FAQ from "../pages/FAQ";
import Team from "../pages/team";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Dashboard from '../admin/pages/Dashboard';
import ManageBlogs from '../admin/pages/ManageBlogs';
import ManageNotices from '../admin/pages/ManageNotices';
import ManageMessages from '../admin/pages/ManageMessages';
import ManageFiles from '../admin/pages/ManageFiles';
import AdminRoutes from './AdminRoutes';
import AdminLayout from '../admin/AdminLayout';
import BoardOfDirectors from '../pagedetail/BoardOfDirectors';
import ManagementTeam from '../pagedetail/ManagementTeam';
import DepartmentHead from '../pagedetail/DepartmentHeads';
import MissionVision from '../pagedetail/MissionVision';
import MotorInsurance from "../pages/products/MotorInsurance";
import PropertyMicroInsurance from "../pages/products/PropertyMicroInsurance";
import BurglaryInsurance from "../pages/products/BurglaryInsurance";
import AccidentInsurance from "../pages/products/AccidentInsurance";
import MarineCargoInsurance from "../pages/products/MarineCargoInsurance";
import Branches from "../pages/Branches";
import CEOMessage from "../pagedetail/CEOMessage";
import ChairpersonMessage from "../pagedetail/ChairpersonMessage";
// Assuming you have a NotFoundPage component
import NotFoundPage from "../pages/NotFoundPage"; // Adjust the import path as needed
import ScrollToTop from "../components/ScrolltoTop";
import BlogPost from "../pages/BlogPost";
import VehicleInsuranceCalculator from "../pages/Calculator";


const AppRouter = () => (
  <>
  <ScrollToTop />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/branches" element={<Branches />} />
      {/*  Individual Product Detail Pages */}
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
      <Route path="/premium -calculator" element={<VehicleInsuranceCalculator />} />
      <Route path="/team" element={<Team />} />
      <Route path="/ceo-message" element={<CEOMessage/>} />
        <Route path="/chairperson-message" element={<ChairpersonMessage/>} />
      <Route path="/pagedetail/board-of-directors" element={<BoardOfDirectors />} />
      <Route path="/pagedetail/management-team" element={<ManagementTeam />} />
      <Route path="/pagedetail/department-head" element={<DepartmentHead />} />
      <Route path="/pagedetail/mission-vision" element={<MissionVision />} />
      {/* Admin Routes (protected) */}
      <Route element={<AdminRoutes />}>
        <Route
          path="/admin/*"
          element={
            <AdminLayout>
              <Routes>
                <Route index element={<Dashboard />} />
                <Route path="blogs" element={<ManageBlogs />} />
                <Route path="notices" element={<ManageNotices />} />
                <Route path="messages" element={<ManageMessages />} />
                <Route path="files" element={<ManageFiles />} />
              </Routes>
            </AdminLayout>
          }
        />
      </Route>

      {/* Catch-all route for 404s - should be the last Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
   

    <Footer />

  </>
);

export default AppRouter;
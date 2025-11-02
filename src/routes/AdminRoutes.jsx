// src/routes/AdminRoutes.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAdminAuth } from '../admin/context/AdminAuthContext'; // ✅ Fixed name

const AdminRoutes = () => {
  const { isAdmin, loading } = useAdminAuth(); // ✅ Now it works!

  if (loading) return <div>Loading...</div>;
  if (!isAdmin) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default AdminRoutes;

import Sidebar from './components/Sidebar';
import Header from './components/Header';

const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout d-flex">
      <Sidebar />
      <div className="admin-main flex-grow-1">
        <Header />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

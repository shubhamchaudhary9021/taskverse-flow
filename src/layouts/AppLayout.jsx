import { Outlet } from 'react-router-dom';
import AuroraBackground from '../components/ui/AuroraBackground';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';

export default function AppLayout() {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <Sidebar />
      <div className="lg:pl-64">
        <Topbar />
        <main className="px-4 py-8 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

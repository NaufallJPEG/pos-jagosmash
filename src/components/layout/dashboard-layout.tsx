import Sidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-[240px] overflow-hidden">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto p-8 bg-[#F7F8FA]">
          {children}
        </main>
      </div>
    </div>
  );
}

import Sidebar from "../components/SideBar";
import Navbar from "../components/NavBar";

interface Props {
  children: React.ReactNode;
}

function DashboardLayout({
  children,
}: Props) {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <main className="p-8 bg-slate-950 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
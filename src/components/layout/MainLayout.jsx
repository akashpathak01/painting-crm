import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useLocation, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cn } from "/src/utils/utils";

const MainLayout = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Sidebar isMobileOpen={isMobileSidebarOpen} setIsMobileOpen={setIsMobileSidebarOpen} />
      
      {/* Mobile Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      <div className={cn(
        "transition-all duration-300",
        "ml-0 lg:ml-64"
      )}>
        <Navbar onMenuClick={() => setIsMobileSidebarOpen(true)} />
        <main className="pt-24 pb-12 px-4 md:px-8 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

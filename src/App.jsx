import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import MainLayout from "./components/layout/MainLayout";
import DashboardManager from "./pages/DashboardManager";
import Login from "./pages/Login";
import Leads from "./pages/Leads";
import Pipeline from "./pages/Pipeline";
import Calendar from "./pages/Calendar";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Team from "./pages/Team";
import Estimates from "./pages/Estimates";
import Projects from "./pages/Projects";
import Communication from "./pages/Communication";
import Marketing from "./pages/Marketing";
import CreateProject from "./pages/CreateProject";
import ProjectDetail from "./pages/ProjectDetail";

const ProtectedRoute = ({ children }) => {


  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// Placholders for other pages
const Placeholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center p-20 glass rounded-3xl min-h-[400px]">
    <h2 className="text-3xl font-black text-slate-800">{title}</h2>
    <p className="text-slate-500 mt-2">Implementation coming soon...</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/*" element={
            <ProtectedRoute>
              <MainLayout>
                <Routes>
                  {/* Specific Dashboard Routes */}
                  <Route path="/owner/dashboard" element={<DashboardManager />} />
                  <Route path="/sales/dashboard" element={<DashboardManager />} />
                  <Route path="/operations/dashboard" element={<DashboardManager />} />
                  
                  {/* Shared & Module Routes */}
                  <Route path="/" element={<DashboardManager />} />
                  <Route path="/leads" element={<Leads />} />
                  <Route path="/pipeline" element={<Pipeline />} />
                  <Route path="/estimates" element={<Estimates />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/new" element={<CreateProject />} />
                  <Route path="/projects/:id" element={<ProjectDetail />} />
                  <Route path="/projects/edit/:id" element={<CreateProject />} />
                  <Route path="/communication" element={<Communication />} />


                  <Route path="/marketing" element={<Marketing />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="/settings" element={<Settings />} />
                  
                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

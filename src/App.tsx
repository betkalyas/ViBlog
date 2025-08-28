import './App.css';
import { AdminProvider } from './contexts/AdminContext';
import PageLayout from './components/PageLayout';
import UserProfile from './components/UserProfile';
import { useContext, useState, useEffect } from 'react';
import { AdminContext } from './contexts/AdminContext';

// Regular components for non-admin users
import Landing from './components/Landing';
import About from './components/About';
import EducationAndExperience from './components/EducationAndExperience';
import Projects from './components/Projects';
import Blog from './components/Blog';

// Admin components
import AdminDashboard from './components/AdminDashboard';

// Admin section components
import LandingAdmin from './components/LandingAdmin';
import AboutAdmin from './components/AboutAdmin';
import EducationExperienceAdmin from './components/EducationExperienceAdmin';
import ProjectsAdmin from './components/ProjectsAdmin';
import BlogAdmin from './components/BlogAdmin';

// New pages
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import EducationPage from './pages/EducationPage';
import ExperiencePage from './pages/ExperiencePage';
import ProfilePage from './pages/ProfilePage';

// React Router
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

const AppContent = () => {
  const adminContext = useContext(AdminContext);
  const [currentView, setCurrentView] = useState('home');

  if (!adminContext) {
    throw new Error('AppContent must be used within an AdminProvider');
  }

  const { isAdmin, isLoading } = adminContext;

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/profile') {
        setCurrentView('profile');
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check initial hash

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Show loading state while checking auth
  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  // Render profile view
  if (currentView === 'profile') {
    return (
      <PageLayout>
        <div className="section profile-section">
          <div className="container-full">
            <UserProfile />
          </div>
        </div>
      </PageLayout>
    );
  }
  
  // Render home view
  return (
    <PageLayout>
      <div className="section">
        <Landing />
      </div>
      <div className="section">
        <div className="container">
          <About />
        </div>
      </div>
      <div className="section">
        <div className="container">
          <EducationAndExperience />
        </div>
      </div>
      <div className="section">
        <div className="container">
          <Projects />
        </div>
      </div>
      <div className="section">
        <div className="container">
          <Blog />
        </div>
      </div>
    </PageLayout>
  );
};

function App() {
  return (
    <AdminProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AppContent />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }>
            <Route index element={<div>Welcome to the Admin Dashboard</div>} />
            <Route path="landing" element={<LandingAdmin />} />
            <Route path="about" element={<AboutAdmin />} />
            <Route path="education-experience" element={<EducationExperienceAdmin />} />
            <Route path="projects" element={<ProjectsAdmin />} />
            <Route path="blog" element={<BlogAdmin />} />
          </Route>
        </Routes>
      </Router>
    </AdminProvider>
  );
}

// Protected route component to ensure only admins can access admin routes
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const adminContext = useContext(AdminContext);
  
  if (!adminContext) {
    return <div>Loading...</div>;
  }
  
  const { isAdmin, isLoading } = adminContext;
  
  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }
  
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

export default App;


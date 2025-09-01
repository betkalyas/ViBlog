import './App.css';
import { AdminProvider } from './contexts/AdminContext';
import { ThemeProvider } from './contexts/ThemeContext';
import PageLayout from './components/public/PageLayout';
import UserProfile from './components/public/UserProfile';
import { useContext, useState, useEffect } from 'react';
import { AdminContext } from './contexts/AdminContext';

// Regular components for non-admin users
import HomePageContent from './components/public/HomePageContent';

// Lazy load admin components
import { lazy, Suspense } from 'react';

const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const LandingAdmin = lazy(() => import('./components/admin/LandingAdmin'));
const AboutAdmin = lazy(() => import('./components/admin/AboutAdmin'));
const EducationAdmin = lazy(() => import('./components/admin/EducationAdmin'));
const ExperienceAdmin = lazy(() => import('./components/admin/ExperienceAdmin'));
const ProjectsAdmin = lazy(() => import('./components/admin/ProjectsAdmin'));
const BlogAdmin = lazy(() => import('./components/admin/BlogAdmin'));
const FooterAdmin = lazy(() => import('./components/admin/footer/FooterAdmin'));
const UsersAdmin = lazy(() => import('./components/admin/users/UsersAdmin'));
const NewsletterAdmin = lazy(() => import('./components/admin/newsletter/NewsletterAdmin'));

// Lazy load page components
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const EducationPage = lazy(() => import('./pages/EducationPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));

// React Router
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

const AppContent = () => {
  const adminContext = useContext(AdminContext);
  const [currentView, setCurrentView] = useState('home');

  if (!adminContext) {
    throw new Error('AppContent must be used within an AdminProvider');
  }

  const { isLoading } = adminContext;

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
      <HomePageContent />
    </PageLayout>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AdminProvider>
        <Router>
          <Routes>
            <Route path="/" element={<AppContent />} />
            <Route path="/profile" element={
              <Suspense fallback={<div className="loading">Loading...</div>}>
                <ProfilePage />
              </Suspense>
            } />
            <Route path="/about" element={
              <Suspense fallback={<div className="loading">Loading...</div>}>
                <AboutPage />
              </Suspense>
            } />
            <Route path="/education" element={
              <Suspense fallback={<div className="loading">Loading...</div>}>
                <EducationPage />
              </Suspense>
            } />
            <Route path="/experience" element={
              <Suspense fallback={<div className="loading">Loading...</div>}>
                <ExperiencePage />
              </Suspense>
            } />
            <Route path="/projects" element={
              <Suspense fallback={<div className="loading">Loading...</div>}>
                <ProjectsPage />
              </Suspense>
            } />
            <Route path="/blog" element={
              <Suspense fallback={<div className="loading">Loading...</div>}>
                <BlogPage />
              </Suspense>
            } />
            <Route path="/contact" element={
              <Suspense fallback={<div className="loading">Loading...</div>}>
                <ContactPage />
              </Suspense>
            } />
            <Route path="/admin" element={
              <ProtectedRoute>
                <Suspense fallback={<div className="loading">Loading admin...</div>}>
                  <AdminDashboard />
                </Suspense>
              </ProtectedRoute>
            }>
              <Route index element={<div>Welcome to the Admin Dashboard</div>} />
              <Route path="landing" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <LandingAdmin />
                </Suspense>
              } />
              <Route path="about" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <AboutAdmin />
                </Suspense>
              } />
              <Route path="education" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <EducationAdmin />
                </Suspense>
              } />
              <Route path="experience" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <ExperienceAdmin />
                </Suspense>
              } />
              <Route path="projects" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <ProjectsAdmin />
                </Suspense>
              } />
              <Route path="blog" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <BlogAdmin />
                </Suspense>
              } />
              <Route path="footer" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <FooterAdmin />
                </Suspense>
              } />
              <Route path="users" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <UsersAdmin />
                </Suspense>
              } />
              <Route path="newsletter" element={
                <Suspense fallback={<div className="loading">Loading...</div>}>
                  <NewsletterAdmin />
                </Suspense>
              } />
            </Route>
          </Routes>
        </Router>
      </AdminProvider>
    </ThemeProvider>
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


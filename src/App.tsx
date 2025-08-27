import './App.css';
import { AdminProvider } from './contexts/AdminContext';
import AdminToolbar from './components/AdminToolbar';
import EditableLanding from './components/EditableLanding';
import EditableAbout from './components/EditableAbout';
import EditableEducationAndExperience from './components/EditableEducationAndExperience';
import EditableProjects from './components/EditableProjects';
import EditableBlog from './components/EditableBlog';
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

const AppContent = () => {
  const adminContext = useContext(AdminContext);
  const [currentView, setCurrentView] = useState('home');

  if (!adminContext) {
    throw new Error('AppContent must be used within an AdminProvider');
  }

  const { isAdmin, isEditor, isPreviewMode, isLoading } = adminContext;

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
      <div className="app-wrapper">
        <PageLayout>
          <div className="section profile-section">
            <div className="container-full">
              <UserProfile />
            </div>
          </div>
        </PageLayout>
      </div>
    );
  }
  
  // Render home view
  // Determine which components to show based on user role and preview mode
  const showEditableComponents = (isAdmin || isEditor) && isPreviewMode;
  
  return (
    <div className="app-wrapper">
      {(isAdmin || isEditor) && <AdminToolbar />}
      <PageLayout>
        <div className="section">
          {showEditableComponents ? <EditableLanding /> : <Landing />}
        </div>
        <div className="section">
          <div className="container">
            {showEditableComponents ? <EditableAbout /> : <About />}
          </div>
        </div>
        <div className="section">
          <div className="container">
            {showEditableComponents ? <EditableEducationAndExperience /> : <EducationAndExperience />}
          </div>
        </div>
        <div className="section">
          <div className="container">
            {showEditableComponents ? <EditableProjects /> : <Projects />}
          </div>
        </div>
        <div className="section">
          <div className="container">
            {showEditableComponents ? <EditableBlog /> : <Blog />}
          </div>
        </div>
      </PageLayout>
    </div>
  );
};

function App() {
  return (
    <AdminProvider>
      <AppContent />
    </AdminProvider>
  );
}

export default App;


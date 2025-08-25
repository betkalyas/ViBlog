import './App.css';
import { AdminProvider } from './contexts/AdminContext';
import AdminToolbar from './components/AdminToolbar';
import EditableLanding from './components/EditableLanding';
import EditableAbout from './components/EditableAbout';
import EditableEducationAndExperience from './components/EditableEducationAndExperience';
import EditableProjects from './components/EditableProjects';
import EditableBlog from './components/EditableBlog';
import PageLayout from './components/PageLayout';
import { useContext } from 'react';
import { AdminContext } from './contexts/AdminContext';

// Regular components for non-admin users
import Landing from './components/Landing';
import About from './components/About';
import EducationAndExperience from './components/EducationAndExperience';
import Projects from './components/Projects';
import Blog from './components/Blog';

const AppContent = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('AppContent must be used within an AdminProvider');
  }

  const { isAdmin, isEditor, isPreviewMode, isLoading } = adminContext;

  // Show loading state while checking auth
  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  // Determine which components to show based on user role and preview mode
  const showEditableComponents = (isAdmin || isEditor) && isPreviewMode;
  
  return (
    <div className="app-wrapper">
      {(isAdmin || isEditor) && isPreviewMode && <AdminToolbar />}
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


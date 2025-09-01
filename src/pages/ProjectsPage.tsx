import { Row, Col } from 'antd';
import PageLayout from '../components/public/PageLayout';
import ProjectsContent from '../components/public/projects/ProjectsContent';
import SearchBar from '../components/reusable/SearchBar';
import { useContent } from '../hooks/useContent';
import './Page.css';

const ProjectsPage = () => {
  const { content } = useContent();

  // Handle project selection from search
  const handleProjectSelect = (id: string) => {
    // Scroll to the specific project
    const element = document.getElementById(`project-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Highlight the project briefly
      element.classList.add('highlight');
      setTimeout(() => {
        element.classList.remove('highlight');
      }, 2000);
    } else {
      // If element not found, navigate to projects section
      const projectsSection = document.getElementById('projects-section');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <PageLayout>
      <div className="page projects-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-header">
              <h1 className="page-title">Mes Projets</h1>
              <p className="page-subtitle">Découvrez mes réalisations et contributions</p>
            </div>
            
            <SearchBar 
              projects={content.projects}
              blogPosts={content.blog}
              onProjectSelect={handleProjectSelect}
            />
            
            <div id="projects-section">
              <ProjectsContent isPage={true} />
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default ProjectsPage;
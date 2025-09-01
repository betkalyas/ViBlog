import { Row, Col } from "antd";
import type { Project } from "../../../types";
import ProjectsItemView from "./ProjectsItemView";
import "./ProjectsGridView.css";

interface ProjectsGridViewProps {
  projects: Project[];
  onEdit: (project: Project) => void;
}

const ProjectsGridView = ({ projects, onEdit }: ProjectsGridViewProps) => {
  const sortedProjects = [...projects].sort((a, b) => (b.order || 0) - (a.order || 0));

  return (
    <div className="projects-grid-view">
      <Row gutter={[24, 24]}>
        {sortedProjects.map((project) => (
          <Col xs={24} sm={12} md={8} key={project.id}>
            <ProjectsItemView 
              project={project} 
              onEdit={onEdit} 
            />
          </Col>
        ))}
      </Row>
      {sortedProjects.length === 0 && (
        <p>Aucun projet disponible.</p>
      )}
    </div>
  );
};

export default ProjectsGridView;
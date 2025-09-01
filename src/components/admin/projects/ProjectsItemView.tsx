import { Card, Button } from "antd";
import { EditOutlined } from "@ant-design/icons";
import type { Project } from "../../../types";
import "./ProjectsItemView.css";

interface ProjectsItemViewProps {
  project: Project;
  onEdit: (project: Project) => void;
}

const ProjectsItemView = ({ project, onEdit }: ProjectsItemViewProps) => {
  return (
    <Card
      className="projects-item-view"
      cover={
        <div className="project-image-placeholder">
          {project.imageUrl ? (
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="project-image"
            />
          ) : (
            <div className="image-placeholder">Image</div>
          )}
        </div>
      }
      actions={[
        <EditOutlined 
          key="edit" 
          className="action-icon edit-icon"
          onClick={() => onEdit(project)}
        />
      ]}
    >
      <Card.Meta
        title={project.title}
        description={
          <>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.tags && project.tags.map((tag, index) => (
                <span key={index} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </>
        }
      />
      <div className="project-links">
        <Button 
          type="link" 
          href={project.githubUrl} 
          target="_blank"
          className="project-link"
        >
          GitHub
        </Button>
        <Button 
          type="link" 
          href={project.demoUrl} 
          target="_blank"
          className="project-link"
        >
          Démo
        </Button>
      </div>
    </Card>
  );
};

export default ProjectsItemView;
import { Typography, Row, Col } from "antd";
import { useContext } from "react";
import { AdminContext } from "../../../contexts/AdminContext";
import ProjectCard from "./components/ProjectCard";
import "./Projects.css";

const { Title } = Typography;

const ProjectsContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);

  // Get content from context (from Firebase) and sort by order field in descending order
  const projectsContent = (adminContext?.content?.projects || []).sort(
    (a, b) => (b.order || 0) - (a.order || 0)
  );

  return (
    <div className={isPage ? "page-content" : "projects-content"}>
      <Title level={2} className={isPage ? "page-title" : "projects-title"}>
        Projets
      </Title>
      <Row gutter={[24, 24]} className="projects-grid">
        {projectsContent.map((project) => (
          <Col
            xs={24}
            sm={12}
            md={8}
            key={project.id}
            id={`project-${project.id}`}
          >
            <ProjectCard project={project} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ProjectsContent;

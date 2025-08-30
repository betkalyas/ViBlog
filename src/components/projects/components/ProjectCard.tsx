import { Card, Tag } from "antd";
import { GithubOutlined, LinkOutlined } from "@ant-design/icons";
import type { Project } from "../../../types";

const { Meta } = Card;

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Card
      className="project-card"
      cover={
        <div className="project-image-container">
          <img
            alt={project.title}
            src={project.imageUrl}
            className="project-image"
          />
        </div>
      }
      actions={[
        <a href={project.githubUrl} aria-label="GitHub" key="github">
          <GithubOutlined />
        </a>,
        <a href={project.demoUrl} aria-label="Live Demo" key="demo">
          <LinkOutlined />
        </a>,
      ]}
    >
      <Meta
        title={<span className="project-title">{project.title}</span>}
        description={
          <>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag, index) => (
                <Tag color="blue" key={index}>
                  {tag}
                </Tag>
              ))}
            </div>
          </>
        }
      />
    </Card>
  );
};

export default ProjectCard;

import { Card, Tag } from "antd";
import { GithubOutlined, LinkOutlined } from "@ant-design/icons";
import type { Project } from "../../../../types";

const { Meta } = Card;

const LazyImage = ({ src, alt, className }: { src: string; alt: string; className: string }) => {
  return (
    <img
      alt={alt}
      src={src}
      className={className}
      loading="lazy"
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.src = "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"; // fallback image
      }}
    />
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Card
      className="project-card"
      cover={
        <div className="project-image-container">
          <LazyImage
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
              {project.tags.map((tag: string, index: number) => (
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

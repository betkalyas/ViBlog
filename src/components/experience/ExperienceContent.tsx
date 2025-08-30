import { Typography, Timeline, List } from "antd";
import {
  ClockCircleOutlined,
  BankOutlined,
  CodeOutlined,
} from "@ant-design/icons";
import { useContext } from "react";
import { AdminContext } from "../../contexts/AdminContext";
import type { ExperienceItem } from "../../types";
import "./Experience.css";

const { Title } = Typography;

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "BankOutlined":
      return <BankOutlined className="timeline-icon" />;
    case "CodeOutlined":
      return <CodeOutlined className="timeline-icon" />;
    default:
      return <BankOutlined className="timeline-icon" />;
  }
};

// Keep the function to avoid unused variable warning
getIconComponent("BankOutlined");

const ExperienceContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);

  // Get content from context (from Firebase) and sort by order field in descending order
  const experienceContent = (adminContext?.content?.experience || []).sort(
    (a, b) => (b.order || 0) - (a.order || 0)
  );

  const timelineItems = experienceContent.map((item: ExperienceItem) => ({
    children: (
      <>
        <div className="timeline-header">
          <div className="timeline-date">
            <ClockCircleOutlined /> {item.from} - {item.to}
          </div>
          <div>
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-company-location">
              {item.company}, {item.city}, {item.country}
            </p>
          </div>
        </div>

        <p className="timeline-description">{item.description}</p>
        
        {item.tasks && item.tasks.length > 0 && (
          <List
            size="small"
            dataSource={item.tasks}
            renderItem={(task) => (
              <List.Item className="timeline-task-item">
                <span className="timeline-task">{task}</span>
              </List.Item>
            )}
          />
        )}
        
        <div className="timeline-technologies">
          {item.tags &&
            item.tags.map((tech, index) => (
              <span key={index} className="timeline-tech">
                {tech}
              </span>
            ))}
        </div>
      </>
    ),
  }));

  return (
    <div className={isPage ? "page-content" : "experience-content"}>
      <Title level={2} className={isPage ? "page-title" : "experience-title"}>
        Expérience
      </Title>
      {timelineItems.length > 0 ? (
        <Timeline
          items={timelineItems}
          className="experience-timeline"
          mode="left"
        />
      ) : (
        <p>Aucune information sur l'expérience disponible.</p>
      )}
    </div>
  );
};

export default ExperienceContent;

import { Typography, Timeline } from "antd";
import {
  ClockCircleOutlined,
  BankOutlined,
  CodeOutlined,
} from "@ant-design/icons";
import { useContext } from "react";
import { AdminContext } from "../../contexts/AdminContext";
import type { EducationItem } from "../../types";
import "./Education.css";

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

const EducationContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);

  // Get content from context (from Firebase) and sort by order field in descending order
  const educationContent = (adminContext?.content?.education || []).sort(
    (a, b) => (b.order || 0) - (a.order || 0)
  );

  const timelineItems = educationContent.map((item: EducationItem) => ({
    children: (
      <>
        <div className="timeline-header">
          <div className="timeline-date">
            <ClockCircleOutlined /> {item.from} - {item.to}
          </div>
          <div>
            <h3 className="timeline-title">{item.title} - {item.subtitle}</h3>
            {/* <p className="timeline-subtitle">{item.subtitle}</p> */}
            <p className="timeline-institute-location">
              {item.institute}, {item.city}, {item.country}
            </p>
          </div>
        </div>

        <div className="timeline-tags">
          {item.tags &&
            item.tags.map((tag, index) => (
              <span key={index} className="timeline-tag">
                {tag}
              </span>
            ))}
        </div>
      </>
    ),
  }));

  return (
    <div className={isPage ? "page-content" : "education-content"}>
      <Title level={2} className={isPage ? "page-title" : "education-title"}>
        Éducation
      </Title>
      {timelineItems.length > 0 ? (
        <Timeline
          items={timelineItems}
          className="education-timeline"
          mode="left"
        />
      ) : (
        <p>Aucune information sur l'éducation disponible.</p>
      )}
    </div>
  );
};

export default EducationContent;

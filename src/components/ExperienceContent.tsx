import { Typography, Timeline } from 'antd';
import { ClockCircleOutlined, BankOutlined, CodeOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';

const { Title } = Typography;

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'BankOutlined':
      return <BankOutlined className="timeline-icon" />;
    case 'CodeOutlined':
      return <CodeOutlined className="timeline-icon" />;
    default:
      return <BankOutlined className="timeline-icon" />;
  }
};

const ExperienceContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context (from Firebase)
  const experienceContent = adminContext?.content?.experience;

  // Don't render if no content is available
  if (!experienceContent) {
    return null;
  }

  const timelineItems = experienceContent.map((item) => ({
    children: (
      <>
        <div className="timeline-header">
          {getIconComponent(item.icon)}
          <div>
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-subtitle">{item.subtitle}</p>
          </div>
        </div>
        <p className="timeline-date">
          <ClockCircleOutlined /> {item.date}
        </p>
        <p className="timeline-description">
          {item.description}
        </p>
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
          className="education-timeline"
          mode="left"
        />
      ) : (
        <p>Aucune information sur l'expérience disponible.</p>
      )}
    </div>
  );
};

export default ExperienceContent;
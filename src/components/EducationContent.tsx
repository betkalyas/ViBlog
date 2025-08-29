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

const EducationContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context (from Firebase)
  const educationContent = adminContext?.content?.education;

  // Don't render if no content is available
  if (!educationContent) {
    return null;
  }

  const timelineItems = educationContent.map((item) => ({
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
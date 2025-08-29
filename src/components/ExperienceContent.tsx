import { Typography, Timeline } from 'antd';
import { ClockCircleOutlined, BankOutlined, CodeOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import type { ExperienceItem } from '../types';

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
  
  // Get content from context (from Firebase) and sort by order field in descending order
  const experienceContent = adminContext?.content?.experience || [];
  
  // Debug: Log the raw content and sorted content
  console.log('Raw experience content:', experienceContent);
  
  const sortedExperienceContent = [...experienceContent].sort((a, b) => {
    const orderA = a.order || 0;
    const orderB = b.order || 0;
    const result = orderB - orderA;
    console.log(`Sorting: ${a.title} (${orderA}) vs ${b.title} (${orderB}) = ${result}`);
    return result;
  });
  
  console.log('Sorted experience content:', sortedExperienceContent);

  const timelineItems = sortedExperienceContent.map((item: ExperienceItem) => ({
    children: (
      <>
        <div className="timeline-header">
          {getIconComponent(item.icon)}
          <div>
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-company">{item.company}</p>
            <p className="timeline-location">{item.city}, {item.country}</p>
          </div>
        </div>
        <p className="timeline-date">
          <ClockCircleOutlined /> {item.from} - {item.to}
        </p>
        <p className="timeline-description">
          {item.description}
        </p>
        <div className="timeline-technologies">
          {item.technologies && item.technologies.map((tech, index) => (
            <span key={index} className="timeline-tech">{tech}</span>
          ))}
        </div>
        {/* Debug: Show order value */}
        <div style={{ fontSize: '0.8em', color: '#999', marginTop: '5px' }}>
          Order: {item.order || 0}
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
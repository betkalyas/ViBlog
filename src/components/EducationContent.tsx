import { Typography, Timeline } from 'antd';
import { ClockCircleOutlined, BankOutlined, CodeOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import type { EducationItem } from '../types';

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
  
  // Get content from context (from Firebase) and sort by order field in descending order
  const educationContent = adminContext?.content?.education || [];
  
  // Debug: Log the raw content and sorted content
  console.log('Raw education content:', educationContent);
  
  const sortedEducationContent = [...educationContent].sort((a, b) => {
    const orderA = a.order || 0;
    const orderB = b.order || 0;
    const result = orderB - orderA;
    console.log(`Sorting: ${a.titlle} (${orderA}) vs ${b.titlle} (${orderB}) = ${result}`);
    return result;
  });
  
  console.log('Sorted education content:', sortedEducationContent);

  const timelineItems = sortedEducationContent.map((item: EducationItem) => ({
    children: (
      <>
        <div className="timeline-header">
          {getIconComponent(item.icon)}
          <div>
            <h3 className="timeline-title">{item.titlle}</h3>
            <p className="timeline-subtitle">{item.subtitle}</p>
            <p className="timeline-institute">{item.institute}</p>
            <p className="timeline-location">{item.city}, {item.country}</p>
          </div>
        </div>
        <p className="timeline-date">
          <ClockCircleOutlined /> {item.from} - {item.to}
        </p>
        <div className="timeline-tags">
          {item.tages && item.tages.map((tag, index) => (
            <span key={index} className="timeline-tag">{tag}</span>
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
import { Typography } from 'antd';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import type { AboutContent as AboutContentType } from '../types';

const { Title, Paragraph } = Typography;

const AboutContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context (from Firebase)
  const aboutContent = adminContext?.content?.about;

  // Don't render if no content is available
  if (!aboutContent) {
    return null;
  }

  // Sort stats by order field in descending order if they have an order field
  const sortedStats = aboutContent.stats 
    ? [...aboutContent.stats].sort((a: any, b: any) => (b.order || 0) - (a.order || 0))
    : [];

  return (
    <div className={isPage ? "page-content" : "about-content"}>
      <Title level={2} className={isPage ? "page-title" : "about-title"}>
        {aboutContent.title || "À propos de moi"}
      </Title>
      <div className="about-text">
        {aboutContent.paragraphs.map((paragraph, index) => (
          <Paragraph className="about-paragraph" key={index}>
            {paragraph}
          </Paragraph>
        ))}
      </div>
      <div className="about-stats">
        {sortedStats.map((stat, index) => (
          <div className="stat-item" key={index}>
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutContent;
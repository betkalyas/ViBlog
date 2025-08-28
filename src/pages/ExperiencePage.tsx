import { Row, Col, Typography, Timeline } from 'antd';
import { ClockCircleOutlined, CodeOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import './Page.css';

const { Title } = Typography;

const ExperiencePage = () => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context or use defaults
  const experienceContent = adminContext?.content?.experience || [
    {
      id: "1",
      title: "Software Engineer at Google",
      subtitle: "Mountain View, CA",
      date: "2022 - Present",
      description: "Working on the Gemini team, developing cutting-edge AI technologies. Responsible for full-stack development of web applications and APIs.",
      icon: "CodeOutlined"
    },
    {
      id: "3",
      title: "Frontend Developer Intern",
      subtitle: "TechStart Inc.",
      date: "2021 (Summer)",
      description: "Developed responsive web applications using React and TypeScript. Collaborated with design team to implement UI/UX improvements that increased user engagement by 25%.",
      icon: "CodeOutlined"
    }
  ];

  const timelineItems = experienceContent.map((item) => ({
    children: (
      <>
        <div className="timeline-header">
          <CodeOutlined className="timeline-icon" />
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
    <PageLayout>
      <EditButton section="experience" />
      <div className="page experience-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <Title level={2} className="page-title">
                Experience
              </Title>
              {timelineItems.length > 0 ? (
                <Timeline 
                  items={timelineItems} 
                  className="education-timeline"
                  mode="left"
                />
              ) : (
                <p>No experience information available.</p>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default ExperiencePage;
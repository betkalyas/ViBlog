
import { Row, Col, Typography, Timeline } from 'antd';
import { ClockCircleOutlined, BankOutlined, CodeOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import EditButton from './EditButton';
import './EducationAndExperience.css';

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

const EducationAndExperience = () => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context or use defaults
  const educationContent = adminContext?.content?.education || [
    {
      id: "2",
      title: "University of California, Berkeley",
      subtitle: "Berkeley, CA",
      date: "2018 - 2022",
      description: "B.S. in Computer Science with a focus on Artificial Intelligence and Machine Learning. Graduated with honors and completed several research projects in collaboration with faculty.",
      icon: "BankOutlined"
    }
  ];

  const experienceContent = adminContext?.content?.experience || [
    {
      id: "1",
      title: "Software Engineer at Google",
      subtitle: "Mountain View, CA",
      date: "2022 - Present",
      description: "Working on the Gemini team, developing cutting-edge AI technologies. Responsible for full-stack development of web applications and APIs.",
      icon: "BankOutlined"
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

  // Combine education and experience items
  const allItems = [...educationContent, ...experienceContent];

  const timelineItems = allItems.map((item) => ({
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
    <div className="education-section">
      <EditButton section="education-experience" />
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="education-content">
            <Title level={2} className="education-title">
              Education & Experience
            </Title>
            <Timeline 
              items={timelineItems} 
              className="education-timeline"
              mode="left"
            />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EducationAndExperience;

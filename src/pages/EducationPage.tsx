import { Row, Col, Typography, Timeline } from 'antd';
import { ClockCircleOutlined, BankOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import './Page.css';

const { Title } = Typography;

const EducationPage = () => {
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

  const timelineItems = educationContent.map((item) => ({
    children: (
      <>
        <div className="timeline-header">
          <BankOutlined className="timeline-icon" />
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
      <EditButton section="education" />
      <div className="page education-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <Title level={2} className="page-title">
                Education
              </Title>
              {timelineItems.length > 0 ? (
                <Timeline 
                  items={timelineItems} 
                  className="education-timeline"
                  mode="left"
                />
              ) : (
                <p>No education information available.</p>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default EducationPage;
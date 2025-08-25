
import { Row, Col, Typography, Timeline } from 'antd';
import { ClockCircleOutlined, BankOutlined, CodeOutlined } from '@ant-design/icons';
import './EducationAndExperience.css';

const { Title } = Typography;

const timelineItems = [
  {
    children: (
      <>
        <div className="timeline-header">
          <BankOutlined className="timeline-icon" />
          <div>
            <h3 className="timeline-title">Software Engineer at Google</h3>
            <p className="timeline-subtitle">Mountain View, CA</p>
          </div>
        </div>
        <p className="timeline-date">
          <ClockCircleOutlined /> 2022 - Present
        </p>
        <p className="timeline-description">
          Working on the Gemini team, developing cutting-edge AI technologies. 
          Responsible for full-stack development of web applications and APIs.
        </p>
      </>
    ),
  },
  {
    children: (
      <>
        <div className="timeline-header">
          <BankOutlined className="timeline-icon" />
          <div>
            <h3 className="timeline-title">University of California, Berkeley</h3>
            <p className="timeline-subtitle">Berkeley, CA</p>
          </div>
        </div>
        <p className="timeline-date">
          <ClockCircleOutlined /> 2018 - 2022
        </p>
        <p className="timeline-description">
          B.S. in Computer Science with a focus on Artificial Intelligence and Machine Learning.
          Graduated with honors and completed several research projects in collaboration with faculty.
        </p>
      </>
    ),
  },
  {
    children: (
      <>
        <div className="timeline-header">
          <CodeOutlined className="timeline-icon" />
          <div>
            <h3 className="timeline-title">Frontend Developer Intern</h3>
            <p className="timeline-subtitle">TechStart Inc.</p>
          </div>
        </div>
        <p className="timeline-date">
          <ClockCircleOutlined /> 2021 (Summer)
        </p>
        <p className="timeline-description">
          Developed responsive web applications using React and TypeScript. 
          Collaborated with design team to implement UI/UX improvements that increased user engagement by 25%.
        </p>
      </>
    ),
  },
];

const EducationAndExperience = () => {
  return (
    <div className="education-section" id="education-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="education-content">
            <Title level={2} className="education-title">Education & Experience</Title>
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

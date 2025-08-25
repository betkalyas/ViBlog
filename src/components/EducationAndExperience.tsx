
import { Row, Col, Typography, Timeline } from 'antd';

const { Title } = Typography;

const timelineItems = [
  {
    children: (
      <>
        <p><strong>Software Engineer at Google</strong></p>
        <p>2022 - Present</p>
        <p>Working on the Gemini team.</p>
      </>
    ),
  },
  {
    children: (
      <>
        <p><strong>University of California, Berkeley</strong></p>
        <p>2018 - 2022</p>
        <p>B.S. in Computer Science</p>
      </>
    ),
  },
];

const EducationAndExperience = () => {
  return (
    <Row justify="center" style={{ padding: '50px 0', background: 'var(--background-color)' }}>
      <Col xs={22} sm={20} md={16} lg={12}>
        <Title level={2} style={{ color: 'var(--primary-color)' }}>Education & Experience</Title>
        <Timeline items={timelineItems} />
      </Col>
    </Row>
  );
};

export default EducationAndExperience;

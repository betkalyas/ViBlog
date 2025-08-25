
import { Row, Col, Typography } from 'antd';
import './About.css';

const { Title, Paragraph } = Typography;

const About = () => {
  return (
    <div className="about-section" id="about-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="about-content">
            <Title level={2} className="about-title">About Me</Title>
            <div className="about-text">
              <Paragraph className="about-paragraph">
                Hello! I'm a software developer with a passion for building beautiful and functional applications. I have experience in various technologies, including React, TypeScript, and Node.js. I'm always eager to learn new things and take on new challenges.
              </Paragraph>
              <Paragraph className="about-paragraph">
                With a strong foundation in computer science and years of hands-on experience, I've worked on projects ranging from small business websites to large-scale enterprise applications. My approach combines technical expertise with an eye for design, ensuring that every project I work on is both functional and aesthetically pleasing.
              </Paragraph>
              <Paragraph className="about-paragraph">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through blog posts and mentoring.
              </Paragraph>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">20+</div>
                <div className="stat-label">Technologies</div>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default About;

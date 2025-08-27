import { Row, Col, Typography } from 'antd';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import './Page.css';

const { Title, Paragraph } = Typography;

const AboutPage = () => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context or use defaults
  const aboutContent = adminContext?.content?.about || {
    title: "About Me",
    paragraphs: [
      "Hello! I'm a software developer with a passion for building beautiful and functional applications. I have experience in various technologies, including React, TypeScript, and Node.js. I'm always eager to learn new things and take on new challenges.",
      "With a strong foundation in computer science and years of hands-on experience, I've worked on projects ranging from small business websites to large-scale enterprise applications. My approach combines technical expertise with an eye for design, ensuring that every project I work on is both functional and aesthetically pleasing.",
      "When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through blog posts and mentoring."
    ],
    stats: [
      { number: "50+", label: "Projects" },
      { number: "5+", label: "Years Experience" },
      { number: "20+", label: "Technologies" }
    ]
  };

  return (
    <PageLayout>
      <EditButton section="about" />
      <div className="page about-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <Title level={2} className="page-title">
                <a href="#about-section" className="section-link">{aboutContent.title}</a>
              </Title>
              <div className="about-text">
                {aboutContent.paragraphs.map((paragraph, index) => (
                  <Paragraph className="about-paragraph" key={index}>
                    {paragraph}
                  </Paragraph>
                ))}
              </div>
              <div className="about-stats">
                {aboutContent.stats.map((stat, index) => (
                  <div className="stat-item" key={index}>
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default AboutPage;
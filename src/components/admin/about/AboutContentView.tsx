import { Card, Typography, Row, Col } from "antd";
import { EditOutlined } from "@ant-design/icons";
import type { AboutContent, Stat } from "../../../types";
import "./AboutContentView.css";

const { Title, Paragraph } = Typography;

interface AboutContentViewProps {
  content: AboutContent;
  onEdit: () => void;
}

const AboutContentView = ({ content, onEdit }: AboutContentViewProps) => {
  // Sort stats by order field in descending order if they have an order field
  const sortedStats = content.stats 
    ? [...content.stats].sort((a: Stat, b: Stat) => (b.order || 0) - (a.order || 0))
    : [];

  return (
    <Card
      className="about-content-view"
      title="Contenu de la section À propos"
      extra={
        <EditOutlined 
          className="action-icon edit-icon"
          onClick={onEdit}
        />
      }
    >
      <div className="about-content-preview">
        <Title level={3}>{content.title}</Title>
        <div className="about-text">
          {content.paragraphs.map((paragraph, index) => (
            <Paragraph className="about-paragraph" key={index}>
              {paragraph}
            </Paragraph>
          ))}
        </div>
        <div className="about-stats">
          <Row gutter={16}>
            {sortedStats.map((stat, index) => (
              <Col span={8} key={index}>
                <div className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    </Card>
  );
};

export default AboutContentView;
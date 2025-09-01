import { Card, Button, Typography } from "antd";
import { EditOutlined } from "@ant-design/icons";
import type { LandingContent } from "../../../types";
import "./LandingContentView.css";

const { Title, Paragraph } = Typography;

interface LandingContentViewProps {
  content: LandingContent;
  onEdit: () => void;
}

const LandingContentView = ({ content, onEdit }: LandingContentViewProps) => {
  return (
    <Card
      className="landing-content-view"
      title="Contenu de la page d'accueil"
      extra={
        <EditOutlined 
          className="action-icon edit-icon"
          onClick={onEdit}
        />
      }
    >
      <div className="landing-content-preview">
        <Title level={2}>{content.title}</Title>
        <Paragraph className="landing-subtitle">{content.subtitle}</Paragraph>
        <div className="landing-buttons-preview">
          <Button type="primary" className="preview-button">
            {content.primaryButtonText}
          </Button>
          <Button className="preview-button">
            {content.secondaryButtonText}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default LandingContentView;
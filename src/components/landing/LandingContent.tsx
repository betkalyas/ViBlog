import { Typography, Row, Col } from "antd";
import { useContext } from "react";
import { AdminContext } from "../../contexts/AdminContext";
import LandingTitle from "./components/LandingTitle";
import LandingButtons from "./components/LandingButtons";
import "./Landing.css";

const { Paragraph } = Typography;

const LandingContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);

  // Get content from context (from Firebase)
  const landingContent = adminContext?.content?.landing;

  // Don't render if no content is available
  if (!landingContent) {
    return null;
  }

  const handleLogin = () => {
    if (adminContext) {
      adminContext.loginWithGoogle();
    }
  };

  return (
    <div className={isPage ? "page-content" : "landing-content"}>
      <Row justify="center" align="middle">
        <Col xs={22} sm={20} md={16} lg={12}>
          <div className="landing-text">
            <LandingTitle title={landingContent.title} />
            <Paragraph className="landing-subtitle">
              {landingContent.subtitle}
            </Paragraph>
            {adminContext && !adminContext.user && (
              <LandingButtons
                primaryButtonText={landingContent.primaryButtonText}
                secondaryButtonText={landingContent.secondaryButtonText}
                handleLogin={handleLogin}
              />
            )}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default LandingContent;

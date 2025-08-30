import React from 'react';
import { Typography, Card, Row, Col } from 'antd';

const { Title, Paragraph } = Typography;

const FooterAdmin: React.FC = () => {
  return (
    <div className="footer-admin">
      <Title level={2}>Gestion du Pied de Page</Title>
      <Paragraph>
        Gérez ici les paramètres et le contenu du pied de page de votre site.
      </Paragraph>
      
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Card title="Configuration du Pied de Page" bordered={false}>
            <Paragraph>
              Cette section permettra de configurer le contenu du pied de page.
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default FooterAdmin;
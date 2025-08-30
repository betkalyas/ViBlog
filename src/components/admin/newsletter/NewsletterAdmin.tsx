import React from 'react';
import { Typography, Card, Row, Col } from 'antd';

const { Title, Paragraph } = Typography;

const NewsletterAdmin: React.FC = () => {
  return (
    <div className="newsletter-admin">
      <Title level={2}>Gestion de la Newsletter</Title>
      <Paragraph>
        Gérez ici les abonnés et les envois de votre newsletter.
      </Paragraph>
      
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Card title="Abonnés à la Newsletter" bordered={false}>
            <Paragraph>
              Cette section affichera la liste des abonnés à la newsletter.
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default NewsletterAdmin;
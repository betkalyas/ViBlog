import React from 'react';
import { Typography, Card, Row, Col } from 'antd';

const { Title, Paragraph } = Typography;

const UsersAdmin: React.FC = () => {
  return (
    <div className="users-admin">
      <Title level={2}>Gestion des Utilisateurs</Title>
      <Paragraph>
        Gérez ici les utilisateurs de votre application.
      </Paragraph>
      
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Card title="Liste des Utilisateurs" bordered={false}>
            <Paragraph>
              Cette section affichera la liste des utilisateurs avec des options de gestion.
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UsersAdmin;
import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/public/PageLayout';
import EducationContent from '../components/public/education/EducationContent';
import './Page.css';

const EducationPage = () => {
  const location = useLocation();
  location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      <div className="page education-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <EducationContent isPage={true} />
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default EducationPage;
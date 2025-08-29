import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import EducationContent from '../components/EducationContent';
import './Page.css';

const EducationPage = () => {
  const location = useLocation();
  const isAdminView = location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      {!isAdminView && <EditButton section="education" />}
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
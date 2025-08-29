import { Row, Col } from 'antd';
import { useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import BlogContent from '../components/BlogContent';
import './Page.css';

const BlogPage = () => {
  const location = useLocation();
  const isAdminView = location.pathname.startsWith('/admin');
  
  return (
    <PageLayout>
      <div className="page blog-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <BlogContent isPage={true} />
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default BlogPage;
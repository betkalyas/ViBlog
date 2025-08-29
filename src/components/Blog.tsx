
import { Row, Col } from 'antd';
import BlogContent from './BlogContent';
import './Blog.css';

const Blog = () => {
  return (
    <div className="blog-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <BlogContent />
        </Col>
      </Row>
    </div>
  );
};

export default Blog;


import { Row, Col, Typography, Card, List, Divider } from 'antd';
import { CalendarOutlined, UserOutlined } from '@ant-design/icons';
import './Blog.css';

const { Title, Text } = Typography;

const blogPosts = [
  {
    id: 1,
    title: 'Getting Started with React Hooks',
    description: 'Learn how to use React Hooks to simplify your functional components and manage state effectively.',
    date: 'May 15, 2025',
    author: 'Alex Johnson',
    readTime: '5 min read'
  },
  {
    id: 2,
    title: 'Modern CSS Techniques for Responsive Design',
    description: 'Explore cutting-edge CSS features that make creating responsive layouts easier than ever.',
    date: 'April 28, 2025',
    author: 'Alex Johnson',
    readTime: '8 min read'
  },
  {
    id: 3,
    title: 'Building Scalable APIs with Node.js',
    description: 'Best practices for creating robust and scalable APIs using Node.js and Express.',
    date: 'March 10, 2025',
    author: 'Alex Johnson',
    readTime: '10 min read'
  },
];

const Blog = () => {
  return (
    <div className="blog-section">
      <Row justify="center">
        <Col xs={22} sm={20} md={16} lg={12}>
          <div className="blog-header">
            <Title level={2}>Latest Blog Posts</Title>
            <Text type="secondary">Thoughts, stories and ideas from my journey as a developer</Text>
          </div>
          
          <Divider />
          
          <List
            itemLayout="vertical"
            size="large"
            dataSource={blogPosts}
            renderItem={(post) => (
              <List.Item key={post.id}>
                <Card 
                  hoverable
                  className="blog-card"
                  cover={
                    <div className="blog-card-cover">
                      <div className="blog-card-placeholder">
                        <UserOutlined style={{ fontSize: '48px', color: '#fff' }} />
                      </div>
                    </div>
                  }
                >
                  <Card.Meta
                    title={
                      <a href="#" className="blog-title">
                        {post.title}
                      </a>
                    }
                    description={
                      <div className="blog-meta">
                        <div className="blog-meta-item">
                          <CalendarOutlined /> {post.date}
                        </div>
                        <div className="blog-meta-item">
                          <UserOutlined /> {post.author}
                        </div>
                        <div className="blog-meta-item">
                          {post.readTime}
                        </div>
                      </div>
                    }
                  />
                  <p className="blog-description">{post.description}</p>
                  <a href="#" className="read-more">Read more →</a>
                </Card>
              </List.Item>
            )}
          />
        </Col>
      </Row>
    </div>
  );
};

export default Blog;

import { Row, Col, Typography, Card, List, Divider } from 'antd';
import { CalendarOutlined, UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import PageLayout from '../components/PageLayout';
import EditButton from '../components/EditButton';
import './Page.css';

const { Title, Text } = Typography;

const BlogPage = () => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context or use defaults
  const blogContent = adminContext?.content?.blog || [
    {
      id: "1",
      title: 'Getting Started with React Hooks',
      description: 'Learn how to use React Hooks to simplify your functional components and manage state effectively.',
      date: 'May 15, 2025',
      author: 'Alex Johnson',
      readTime: '5 min read',
      category: 'React'
    },
    {
      id: "2",
      title: 'Modern CSS Techniques for Responsive Design',
      description: 'Explore cutting-edge CSS features that make creating responsive layouts easier than ever.',
      date: 'April 28, 2025',
      author: 'Alex Johnson',
      readTime: '8 min read',
      category: 'CSS'
    },
    {
      id: "3",
      title: 'Building Scalable APIs with Node.js',
      description: 'Best practices for creating robust and scalable APIs using Node.js and Express.',
      date: 'March 10, 2025',
      author: 'Alex Johnson',
      readTime: '10 min read',
      category: 'Node.js'
    },
  ];

  return (
    <PageLayout>
      <EditButton section="blog" />
      <div className="page blog-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-content">
              <div className="blog-header">
                <Title level={2} className="page-title">
                  <a href="#blog-section" className="section-link">Latest Blog Posts</a>
                </Title>
                <Text type="secondary" className="blog-subtitle">
                  Thoughts, stories and ideas from my journey as a developer
                </Text>
              </div>
              
              <Divider className="blog-divider" />
              
              <List
                itemLayout="vertical"
                size="large"
                dataSource={blogContent}
                renderItem={(post) => (
                  <List.Item key={post.id} className="blog-list-item">
                    <Card 
                      className="blog-card"
                      cover={
                        <div className="blog-card-cover">
                          <div className="blog-card-placeholder">
                            <span className="blog-category">{post.category}</span>
                          </div>
                        </div>
                      }
                    >
                      <div className="blog-card-content">
                        <div className="blog-meta">
                          <div className="blog-meta-item">
                            <CalendarOutlined /> {post.date}
                          </div>
                          <div className="blog-meta-item">
                            <UserOutlined /> {post.author}
                          </div>
                          <div className="blog-meta-item">
                            <ClockCircleOutlined /> {post.readTime}
                          </div>
                        </div>
                        <Card.Meta
                          className="blog-card-meta"
                          title={
                            <a href="#" className="blog-post-title">
                              {post.title}
                            </a>
                          }
                          description={<p className="blog-description">{post.description}</p>}
                        />
                        <a href="#" className="read-more">Read more →</a>
                      </div>
                    </Card>
                  </List.Item>
                )}
              />
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default BlogPage;
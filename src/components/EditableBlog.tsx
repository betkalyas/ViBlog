import React, { useContext } from 'react';
import { Row, Col, Typography, Card, List, Divider, Input, Form } from 'antd';
import { CalendarOutlined, UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './EditableBlog.css';

const { Title, Text } = Typography;

const EditableBlog: React.FC = () => {
  const adminContext = useContext(AdminContext);

  if (!adminContext) {
    throw new Error('EditableBlog must be used within an AdminProvider');
  }

  const { content, updateContent } = adminContext;
  const blogContent = content.blog;

  const handleTitleChange = (value: string) => {
    // In a real implementation, we would update the title in the content
    console.log('Title change:', value);
  };

  const handlePostChange = (index: number, field: string, value: string) => {
    const newPosts = [...blogContent];
    newPosts[index] = {
      ...newPosts[index],
      [field]: value
    };
    
    const updatedContent = {
      ...content,
      blog: newPosts
    };
    updateContent(updatedContent);
  };

  return (
    <div className="blog-section" id="blog-section">
      <Row justify="center">
        <Col xs={24} sm={22} md={20} lg={18}>
          <div className="blog-content">
            {adminContext.isAdmin && adminContext.isPreviewMode ? (
              <Form layout="vertical">
                <Form.Item label="Section Title">
                  <Input
                    defaultValue="Latest Blog Posts"
                    onChange={(e) => handleTitleChange(e.target.value)}
                  />
                </Form.Item>
                <Form.Item label="Subtitle">
                  <Input
                    defaultValue="Thoughts, stories and ideas from my journey as a developer"
                    onChange={(e) => handleTitleChange(e.target.value)}
                  />
                </Form.Item>
              </Form>
            ) : (
              <div className="blog-header">
                <Title level={2} className="blog-title">Latest Blog Posts</Title>
                <Text type="secondary" className="blog-subtitle">
                  Thoughts, stories and ideas from my journey as a developer
                </Text>
              </div>
            )}
            
            <Divider className="blog-divider" />
            
            <List
              itemLayout="vertical"
              size="large"
              dataSource={blogContent}
              renderItem={(post, index) => (
                <List.Item key={post.id} className="blog-list-item">
                  {adminContext.isAdmin && adminContext.isPreviewMode ? (
                    <Card className="blog-card">
                      <Form layout="vertical">
                        <Form.Item label="Title">
                          <Input
                            value={post.title}
                            onChange={(e) => handlePostChange(index, 'title', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item label="Description">
                          <Input.TextArea
                            value={post.description}
                            onChange={(e) => handlePostChange(index, 'description', e.target.value)}
                            rows={3}
                          />
                        </Form.Item>
                        <Form.Item label="Date">
                          <Input
                            value={post.date}
                            onChange={(e) => handlePostChange(index, 'date', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item label="Author">
                          <Input
                            value={post.author}
                            onChange={(e) => handlePostChange(index, 'author', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item label="Read Time">
                          <Input
                            value={post.readTime}
                            onChange={(e) => handlePostChange(index, 'readTime', e.target.value)}
                          />
                        </Form.Item>
                        <Form.Item label="Category">
                          <Input
                            value={post.category}
                            onChange={(e) => handlePostChange(index, 'category', e.target.value)}
                          />
                        </Form.Item>
                      </Form>
                    </Card>
                  ) : (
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
                  )}
                </List.Item>
              )}
            />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default EditableBlog;
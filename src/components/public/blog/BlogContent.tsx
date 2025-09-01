import { Typography, Card, List, Divider } from 'antd';
import { CalendarOutlined, UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { AdminContext } from '../../../contexts/AdminContext';
import type { BlogPost } from '../../../types';

const { Title, Text } = Typography;

const BlogContent = ({ isPage = false }: { isPage?: boolean }) => {
  const adminContext = useContext(AdminContext);
  
  // Get content from context (from Firebase) and sort by order field in descending order
  const blogContent = (adminContext?.content?.blog || [])
    .sort((a, b) => (b.order || 0) - (a.order || 0));

  return (
    <div className={isPage ? "page-content" : "blog-content"}>
      <div className="blog-header">
        <Title level={2} className={isPage ? "page-title" : "blog-title"}>
          Derniers articles
        </Title>
        <Text type="secondary" className="blog-subtitle">
          Réflexions, histoires et idées de mon parcours de développeur
        </Text>
      </div>
      
      <Divider className="blog-divider" />
      
      <List
        itemLayout="vertical"
        size="large"
        dataSource={blogContent}
        renderItem={(post: BlogPost) => (
          <List.Item key={post.id} className="blog-list-item" id={`blog-post-${post.id}`}>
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
                <a href="#" className="read-more">Lire la suite →</a>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default BlogContent;
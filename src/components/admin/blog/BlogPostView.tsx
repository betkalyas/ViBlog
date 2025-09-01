import { Card } from "antd";
import { EditOutlined, CalendarOutlined, UserOutlined, ClockCircleOutlined } from "@ant-design/icons";
import type { BlogPost } from "../../../types";
import "./BlogPostView.css";

interface BlogPostViewProps {
  post: BlogPost;
  onEdit: (post: BlogPost) => void;
}

const BlogPostView = ({ post, onEdit }: BlogPostViewProps) => {
  return (
    <Card
      className="blog-post-view"
      cover={
        <div className="blog-post-cover">
          <div className="blog-post-placeholder">
            <span className="blog-category">{post.category}</span>
          </div>
        </div>
      }
      actions={[
        <EditOutlined 
          key="edit" 
          className="action-icon edit-icon"
          onClick={() => onEdit(post)}
        />
      ]}
    >
      <div className="blog-post-content">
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
          className="blog-post-meta"
          title={<span className="blog-post-title">{post.title}</span>}
          description={<p className="blog-description">{post.description}</p>}
        />
      </div>
    </Card>
  );
};

export default BlogPostView;
import { List } from "antd";
import type { BlogPost } from "../../../types";
import BlogPostView from "./BlogPostView";
import "./BlogGridView.css";

interface BlogGridViewProps {
  posts: BlogPost[];
  onEdit: (post: BlogPost) => void;
}

const BlogGridView = ({ posts, onEdit }: BlogGridViewProps) => {
  const sortedPosts = [...posts].sort((a, b) => (b.order || 0) - (a.order || 0));

  return (
    <div className="blog-grid-view">
      <List
        grid={{ gutter: 24, column: 1, sm: 1, md: 2, lg: 2, xl: 3 }}
        dataSource={sortedPosts}
        renderItem={(post) => (
          <List.Item>
            <BlogPostView 
              post={post} 
              onEdit={onEdit} 
            />
          </List.Item>
        )}
      />
      {sortedPosts.length === 0 && (
        <p>Aucun article disponible.</p>
      )}
    </div>
  );
};

export default BlogGridView;
import { Row, Col } from 'antd';
import PageLayout from '../components/public/PageLayout';
import BlogContent from '../components/public/blog/BlogContent';
import SearchBar from '../components/reusable/SearchBar';
import { useContent } from '../hooks/useContent';
import './Page.css';

const BlogPage = () => {
  const { content } = useContent();

  // Handle blog post selection from search
  const handleBlogSelect = (id: string) => {
    // Scroll to the specific blog post
    const element = document.getElementById(`blog-post-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Highlight the blog post briefly
      element.classList.add('highlight');
      setTimeout(() => {
        element.classList.remove('highlight');
      }, 2000);
    } else {
      // If element not found, navigate to blog section
      const blogSection = document.getElementById('blog-section');
      if (blogSection) {
        blogSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <PageLayout>
      <div className="page blog-page">
        <Row justify="center">
          <Col xs={24} sm={22} md={20} lg={18}>
            <div className="page-header">
              <h1 className="page-title">Blog</h1>
              <p className="page-subtitle">Mes articles et réflexions</p>
            </div>
            
            <SearchBar 
              projects={content.projects}
              blogPosts={content.blog}
              onBlogSelect={handleBlogSelect}
            />
            
            <div id="blog-section">
              <BlogContent isPage={true} />
            </div>
          </Col>
        </Row>
      </div>
    </PageLayout>
  );
};

export default BlogPage;
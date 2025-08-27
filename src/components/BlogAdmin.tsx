import React, { useContext } from 'react';
import { Form, Input, Button, Card, message, Row, Col, Space, Select } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminContext } from '../contexts/AdminContext';
import './AdminSection.css';

const BlogAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [form] = Form.useForm();

  if (!adminContext) {
    throw new Error('BlogAdmin must be used within an AdminProvider');
  }

  const { content, updateContent, saveContent, addBlogPost, removeBlogPost } = adminContext;
  const blogContent = content.blog;

  const handleSave = async (values: any) => {
    try {
      const updatedContent = {
        ...content,
        blog: values.blog
      };
      updateContent(updatedContent);
      await saveContent();
      message.success('Blog content saved successfully');
    } catch (error) {
      message.error('Failed to save blog content');
      console.error('Save error:', error);
    }
  };

  const handleAddPost = () => {
    const newPost = {
      id: Date.now().toString(),
      title: 'New Blog Post',
      description: 'Brief description of your blog post',
      date: 'Month DD, YYYY',
      author: 'Your Name',
      readTime: '5 min read',
      category: 'Technology'
    };
    addBlogPost(newPost);
  };

  const handleRemovePost = (id: string) => {
    removeBlogPost(id);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Blog Section</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={{ blog: blogContent }}
        >
          <Form.List name="blog">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card 
                    key={key} 
                    className="item-card"
                    title={`Blog Post ${name + 1}`}
                    extra={
                      <Button 
                        type="text" 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleRemovePost(blogContent[name].id)}
                        danger
                      />
                    }
                  >
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'title']}
                          label="Title"
                          rules={[{ required: true, message: 'Please input the title!' }]}
                        >
                          <Input placeholder="Blog Post Title" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'category']}
                          label="Category"
                          rules={[{ required: true, message: 'Please input the category!' }]}
                        >
                          <Input placeholder="Technology" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'date']}
                          label="Date"
                          rules={[{ required: true, message: 'Please input the date!' }]}
                        >
                          <Input placeholder="Month DD, YYYY" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'author']}
                          label="Author"
                          rules={[{ required: true, message: 'Please input the author!' }]}
                        >
                          <Input placeholder="Your Name" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          {...restField}
                          name={[name, 'readTime']}
                          label="Read Time"
                          rules={[{ required: true, message: 'Please input the read time!' }]}
                        >
                          <Input placeholder="5 min read" />
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          {...restField}
                          name={[name, 'description']}
                          label="Description"
                          rules={[{ required: true, message: 'Please input the description!' }]}
                        >
                          <Input.TextArea rows={3} placeholder="Brief description of your blog post" />
                        </Form.Item>
                      </Col>
                    </Row>
                  </Card>
                ))}
                <Form.Item>
                  <Button 
                    type="dashed" 
                    onClick={handleAddPost} 
                    block 
                    icon={<PlusOutlined />}
                  >
                    Add Blog Post
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default BlogAdmin;
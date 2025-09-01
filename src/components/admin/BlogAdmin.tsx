import React, { useContext, useState } from "react";
import { Button, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { AdminContext } from "../../contexts/AdminContext";
import type { BlogPost } from "../../types";
import "./AdminSection.css";
import { BlogPostModal, BlogGridView } from "./blog";

const BlogAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BlogPost | undefined>(
    undefined
  );

  if (!adminContext) {
    throw new Error("BlogAdmin must be used within an AdminProvider");
  }

  const { content, addBlogPost, removeBlogPost } = adminContext;
  const blogContent = content.blog || [];

  const handleAddItem = () => {
    setEditingItem(undefined);
    setModalOpen(true);
  };

  const handleEditItem = (item: BlogPost) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleModalOk = async (item: BlogPost) => {
    try {
      if (editingItem) {
        // For blog posts, we need to remove the old one and add the new one
        // since there's no direct update function in the context
        await removeBlogPost(editingItem.id);
        await addBlogPost(item);
      } else {
        // Add new item
        await addBlogPost(item);
      }
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Article enregistré avec succès");
    } catch (error) {
      message.error("Échec de l'enregistrement de l'article");
      console.error("Save error:", error);
    }
  };

  const handleModalDelete = async (id: string) => {
    try {
      await removeBlogPost(id);
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Article supprimé avec succès");
    } catch (error) {
      message.error("Échec de la suppression de l'article");
      console.error("Delete error:", error);
    }
  };

  const handleModalCancel = () => {
    setModalOpen(false);
    setEditingItem(undefined);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Blog</h2>
      <Card>
        <div style={{ marginBottom: "16px" }}>
          <Button
            type="primary"
            onClick={handleAddItem}
            icon={<PlusOutlined />}
          >
            Ajouter un article
          </Button>
        </div>

        <BlogGridView posts={blogContent} onEdit={handleEditItem} />
      </Card>

      <BlogPostModal
        open={modalOpen}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        onDelete={editingItem ? handleModalDelete : undefined}
        initialValues={editingItem}
      />
    </div>
  );
};

export default BlogAdmin;

import React, { useContext, useState } from "react";
import { Button, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { AdminContext } from "../../contexts/AdminContext";
import type { EducationItem } from "../../types";
import "../AdminSection.css";
import { EducationItemModal, EducationTimelineView } from "./education/components";

const EducationAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EducationItem | undefined>(undefined);

  if (!adminContext) {
    throw new Error("EducationAdmin must be used within an AdminProvider");
  }

  const {
    content,
    addEducationItem,
    removeEducationItem,
    updateEducationItem,
  } = adminContext;
  const educationContent = content.education || [];

  const handleAddItem = () => {
    setEditingItem(undefined);
    setModalOpen(true);
  };

  const handleEditItem = (item: EducationItem) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDeleteItem = (id: string) => {
    try {
      removeEducationItem(id);
      message.success("Élément d'éducation supprimé avec succès");
    } catch (error) {
      message.error("Échec de la suppression de l'élément d'éducation");
      console.error("Delete error:", error);
    }
  };

  const handleModalOk = async (item: EducationItem) => {
    try {
      if (editingItem) {
        // Update existing item
        updateEducationItem(item);
      } else {
        // Add new item
        addEducationItem(item);
      }
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Élément d'éducation enregistré avec succès");
    } catch (error) {
      message.error("Échec de l'enregistrement de l'élément d'éducation");
      console.error("Save error:", error);
    }
  };

  const handleModalDelete = async (id: string) => {
    try {
      removeEducationItem(id);
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Élément d'éducation supprimé avec succès");
    } catch (error) {
      message.error("Échec de la suppression de l'élément d'éducation");
      console.error("Delete error:", error);
    }
  };

  const handleModalCancel = () => {
    setModalOpen(false);
    setEditingItem(undefined);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Éducation</h2>
      <Card>
        <div style={{ marginBottom: "16px" }}>
          <Button
            type="primary"
            onClick={handleAddItem}
            icon={<PlusOutlined />}
          >
            Ajouter un élément d'éducation
          </Button>
        </div>
        
        <EducationTimelineView 
          items={educationContent} 
          onEdit={handleEditItem} 
          onDelete={handleDeleteItem} 
        />
      </Card>
      
      <EducationItemModal
        open={modalOpen}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        onDelete={editingItem ? handleModalDelete : undefined}
        initialValues={editingItem}
      />
    </div>
  );
};

export default EducationAdmin;

import React, { useContext, useState } from "react";
import { Button, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { AdminContext } from "../../../contexts/AdminContext";
import type { ExperienceItem } from "../../../types";
import "../../AdminSection.css";
import { ExperienceItemModal, ExperienceTimelineView } from "./components";

const ExperienceAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ExperienceItem | undefined>(undefined);

  if (!adminContext) {
    throw new Error("ExperienceAdmin must be used within an AdminProvider");
  }

  const {
    content,
    addExperienceItem,
    removeExperienceItem,
    setExperience,
  } = adminContext;
  const experienceContent = content.experience || [];

  const handleAddItem = () => {
    setEditingItem(undefined);
    setModalOpen(true);
  };

  const handleEditItem = (item: ExperienceItem) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDeleteItem = (id: string) => {
    try {
      removeExperienceItem(id);
      message.success("Élément d'expérience supprimé avec succès");
    } catch (error) {
      message.error("Échec de la suppression de l'élément d'expérience");
      console.error("Delete error:", error);
    }
  };

  const handleModalOk = async (item: ExperienceItem) => {
    try {
      if (editingItem) {
        // Update existing item
        const updatedExperience = experienceContent.map(exp => 
          exp.id === item.id ? item : exp
        );
        setExperience(updatedExperience);
      } else {
        // Add new item
        addExperienceItem(item);
      }
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Élément d'expérience enregistré avec succès");
    } catch (error) {
      message.error("Échec de l'enregistrement de l'élément d'expérience");
      console.error("Save error:", error);
    }
  };

  const handleModalDelete = async (id: string) => {
    try {
      removeExperienceItem(id);
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Élément d'expérience supprimé avec succès");
    } catch (error) {
      message.error("Échec de la suppression de l'élément d'expérience");
      console.error("Delete error:", error);
    }
  };

  const handleModalCancel = () => {
    setModalOpen(false);
    setEditingItem(undefined);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Expérience</h2>
      <Card>
        <div style={{ marginBottom: "16px" }}>
          <Button
            type="primary"
            onClick={handleAddItem}
            icon={<PlusOutlined />}
          >
            Ajouter un élément d'expérience
          </Button>
        </div>
        
        <ExperienceTimelineView 
          items={experienceContent} 
          onEdit={handleEditItem} 
          onDelete={handleDeleteItem} 
        />
      </Card>
      
      <ExperienceItemModal
        open={modalOpen}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        onDelete={editingItem ? handleModalDelete : undefined}
        initialValues={editingItem}
      />
    </div>
  );
};

export default ExperienceAdmin;
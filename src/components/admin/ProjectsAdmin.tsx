import React, { useContext, useState } from "react";
import { Button, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { AdminContext } from "../../contexts/AdminContext";
import type { Project } from "../../types";
import "./AdminSection.css";
import { ProjectsItemModal, ProjectsGridView } from "./projects";

const ProjectsAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Project | undefined>(
    undefined
  );

  if (!adminContext) {
    throw new Error("ProjectsAdmin must be used within an AdminProvider");
  }

  const { content, addProject, removeProject } = adminContext;
  const projectsContent = content.projects || [];

  const handleAddItem = () => {
    setEditingItem(undefined);
    setModalOpen(true);
  };

  const handleEditItem = (item: Project) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleModalOk = async (item: Project) => {
    try {
      if (editingItem) {
        // For projects, we need to remove the old one and add the new one
        // since there's no direct update function in the context
        await removeProject(editingItem.id);
        await addProject(item);
      } else {
        // Add new item
        await addProject(item);
      }
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Projet enregistré avec succès");
    } catch (error) {
      message.error("Échec de l'enregistrement du projet");
      console.error("Save error:", error);
    }
  };

  const handleModalDelete = async (id: string) => {
    try {
      await removeProject(id);
      setModalOpen(false);
      setEditingItem(undefined);
      message.success("Projet supprimé avec succès");
    } catch (error) {
      message.error("Échec de la suppression du projet");
      console.error("Delete error:", error);
    }
  };

  const handleModalCancel = () => {
    setModalOpen(false);
    setEditingItem(undefined);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Projets</h2>
      <Card>
        <div style={{ marginBottom: "16px" }}>
          <Button
            type="primary"
            onClick={handleAddItem}
            icon={<PlusOutlined />}
          >
            Ajouter un projet
          </Button>
        </div>

        <ProjectsGridView projects={projectsContent} onEdit={handleEditItem} />
      </Card>

      <ProjectsItemModal
        open={modalOpen}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        onDelete={editingItem ? handleModalDelete : undefined}
        initialValues={editingItem}
      />
    </div>
  );
};

export default ProjectsAdmin;

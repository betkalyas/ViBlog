import React, { useContext, useState } from "react";
import { Card, message } from "antd";
import { AdminContext } from "../../contexts/AdminContext";
import type { AboutContent } from "../../types";
import "./AdminSection.css";
import { AboutContentModal, AboutContentView } from "./about";

const AboutAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [modalOpen, setModalOpen] = useState(false);

  if (!adminContext) {
    throw new Error("AboutAdmin must be used within an AdminProvider");
  }

  const { content, updateContent, saveContent } = adminContext;
  const aboutContent = content.about;

  const handleEditItem = () => {
    setModalOpen(true);
  };

  const handleModalOk = async (item: AboutContent) => {
    try {
      const updatedContent = {
        ...content,
        about: item,
      };
      updateContent(updatedContent);
      await saveContent();
      setModalOpen(false);
      message.success("Contenu de la section À propos enregistré avec succès");
    } catch (error) {
      message.error(
        "Échec de l'enregistrement du contenu de la section À propos"
      );
      console.error("Save error:", error);
    }
  };

  const handleModalCancel = () => {
    setModalOpen(false);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section À propos</h2>
      <Card>
        <AboutContentView content={aboutContent} onEdit={handleEditItem} />
      </Card>

      <AboutContentModal
        open={modalOpen}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        initialValues={aboutContent}
      />
    </div>
  );
};

export default AboutAdmin;

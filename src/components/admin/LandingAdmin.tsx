import React, { useContext, useState } from "react";
import { Card, message } from "antd";
import { AdminContext } from "../../contexts/AdminContext";
import type { LandingContent } from "../../types";
import "./AdminSection.css";
import { LandingContentModal, LandingContentView } from "./landing";

const LandingAdmin: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const [modalOpen, setModalOpen] = useState(false);

  if (!adminContext) {
    throw new Error("LandingAdmin must be used within an AdminProvider");
  }

  const { content, updateContent, saveContent } = adminContext;
  const landingContent = content.landing;

  const handleEditItem = () => {
    setModalOpen(true);
  };

  const handleModalOk = async (item: LandingContent) => {
    try {
      const updatedContent = {
        ...content,
        landing: item,
      };
      updateContent(updatedContent);
      await saveContent();
      setModalOpen(false);
      message.success("Contenu de la page d'accueil enregistré avec succès");
    } catch (error) {
      message.error(
        "Échec de l'enregistrement du contenu de la page d'accueil"
      );
      console.error("Save error:", error);
    }
  };

  const handleModalCancel = () => {
    setModalOpen(false);
  };

  return (
    <div className="admin-section">
      <h2 className="section-title">Section Page d'accueil</h2>
      <Card>
        <LandingContentView content={landingContent} onEdit={handleEditItem} />
      </Card>

      <LandingContentModal
        open={modalOpen}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        initialValues={landingContent}
      />
    </div>
  );
};

export default LandingAdmin;

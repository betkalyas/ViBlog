import React, { useContext, useEffect } from "react";
import { Dropdown, Button, Avatar, message } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  GoogleOutlined,
  ProfileOutlined,
  HomeOutlined,
  DashboardOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { AdminContext } from "../../contexts/AdminContext";
import "./UserDropdown.css";

const UserDropdown: React.FC = () => {
  const adminContext = useContext(AdminContext);
  const navigate = useNavigate();
  const location = useLocation();

  if (!adminContext) {
    throw new Error("UserDropdown must be used within an AdminProvider");
  }

  const {
    user,
    isAdmin,
    isAnonymous,
    loginWithGoogle,
    loginAnonymously,
    logout,
  } = adminContext;

  // Automatically sign in anonymous users
  useEffect(() => {
    if (!user) {
      loginAnonymously();
    }
  }, [user, loginAnonymously]);

  const handleMenuClick = (e: { key: string }) => {
    switch (e.key) {
      case "login":
        loginWithGoogle();
        break;
      case "logout":
        logout();
        // After logout, sign in anonymously again
        setTimeout(() => {
          loginAnonymously();
        }, 100);
        message.success("Vous avez été déconnecté avec succès");
        break;
      case "profile":
        // Navigate to profile page
        navigate("/profile");
        break;
      case "admin-view":
        // Navigate to admin dashboard
        navigate("/admin");
        break;
      case "public-view":
        // Navigate to home page
        navigate("/");
        break;
      default:
        break;
    }
  };

  // Check if we're in the admin area
  const isAdminArea = location.pathname.startsWith("/admin");

  const menuItems = user
    ? [
        {
          key: "user-info",
          label: (
            <div className="user-info">
              <div className="user-name">
                {isAnonymous
                  ? "Utilisateur invité"
                  : user.displayName || user.email}
              </div>
              <div className="user-role">
                {isAnonymous
                  ? "Utilisateur anonyme"
                  : isAdmin
                  ? "Administrateur"
                  : "Utilisateur enregistré"}
              </div>
            </div>
          ),
          disabled: true,
        },
        {
          key: "profile",
          icon: <ProfileOutlined />,
          label: "Profil",
        },
        // Show either "Admin View" or "Public View" based on current location
        ...(!isAdminArea && isAdmin
          ? [
              {
                key: "admin-view",
                icon: <DashboardOutlined />,
                label: "Vue Admin",
              },
            ]
          : []),
        ...(isAdminArea
          ? [
              {
                key: "public-view",
                icon: <HomeOutlined />,
                label: "Vue Publique",
              },
            ]
          : []),
        {
          key: isAnonymous ? "login" : "logout",
          icon: isAnonymous ? <GoogleOutlined /> : <LogoutOutlined />,
          label: isAnonymous ? "Se connecter avec Google" : "Déconnexion",
        },
      ]
    : [
        {
          key: "loading",
          label: "Chargement...",
          disabled: true,
        },
      ];

  return (
    <Dropdown
      menu={{
        items: menuItems,
        onClick: handleMenuClick,
      }}
      trigger={["click"]}
    >
      <Button className="user-dropdown-button" type="text">
        {user ? (
          <Avatar src={user.photoURL} icon={<UserOutlined />} />
        ) : (
          <Avatar icon={<UserOutlined />} />
        )}
      </Button>
    </Dropdown>
  );
};

export default UserDropdown;

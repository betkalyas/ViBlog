import React from 'react';
import { Layout } from 'antd';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import './PageLayout.css';

const { Header, Content, Footer } = Layout;

interface PageLayoutProps {
  children: React.ReactNode;
}

const PageLayout = ({ children }: PageLayoutProps) => {
  const location = useLocation();
  
  // Don't show the header in admin area since it's handled in AdminDashboard
  const showHeader = !location.pathname.startsWith('/admin');

  return (
    <Layout className="page-layout">
      {showHeader && (
        <Header className="page-header">
          <div className="header-container">
            <Navbar />
            <div className="logo">
              <a href="/">My Portfolio</a>
            </div>
            <div className="header-spacer"></div>
          </div>
        </Header>
      )}
      <Content className="page-content">
        {children}
      </Content>
      {showHeader && (
        <Footer className="page-footer">
          <div className="footer-container">
            Portfolio ©2025 Created by Me
          </div>
        </Footer>
      )}
    </Layout>
  );
};

export default PageLayout;
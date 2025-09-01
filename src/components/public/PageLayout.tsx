import React from 'react';
import { Layout } from 'antd';
import { useLocation } from 'react-router-dom';
import Navbar from '../reusable/Navbar';
import Footer from '../reusable/Footer';
import './PageLayout.css';

const { Header, Content } = Layout;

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
              <a href="/">ViBlog</a>
            </div>
            <div className="header-spacer"></div>
          </div>
        </Header>
      )}
      <Content className="page-content">
        {children}
      </Content>
      {showHeader && <Footer />}
    </Layout>
  );
};

export default PageLayout;
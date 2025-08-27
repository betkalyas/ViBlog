import { Layout } from 'antd';
import Navbar from './Navbar';
import './PageLayout.css';

const { Header, Content, Footer } = Layout;

interface PageLayoutProps {
  children: React.ReactNode;
}

const PageLayout = ({ children }: PageLayoutProps) => {
  return (
    <Layout className="page-layout">
      <Header className="page-header">
        <div className="header-container">
          <Navbar />
          <div className="logo">
            <a href="/">My Portfolio</a>
          </div>
          <div className="header-spacer"></div>
        </div>
      </Header>
      <Content className="page-content">
        {children}
      </Content>
      <Footer className="page-footer">
        <div className="footer-container">
          Portfolio ©2025 Created by Me
        </div>
      </Footer>
    </Layout>
  );
};

export default PageLayout;
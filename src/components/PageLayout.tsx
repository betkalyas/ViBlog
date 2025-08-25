import { Layout } from 'antd';
import './PageLayout.css';
import Navbar from './Navbar';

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
        </div>
      </Header>
      <Content className="page-content">
        {children}
      </Content>
      <Footer className="page-footer">
        <div className="footer-container">
          Portfolio ©2025 Created by Gemini
        </div>
      </Footer>
    </Layout>
  );
};

export default PageLayout;
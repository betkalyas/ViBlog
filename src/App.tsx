import { Layout } from 'antd';
import './App.css';
import About from './components/About';
import Blog from './components/Blog';
import EducationAndExperience from './components/EducationAndExperience';
import Landing from './components/Landing';
import Navbar from './components/Navbar';
import Projects from './components/Projects';

const { Header, Content, Footer } = Layout;

function App() {
  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="container">
          <Navbar />
        </div>
      </Header>
      <Content className="app-content">
        <div className="section">
          <Landing />
        </div>
        <div className="section">
          <div className="container">
            <About />
          </div>
        </div>
        <div className="section">
          <div className="container">
            <EducationAndExperience />
          </div>
        </div>
        <div className="section">
          <div className="container">
            <Projects />
          </div>
        </div>
        <div className="section">
          <div className="container">
            <Blog />
          </div>
        </div>
      </Content>
      <Footer className="app-footer">
        <div className="container">
          Portfolio ©2025 Created by Gemini
        </div>
      </Footer>
    </Layout>
  );
}

export default App;


import { Layout, Menu } from 'antd';
import './App.css';
import About from './components/About';
import Blog from './components/Blog';
import EducationAndExperience from './components/EducationAndExperience';
import Landing from './components/Landing';
import Projects from './components/Projects';

const { Header, Content, Footer } = Layout;

const menuItems = [
  { key: '1', label: 'Home' },
  { key: '2', label: 'About' },
  { key: '3', label: 'Education & Experience' },
  { key: '4', label: 'Projects' },
  { key: '5', label: 'Blog' },
];

function App() {
  return (
    <Layout>
      <Header>
        <div className="container">
          <Menu mode="horizontal" defaultSelectedKeys={['1']} items={menuItems} />
        </div>
      </Header>
      <Content>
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
      <Footer>
        <div className="container">
          Portfolio ©2025 Created by Gemini
        </div>
      </Footer>
    </Layout>
  );
}

export default App;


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
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']} items={menuItems} />
      </Header>
      <Content>
        <Landing />
        <About />
        <EducationAndExperience />
        <Projects />
        <Blog />
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Portfolio ©2025 Created by Gemini
      </Footer>
    </Layout>
  );
}

export default App;


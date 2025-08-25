import './App.css';
import About from './components/About';
import Blog from './components/Blog';
import EducationAndExperience from './components/EducationAndExperience';
import Landing from './components/Landing';
import PageLayout from './components/PageLayout';
import Projects from './components/Projects';

function App() {
  return (
    <PageLayout>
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
    </PageLayout>
  );
}

export default App;


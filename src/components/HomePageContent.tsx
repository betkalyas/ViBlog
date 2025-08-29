import { Row, Col } from 'antd';
import Landing from './Landing';
import About from './About';
import Experience from './Experience';
import Education from './Education';
import Projects from './Projects';
import Blog from './Blog';

const HomePageContent = () => {
  return (
    <>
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
          <Experience />
        </div>
      </div>
      <div className="section">
        <div className="container">
          <Education />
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
    </>
  );
};

export default HomePageContent;
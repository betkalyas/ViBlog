import Landing from "./landing/Landing";
import About from "./about/About";
import Experience from "./experience/Experience";
import Education from "./education/Education";
import Projects from "./projects/Projects";
import Blog from "./blog/Blog";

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

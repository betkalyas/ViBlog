import Landing from "./landing/Landing";
import About from "./about/About";
import Experience from "./experience/Experience";
import Education from "./education/Education";
import Projects from "./projects/Projects";
import Blog from "./blog/Blog";
import SectionNavigation from "../reusable/SectionNavigation";

const HomePageContent = () => {
  return (
    <>
      <SectionNavigation />
      <div className="section" id="landing">
        <Landing />
      </div>
      <div className="section" id="about">
        <div className="container">
          <About />
        </div>
      </div>
      <div className="section" id="experience">
        <div className="container">
          <Experience />
        </div>
      </div>
      <div className="section" id="education">
        <div className="container">
          <Education />
        </div>
      </div>
      <div className="section" id="projects">
        <div className="container">
          <Projects />
        </div>
      </div>
      <div className="section" id="blog">
        <div className="container">
          <Blog />
        </div>
      </div>
    </>
  );
};

export default HomePageContent;

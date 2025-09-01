
import LandingContent from './LandingContent';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-section">
      {/* Floating background elements for animation */}
      <div className="floating-element-1"></div>
      <div className="floating-element-2"></div>
      <div className="floating-element-3"></div>
      <LandingContent />
    </div>
  );
};

export default Landing;

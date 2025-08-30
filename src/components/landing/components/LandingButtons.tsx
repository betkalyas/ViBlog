import { Button } from 'antd';
import { Link } from 'react-router-dom';

const LandingButtons = ({ 
  primaryButtonText, 
  secondaryButtonText,
  handleLogin
}: { 
  primaryButtonText?: string; 
  secondaryButtonText?: string;
  handleLogin: () => void;
}) => {
  return (
    <div className="landing-buttons">
      <Link to="/projects">
        <Button type="primary" size="large" className="landing-button">
          {primaryButtonText || "Voir mes projets"}
        </Button>
      </Link>
      <Link to="/contact">
        <Button size="large" className="landing-button secondary">
          {secondaryButtonText || "Me contacter"}
        </Button>
      </Link>
      <Button size="large" className="landing-button" onClick={handleLogin}>
        Connexion Admin
      </Button>
    </div>
  );
};

export default LandingButtons;
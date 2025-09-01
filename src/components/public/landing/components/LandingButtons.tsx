import { Button } from 'antd';
import { Link } from 'react-router-dom';

const LandingButtons = ({ 
  primaryButtonText, 
  secondaryButtonText,
  handleLogin,
  showAdminButton = true
}: { 
  primaryButtonText?: string; 
  secondaryButtonText?: string;
  handleLogin: () => void;
  showAdminButton?: boolean;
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
      {showAdminButton && (
        <Button size="large" className="landing-button secondary" onClick={handleLogin}>
          Connexion Admin
        </Button>
      )}
    </div>
  );
};

export default LandingButtons;
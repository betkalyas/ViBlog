import { Menu } from 'antd';
import UserDropdown from './UserDropdown';
import './Navbar.css';

const menuItems = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'education', label: 'Education & Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'blog', label: 'Blog' },
];

const Navbar = () => {
  const handleMenuClick = (e: { key: string, domEvent: React.MouseEvent }) => {
    // Prevent default behavior which adds hash to URL
    e.domEvent.preventDefault();
    
    // If we're on the profile page, navigate back to home
    if (window.location.hash === '#/profile') {
      window.location.hash = '';
      // For home menu item, we're done
      if (e.key === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    
    // Map menu keys to section IDs (only for home view)
    const sectionMap: { [key: string]: string } = {
      'home': 'landing-section',
      'about': 'about-section',
      'education': 'education-section',
      'projects': 'projects-section',
      'blog': 'blog-section',
    };

    const targetId = sectionMap[e.key];
    if (targetId) {
      if (targetId === 'landing-section') {
        // For home, scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // For other sections, scroll to element
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <div className="navbar-container">
      <Menu 
        mode="horizontal" 
        defaultSelectedKeys={['home']} 
        items={menuItems} 
        className="navbar-menu"
        onClick={handleMenuClick}
      />
      <div className="navbar-user">
        <UserDropdown />
      </div>
    </div>
  );
};

export default Navbar;
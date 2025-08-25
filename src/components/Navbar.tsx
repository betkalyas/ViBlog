import { Menu } from 'antd';
import UserDropdown from './UserDropdown';
import './Navbar.css';

const menuItems = [
  { key: '1', label: 'Home' },
  { key: '2', label: 'About' },
  { key: '3', label: 'Education & Experience' },
  { key: '4', label: 'Projects' },
  { key: '5', label: 'Blog' },
];

const Navbar = () => {
  const handleMenuClick = (e: { key: string }) => {
    // Map menu keys to section IDs
    const sectionMap: { [key: string]: string } = {
      '1': 'landing-section',
      '2': 'about-section',
      '3': 'education-section',
      '4': 'projects-section',
      '5': 'blog-section',
    };

    const targetId = sectionMap[e.key];
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="navbar-container">
      <Menu 
        mode="horizontal" 
        defaultSelectedKeys={['1']} 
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
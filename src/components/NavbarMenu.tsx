import { Menu, Dropdown } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { MenuOutlined } from '@ant-design/icons';
import './NavbarMenu.css';

const menuItems = [
  { key: '/', label: 'Accueil' },
  { key: '/about', label: 'À propos' },
  { key: '/education', label: 'Éducation' },
  { key: '/experience', label: 'Expérience' },
  { key: '/projects', label: 'Projets' },
  { key: '/blog', label: 'Blog' },
  { key: '/contact', label: 'Contact' },
];

const NavbarMenu = () => {
  const location = useLocation();
  
  return (
    <div className="navbar-menu-container">
      <Dropdown 
        menu={{ 
          items: menuItems.map(item => ({
            key: item.key,
            label: <Link to={item.key}>{item.label}</Link>,
          }))
        }} 
        trigger={['click']} 
        placement="bottomLeft"
      >
        <MenuOutlined className="menu-icon" />
      </Dropdown>
    </div>
  );
};

export default NavbarMenu;
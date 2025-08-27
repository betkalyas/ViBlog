import { Menu, Dropdown } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { MenuOutlined } from '@ant-design/icons';
import './NavbarMenu.css';

const menuItems = [
  { key: '/', label: 'Home' },
  { key: '/about', label: 'About' },
  { key: '/education-experience', label: 'Education & Experience' },
  { key: '/projects', label: 'Projects' },
  { key: '/blog', label: 'Blog' },
  { key: '/contact', label: 'Contact' },
];

const NavbarMenu = () => {
  const location = useLocation();
  
  // Create the menu for the dropdown
  const menu = (
    <Menu
      selectedKeys={[location.pathname]}
      items={menuItems.map(item => ({
        key: item.key,
        label: <Link to={item.key}>{item.label}</Link>,
      }))}
    />
  );
  
  return (
    <div className="navbar-menu-container">
      <Dropdown menu={{ items: menuItems.map(item => ({
        key: item.key,
        label: <Link to={item.key}>{item.label}</Link>,
      })) }} trigger={['click']} placement="bottomLeft">
        <MenuOutlined className="menu-icon" />
      </Dropdown>
    </div>
  );
};

export default NavbarMenu;
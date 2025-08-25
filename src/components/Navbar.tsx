import { Menu } from 'antd';
import './Navbar.css';

const menuItems = [
  { key: '1', label: 'Home' },
  { key: '2', label: 'About' },
  { key: '3', label: 'Education & Experience' },
  { key: '4', label: 'Projects' },
  { key: '5', label: 'Blog' },
];

const Navbar = () => {
  return (
    <Menu 
      mode="horizontal" 
      defaultSelectedKeys={['1']} 
      items={menuItems} 
      className="navbar-menu"
    />
  );
};

export default Navbar;
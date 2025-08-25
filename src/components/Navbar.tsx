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
    <div className="navbar-container">
      <Menu 
        mode="horizontal" 
        defaultSelectedKeys={['1']} 
        items={menuItems} 
        className="navbar-menu"
      />
    </div>
  );
};

export default Navbar;
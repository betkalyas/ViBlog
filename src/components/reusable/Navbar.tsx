
import { useLocation } from 'react-router-dom';
import NavbarMenu from '../reusable/NavbarMenu';
import UserDropdown from './UserDropdown';
import ThemeToggle from '../reusable/ThemeToggle';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  
  // Don't show UserDropdown in admin area since it's handled in AdminDashboard
  const showUserDropdown = !location.pathname.startsWith('/admin');

  return (
    <div className="navbar-container">
      <NavbarMenu />
      <div className="header-spacer"></div>
      <ThemeToggle />
      {showUserDropdown && (
        <div className="navbar-user">
          <UserDropdown />
        </div>
      )}
    </div>
  );
};

export default Navbar;
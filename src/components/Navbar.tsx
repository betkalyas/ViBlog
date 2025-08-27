import NavbarMenu from './NavbarMenu';
import UserDropdown from './UserDropdown';
import './Navbar.css';

const Navbar = () => {
  return (
    <div className="navbar-container">
      <NavbarMenu />
      <div className="navbar-user">
        <UserDropdown />
      </div>
    </div>
  );
};

export default Navbar;
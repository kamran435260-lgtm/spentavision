import { NavLink } from "react-router-dom";
import '..//UI/Header.css'
import '..//..//App.css'
import logo from '../../assets/logo.jpg';

export const Header = () => {
  return (
    <>
      <header className="header-container">
        <div className="header-wrapper">
          <div className="logo">
            <NavLink to="/">
              <img src={logo} alt="logo" />
            </NavLink>
          </div>
          <nav className="nav-menu">
            <ul className="nav-list">
              <li className="nav-item">
                <NavLink exact to="/" activeClassName="active-link">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" activeClassName="active-link">
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/services" activeClassName="active-link">
                  Services
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" activeClassName="active-link">
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <h2 className="logo">TechServe</h2>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
};

export default Navbar;

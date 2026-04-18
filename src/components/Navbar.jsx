import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Sanvik</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projects</Link></li>  
        <li><Link to="/experience">Experience</Link></li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
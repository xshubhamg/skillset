import { Link } from "@tanstack/react-router";
import HeaderUser from "#/integrations/clerk/header-user";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="brand">
        <div className="mark" aria-hidden="true">
          <div className="glyph">
            <span className="node node-primary" />
            <span className="node node-secondary" />
            <span className="node node-tertiary" />
          </div>
        </div>
        <Link to="/">
          <span>Skillset</span>
        </Link>
      </div>
      <div className="actions">
        <HeaderUser />
      </div>
    </nav>
  );
};

export default Navbar;

import { Link } from "@tanstack/react-router";
import { SignInIcon } from "@phosphor-icons/react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="brand">
        <div className="mark">
          <div className="glyph" />
        </div>
        <Link to="/">
          <span>Skillset</span>
        </Link>
      </div>
      <div className="actions">
        <Link to="/sign-in" className="btn-primary">
          <SignInIcon size={24} />
          Sign in
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

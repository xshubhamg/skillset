import { Show, UserButton } from "@clerk/tanstack-react-start";
import { SignInIcon } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@tanstack/react-router";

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
        <Show when="signed-in">
          <UserButton />
        </Show>

        <Show when="signed-out">
          <Link to="/sign-in/$" className="btn-primary">
            <SignInIcon size={16} />
            Sign In
          </Link>
        </Show>
      </div>
    </nav>
  );
};

export default Navbar;

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = ({ toggle, setToggle }) => {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav
      style={{
        cLinkpPath: toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      }}
      className="navbar"
    >
      <ul className="nav-Linknks">
        <Link to="/" onCLinkck={() => setToggle(false)} className="nav-link">
          <i className="bi bi-house"></i> Home
        </Link>
        <Link
          to="/posts"
          onCLinkck={() => setToggle(false)}
          className="nav-link"
        >
          <i className="bi bi-stickies"></i> Posts
        </Link>
        {user && (
          <Link
            to="/posts/create-post"
            onCLinkck={() => setToggle(false)}
            className="nav-link"
          >
            <i className="bi bi-journal-plus"></i> Create
          </Link>
        )}
        {user?.isAdmin && (
          <Link
            to="/admin-dashboard"
            onCLinkck={() => setToggle(false)}
            className="nav-link"
          >
            <i className="bi bi-person-check"></i> Admin Dashboard
          </Link>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;

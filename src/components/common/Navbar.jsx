import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ margin: "10px", color: "#fff" }}>Home</Link>
      <Link to="/events/upcoming" style={{ margin: "10px", color: "#fff" }}>Upcoming</Link>
      <Link to="/events/previous" style={{ margin: "10px", color: "#fff" }}>Previous</Link>
      <Link to="/activities" style={{ margin: "10px", color: "#fff" }}>Activities</Link>
      <Link to="/partners" style={{ margin: "10px", color: "#fff" }}>Partners</Link>
      <Link to="/admin/login" style={{ margin: "10px", color: "#fff" }}>Admin</Link>
    </nav>
  );
};

export default Navbar;
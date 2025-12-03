
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/filmes">Filmes</Link> |{" "}
      <Link to="/sobre">Sobre</Link> |{" "}
      <Link to="/login">Login</Link>
    </nav>
  );
}
export default Navbar;

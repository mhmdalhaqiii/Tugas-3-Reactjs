import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="py-3 mb-4 border-bottom">
      <div className="container d-flex flex-wrap align-items-center justify-content-between">
        <NavLink to="/" className="d-inline-flex align-items-center text-decoration-none">
          <i className="fa-solid fa-book fa-2xl" style={{ color: "#74C0FC" }}></i>
          <span className="ms-2 fs-4 fw-bold">TokoBuku</span>
        </NavLink>

        <ul className="nav">
          <li className="nav-item">
            <NavLink end to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink end to="/book" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Book
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/team" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Team
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Contact
            </NavLink>
          </li>
        </ul>

        <div className="text-end">
          <button className="btn btn-outline-primary me-2">Login</button>
          <button className="btn btn-primary">Register</button>
        </div>
      </div>
    </header>
  );
}

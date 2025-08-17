import { NavLink, Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";
import { useContext } from "react";

export default function Navbarr() {
  let navigate = useNavigate();
  let { setUserLogin } = useContext(UserContext);
  let token = localStorage.getItem("token");
  function logout() {
    localStorage.removeItem("token");
    setUserLogin("");
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light  bg-light fixed-top z-3  ">
      <div className="container-fluid d-flex align-center justify-content-around ">
        {token ? (
          <ul className="navbar-nav ">
            <Link className="navbar-brand" to="#">
              Ecommerce
            </Link>
            <li className="nav-item">
              <NavLink className="nav-link" aria-current="page" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/categories">
                Categories
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                Products
              </NavLink>
            </li>
            <li className="nav-item ">
              <NavLink className="nav-link dropdown-toggle" to="/brands">
                Brands
              </NavLink>
            </li>
          </ul>
        ) : (
          <div></div>
        )}

        <ul className="navbar-nav ">
          {!token ? (
            <>
              <li>
                <NavLink className="nav-link" to="/login">
                  login
                </NavLink>
              </li>
              <li>
                <NavLink className="nav-link" to="/register">
                  Register
                </NavLink>
              </li>
            </>
          ) : (
            <li>
              <button className="btn btn-danger" onClick={logout}>
                logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

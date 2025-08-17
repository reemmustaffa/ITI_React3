import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Brands() {
  return (
    <>
      <div className="btn-group" role="group" aria-label="Basic example">
        <button type="button" className="btn btn-danger">
          <Link className="nav-link" to="/brands/">
            Mobile
          </Link>
        </button>

        <button type="button" className="btn btn-primary">
          <Link className="nav-link" to="/brands/laptops">
            Laptops
          </Link>
        </button>

        <button type="button" className="btn btn-info">
          <Link className="nav-link" to="/brands/electronics">
            Electronics
          </Link>
        </button>
      </div>

      <div>
        <Outlet />
      </div>
    </>
  );
}

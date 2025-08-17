import { Nav, Navbar } from "react-bootstrap";
import Footer from "../Footer/Footer";

import Navbarr from "../Navbarr/Navbarr";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <Navbarr />
      <div className="container">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

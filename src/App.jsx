import "./App.css";
import Categories from "./Components/Categories/Categories";
import Products from "./Components/Products/Products";
import Brands from "./Components/Brands/Brands";
import Home from "./Components/Home/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import NotFound from "./Components/NotFound/NotFound";
import Mobiles from "./Components/Mobiles/Mobiles";
import Laptops from "./Components/Laptops/Laptops";
import Elctronics from "./Components/Elctronics/Elctronics";
import ProductDetails from "./Components/ProductDetails/ProductDetails";
import ProductContextProvider from "./Context/ProductContext";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import toast, { Toaster } from "react-hot-toast";
import UserContextProvider from "./Context/UserContext";
import ProtectedItem from "./Components/ProtectedItem/ProtectedItem";
import Spinner from "./Components/Spinner/Spinner";

let routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedItem>
            <Home />
          </ProtectedItem>
        ),
      },
      {
        path: "/brands",
        element: (
          <ProtectedItem>
            <Brands />
          </ProtectedItem>
        ),
        children: [
          {
            index: true,
            element: (
              <ProtectedItem>
                <Mobiles />
              </ProtectedItem>
            ),
          },
          {
            path: "laptops",
            element: (
              <ProtectedItem>
                <Laptops />
              </ProtectedItem>
            ),
          },
          {
            path: "electronics",
            element: (
              <ProtectedItem>
                <Elctronics />
              </ProtectedItem>
            ),
          },
        ],
      },
      {
        path: "/categories",
        element: (
          <ProtectedItem>
            <Categories />
          </ProtectedItem>
        ),
      },
      {
        path: "/products",
        element: (
          <ProtectedItem>
            <Products />
          </ProtectedItem>
        ),
      },
      {
        path: "/productdetails/:userId",
        element: (
          <ProtectedItem>
            <ProductDetails />
          </ProtectedItem>
        ),
      },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <ProductContextProvider>
      <UserContextProvider>
        <Toaster />
        <RouterProvider router={routes} />
      </UserContextProvider>
    </ProductContextProvider>
  );
}

export default App;

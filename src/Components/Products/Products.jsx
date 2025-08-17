// import axios from "axios";
// port { Link, NavLink } from "react-router-dom";
import { use, useContext, useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { ProductContext } from "../../Context/ProductContext";
import Spinner from "../Spinner/Spinner";

export default function Products() {
  let { getAllProducts, products, deleteProduct, loading } =
    useContext(ProductContext);

  useEffect(() => {
    getAllProducts();
  }, []);

  if (loading) {
    return <Spinner />;
  }
  return (
    <>
      <div className="container-fluid mt-5">
        <div className="row">
          {products.map((product) => (
            <div className="col-4" key={product.id}>
              <Link
                to={`/productdetails/${product.id}`}
                className="text-decoration-none "
              >
                <div className="card mb-3 w-100" style={{ width: "18rem" }}>
                  <img src={product.image} className="card-img-top w-full" />
                  <div className="card-body">
                    <h5 className="card-title text-decoration-none">
                      {product.name}
                    </h5>
                    <p className="card-text">{product.cuisine}</p>
                  </div>
                  <button
                    className="button bg-danger rounded"
                    onClick={(e) => {
                      //   e.stopPropagation();
                      e.preventDefault();
                      deleteProduct(product.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

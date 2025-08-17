import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  let { userId } = useParams();
  const [product, setProduct] = useState([]);

  async function getOneProduct(id) {
    let { data } = await axios.get(`https://dummyjson.com/recipes/${id}`);
    console.log(data);
    setProduct(data);
  }
  useEffect(() => {
    getOneProduct(userId);
  }, [userId]);
  return (
    <>
      <div className="card mb-3" style={{ width: "18rem" }}>
        <img src={product.image} className="card-img-top" />
        <div className="card-body">
          <h5 className="card-title text-decoration-none">{product.name}</h5>
          <p className="card-text">{product.cuisine}</p>
        </div>
      </div>
    </>
  );
}

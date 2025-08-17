import axios from "axios";
import { createContext, useState } from "react";

export let ProductContext = createContext();
export default function ProductContextProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getAllProducts() {
    try {
      setLoading(true);
      let response = await axios.get("https://dummyjson.com/recipes");
      console.log(response.data.recipes);
      setProducts(response.data.recipes);

      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  }

  async function deleteProduct(id) {
    let response = await axios.delete(`https://dummyjson.com/recipes/${id}`);
    // console.log(response);
    setProducts(products.filter((product) => product.id !== id));
  }
  return (
    <>
      <ProductContext.Provider
        value={{
          products,
          setProducts,
          getAllProducts,
          deleteProduct,
          loading,
        }}
      >
        {" "}
        {children}{" "}
      </ProductContext.Provider>
    </>
  );
}

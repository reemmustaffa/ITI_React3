import { useState } from "react";
export default function Categories() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Electronics", price: 545 },
    { id: 2, name: "Books", price: 150 },
    { id: 3, name: "Clothing", price: 300 },
    { id: 4, name: "Home Appliances", price: 1200 },
    { id: 5, name: "Sports", price: 450 },
    { id: 6, name: "Toys", price: 200 },
  ]);

  return (
    <>
      <div className="container">
        <div className="row mb-5 ">
          {categories.map((category) => (
            <div className="col-4" key={category.id}>
              <div className="border border-2 border-dark mb-2">
                <h2 className="text-danger">{category.id}</h2>
                <p className="text-primary">{category.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

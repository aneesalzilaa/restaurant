import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../assets/css/product.css';
import { getProducts } from "../services/Product/Product"; 
import { getCategory } from '../services/Category/Category';

const Product = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState(null); 
  const navigate = useNavigate(); 

  const [products, setProducts] = useState([]); 
  const [categories, setCategories] = useState([]); 

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.categoryId === Number(selectedCategory));

  const sortedProducts = sortOrder
    ? [...filteredProducts].sort((a, b) =>
        sortOrder === "asc" ? a.price - b.price : b.price - a.price
      )
    : filteredProducts;

  const goToDetails = (id) => {
    navigate(`/product/${id}`);
  };  

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const fetchedProducts = await getProducts();
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const fetchedCategories = await getCategory();
        setCategories(fetchedCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="shop-page">
      <aside className="shop-sidebar">
        <h3>Filter by Category</h3>
        <ul>
          <li
            className={selectedCategory === "All" ? "active" : ""}
            onClick={() => setSelectedCategory("All")}
          >
            All
          </li>
          {categories
            .sort((a, b) => a.id - b.id)
            .map((cat) => (
              <li
                key={cat.id}
                className={selectedCategory === cat.id ? "active" : ""}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </li>
          ))}
        </ul>

        <h3>Sort by Price</h3>
        <ul>
          <li onClick={() => setSortOrder("asc")}>Lowest to Highest</li>
          <li onClick={() => setSortOrder("desc")}>Highest to Lowest</li>
        </ul>
      </aside>

      <main className="shop-products-container">
        {sortedProducts && sortedProducts.length > 0 ? (
          sortedProducts.map((product) => (
            <div key={product.id} className="shop-item-card">
              <div
                className="shop-item-image"
                onClick={() => goToDetails(product.id)}
              >
                <img src={product.img} alt={product.name} />
              </div>

              <div className="shop-item-info">
                <h4
                  className="shop-item-title"
                  onClick={() => goToDetails(product.id)}
                >
                  {product.name}
                </h4>
                <p className="shop-item-price">${product.price.toFixed(2)}</p>
                <button
                  className="shop-item-button"
                  onClick={() => goToDetails(product.id)}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </main>
    </div>
  );
};

export default Product;

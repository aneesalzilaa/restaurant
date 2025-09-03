import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/css/categoryPage.css";
import { getCategoryProducts } from "../services/Category/Category";
import { useCart } from "../context/context"; // ✅ استخدم الـ hook

const CategoryPageMain = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ✅ استخدم الـ hook مباشرة

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const filteredProducts = await getCategoryProducts(id); // id كنص
      setProducts(filteredProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, [id]);

  if (loading) return <p>Loading products...</p>;
  if (!products || products.length === 0) return <p>No products found in this category.</p>;

  return (
    <div className="category-page-container">
      <h2 className="category-title">Products in this Category</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div
              className="product-image"
              onClick={() => navigate(`/product/${product.id}`)}
              style={{ cursor: "pointer" }}
            >
              <img src={product.img} alt={product.name} />
            </div>
            <h4
              className="product-name"
              onClick={() => navigate(`/product/${product.id}`)}
              style={{ cursor: "pointer" }}
            >
              {product.name}
            </h4>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <button
              className="add-to-cart-button"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPageMain;

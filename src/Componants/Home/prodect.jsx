import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "../../assets/css/products.css";
import { getProducts } from "../../services/Product/Product";

const Products = ({ handleAddToCart = () => {} }) => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5); // عدد المنتجات المعروضة مبدئياً

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const getData = await getProducts();
        setProducts(getData);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProducts();
  }, []);

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 5); // زيادة 5 منتجات عند الضغط
  };

  return (
    <section className="products-section">
      <p className="subtitle">Crispy, Every Bite Taste</p>
      <h2 className="title">Popular Fast Foods</h2>

      <div className="products-grid">
        {products.slice(0, visibleCount).map((item) => (
          <ProductCard
            key={item.id}
            img={item.img}
            title={item.name}
            oldPrice={item.old_price}
            newPrice={item.price}
            discount={item.discount}
            productId={item.id}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      {visibleCount < products.length && (
        <button className="view-more" onClick={handleViewMore}>
          View More
        </button>
      )}
    </section>
  );
};

export default Products;

// src/Pages/ProductDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/css/productDetails.css";
import Tabs from "./../UI/Tap/taps";
import Tab from "../UI/Tap/tap";
import ProductComments from "../Componants/ProductComments";
import { useCart } from "../context/context";
import { getProductById, getProducts } from "../services/Product/Product";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductAndSimilar = async () => {
      try {
        const fetchedProduct = await getProductById(id);
        setProduct(fetchedProduct);

        const allProducts = await getProducts();
        const similar = allProducts.filter(
          (p) => p.categoryId === fetchedProduct.categoryId && p.id !== fetchedProduct.id
        );
        setSimilarProducts(similar);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductAndSimilar();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (!product) return <h2>Product not found!</h2>;

  const handleAddToCart = () => {
    addToCart(product); // ✅ التوست يشتغل من داخل context
  };

  return (
    <div className="product-details-page-modern">
      <button className="back-btn" onClick={() => navigate(-1)}>⬅ Back</button>

      <div className="product-details-container-modern">
        <div className="image-section-modern">
          <img src={product.img} alt={product.name} />
        </div>

        <div className="info-section-modern">
          <h2 className="product-name">{product.name}</h2>
          <p className="product-category">{product.category}</p>
          <p className="product-price">${product.price.toFixed(2)}</p>
          <p className="description">{product.description}</p>

          <div className="quantity-control-modern">
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>

          <button className="order-btn-modern" onClick={handleAddToCart}>
            Add to Cart (${(product.price * quantity).toFixed(2)})
          </button>
        </div>
      </div>

      <Tabs defaultTab={1}>
        <Tab title="Similar Products">
          <div className="similar-products-modern">
            <div className="similar-products-grid-modern">
              {similarProducts.map((p) => (
                <div
                  key={p.id}
                  className="similar-product-card-modern"
                  onClick={() => navigate(`/product/${p.id}`)}
                >
                  <img src={p.img} alt={p.name} />
                  <h4>{p.name}</h4>
                  <p>${p.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </Tab>

        <Tab title="Comments">
          <ProductComments />
        </Tab>
      </Tabs>
    </div>
  );
};

export default ProductDetails;

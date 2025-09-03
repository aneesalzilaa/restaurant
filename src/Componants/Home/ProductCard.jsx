import React, { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa"; 
import { useNavigate } from "react-router-dom";
import "../../assets/css/products.css";
import { useCart } from "../../context/context"; 

const ProductCard = ({ img, title, oldPrice, newPrice, discount, productId }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const navigate = useNavigate();
  const { addToCart } = useCart(); 

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const goToDetails = () => {
    navigate(`/product/${productId}`);
  };

  // ✅ إضافة المنتج للسلة
  const handleAddToCart = () => {
    addToCart({
      id: productId,
      name: title,
      price: newPrice,
      img: img,
    }, 1);
  };

  return (
    <div className="product-card">
      <div className="fav-icon" onClick={toggleFavorite}>
        {isFavorite ? <FaHeart className="heart active" /> : <FaRegHeart className="heart" />}
      </div>

      <img 
        src={img} 
        alt={title} 
        className="product-img" 
        onClick={goToDetails} 
        style={{cursor:'pointer'}}
      />
      
      <div className="product-info">
        
        <div className="prices">
          <span className="new-price">${newPrice}</span>
        </div>
        
        <h3 className="product-title" onClick={goToDetails} style={{cursor:'pointer'}}>
          {title}
        </h3>

        <button 
          className="add-to-cart"
          onClick={handleAddToCart} // ✅ تعديل هنا
        >
           Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

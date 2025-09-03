// src/Pages/Cart.jsx
import React, { useEffect, useState } from "react";
import "../assets/css/cart.css";
import Modal from "../UI/Model/model";
import LocationPageModal from "../Componants/Location";
import Login from "../Componants/Auth/login";
import { useCart } from "../context/context";
import { getAddons } from "../services/addons/addons";
import { Apporder } from "../services/order/order";
import { toast } from "react-toastify";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const [addedExtras, setAddedExtras] = useState([]);
  const [addons, setaddons] = useState([]);

  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isUserInfoOpen, setIsUserInfoOpen] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // تعديل الكمية
  const handleQuantityChange = (id, delta, isExtra = false) => {
    if (isExtra) {
      setAddedExtras(prev =>
        prev.map(item =>
          item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        )
      );
    } else {
      updateQuantity(id, delta);
    }
  };

  // إزالة عنصر
  const handleRemove = (id, isExtra = false) => {
    if (isExtra) {
      setAddedExtras(prev => prev.filter(item => item.id !== id));
    } else {
      removeFromCart(id);
    }
  };

  // إضافة Extras
  const addExtraToCart = (extra) => {
    if (!addedExtras.find(e => e.id === extra.id)) {
      setAddedExtras(prev => [...prev, { ...extra, quantity: 1, selectedForItemId: null }]);
    }
  };

  // السعر الكلي
  const totalPrice =
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) +
    addedExtras.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // متابعة بعد اختيار الموقع
  const handleLocationNext = () => {
    if (!selectedLocation) {
      toast.error("من فضلك اختر موقعك أولاً.", { autoClose: 2500 });
      return;
    }
    setIsLocationOpen(false);
    setIsUserInfoOpen(true);
  };

  // تأكيد الطلب مع إرسال الإضافات كسجلات منفصلة
  const handleConfirmOrder = async () => {
    if (!formData.email || !formData.password) {
      toast.error("Please login first!", { autoClose: 2500 });
      return;
    }

    const orderData = {
      user: {
        email: formData.email,
        password: formData.password,
      },
      location: selectedLocation,
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        categoryId: item.categoryId,
        price: item.price,
        quantity: item.quantity
      })),
      totalPrice: totalPrice,
      status: "confirmed",
      createdAt: new Date().toISOString()
    };

    try {
      const response = await Apporder(orderData);

      for (let extra of addedExtras) {
        const extraData = {
          orderId: response.id,
          itemId: extra.selectedForItemId || extra.id,
          name: extra.name,
          price: extra.price,
          quantity: extra.quantity,
          createdAt: new Date().toISOString()
        };
        await Apporder(extraData);
      }

      toast.success("تم تأكيد الطلب مع الإضافات بنجاح ✅", { autoClose: 3000 });
      setIsUserInfoOpen(false);
    } catch (err) {
      console.error("Error placing order:", err);
      toast.error("حدث خطأ أثناء تأكيد الطلب ❌", { autoClose: 3000 });
    }
  };

  // جلب الإضافات
  useEffect(() => {
    const fetchAddons = async () => {
      try {
        const newData = await getAddons();
        setaddons(newData);
      } catch (err) {
        console.error("Error fetching addons:", err);
        toast.error("فشل تحميل الإضافات", { autoClose: 2500 });
      }
    };
    fetchAddons();
  }, []);

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart</h2>

      {/* منتجات السلة */}
      <div className="cart-items">
        {[...cartItems, ...addedExtras].map(item => (
          <div key={item.id} className="cart-item">
            {item.img && <img src={item.img} alt={item.name || item.title} />}
            <div className="item-details">
              <h4>{item.name || item.title}</h4>
              <p>${item.price.toFixed(2)}</p>
              <div className="quantity-control">
                <button onClick={() => handleQuantityChange(item.id, -1, addedExtras.includes(item))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, 1, addedExtras.includes(item))}>+</button>
              </div>
            </div>
            <button className="remove-btn" onClick={() => handleRemove(item.id, addedExtras.includes(item))}>×</button>
          </div>
        ))}
      </div>

      {/* إضافات Extras */}
      <div className="complete-meal">
        <h3>Complete Your Meal</h3>
        <div className="extras-grid">
          {addons.map(extra => (
            <div
              key={extra.id}
              className="extra-card"
              onClick={() => addExtraToCart(extra)}
            >
              {extra.img && <img src={extra.img} alt={extra.name} className="extra-img" />}
              <h4>{extra.name}</h4>
              <p>${extra.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* المجموع */}
      <div className="cart-summary">
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <button className="checkout-btn" onClick={() => setIsLocationOpen(true)}>Proceed to Checkout</button>
      </div>

      {/* مودال الموقع */}
      <Modal isOpen={isLocationOpen} onClose={() => setIsLocationOpen(false)} title="Select Your Location on the Map">
        <LocationPageModal onNext={(location) => { setSelectedLocation(location); handleLocationNext(); }} />
      </Modal>

      {/* مودال تسجيل الدخول */}
      <Modal isOpen={isUserInfoOpen} onClose={() => setIsUserInfoOpen(false)}>
        <Login
          onLogin={(userData) => {
            setFormData(userData);
            handleConfirmOrder();
          }}
        />
      </Modal>
    </div>
  );
};

export default Cart;

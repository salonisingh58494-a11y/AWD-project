import React, { useState, useEffect } from "react";
import "./Checkout.css";

const Checkout = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [cartItems, setCartItems] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Quotes & images
  const quotes = [
    {
      text: "“The greatest threat to our planet is the belief that someone else will save it.”",
      author: "– Robert Swan",
      image: "https://images.pexels.com/photos/11534117/pexels-photo-11534117.jpeg",
    },
    {
      text: "“To plant a garden is to believe in tomorrow.”",
      author: "– Audrey Hepburn",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS99FiRBQxkKiQrnPiN9nRP7pj-_fOre6LZKQ&s",
    },
    {
      text: "“Look deep into nature, and then you will understand everything better.”",
      author: "– Albert Einstein",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsoP3ZFvcNilo-QHRrI6kN7eilIt5vN7mABw&s",
    },
  ];

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  // Auto change quote/image every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const total = cartItems.reduce((sum, i) => sum + i.price, 0);
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
      items: cartItems,
      total,
      payment: "COD",
      date: new Date().toLocaleString(),
    });

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    setCartItems([]);
    setOrderPlaced(true);
  };

  const handleBackToShop = () => {
    window.location.href = "/"; // change this to your shop page path
  };

  if (orderPlaced) {
    return (
      <div className="confirmation-box">
        <h2>🎉 Thank you for shopping with Paryavaran!</h2>
        <p>
          Dear <strong>{formData.name || "Customer"}</strong>, your order has
          been placed successfully.
        </p>
        <p>🌿 Keep growing green!</p>
        <button onClick={handleBackToShop} className="back-btn">
          Back to Shop
        </button>
      </div>
    );
  }

  const currentQuote = quotes[quoteIndex];

  return (
    <div className="checkout-wrapper">
      <h1>Checkout</h1>

      <div className="checkout-content">
        {/* Left Section - Billing & Payment */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Billing Details</h2>
          <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
          <input type="text" name="address" placeholder="Full Address" onChange={handleChange} required />
          <div className="row">
            <input type="text" name="city" placeholder="City" onChange={handleChange} required />
            <input type="text" name="zip" placeholder="ZIP Code" onChange={handleChange} required />
          </div>

          <h2>Payment Details</h2>
          <input type="text" name="cardNumber" placeholder="Card Number" onChange={handleChange} required />
          <div className="row">
            <input type="text" name="expiry" placeholder="MM/YY" onChange={handleChange} required />
            <input type="text" name="cvv" placeholder="CVV" onChange={handleChange} required />
          </div>

          <button type="submit" className="checkout-btn">
            Place Order
          </button>

          <button type="button" className="back-btn" onClick={handleBackToShop}>
            ← Back to Shop
          </button>
        </form>

        {/* Right Section - Eco Quote & Image with transition */}
        <div className="eco-quote fade">
          <img src={currentQuote.image} alt="Nature" />
          <blockquote>{currentQuote.text}</blockquote>
          <p className="author">{currentQuote.author}</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

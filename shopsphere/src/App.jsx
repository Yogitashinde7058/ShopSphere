import { useState } from "react";
import "./App.css";

function App() {

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [sort, setSort] = useState("default");
  const [showCart, setShowCart] = useState(false);
  const [notification, setNotification] = useState("");

  // Product Data

  const products = [
    {
      id: 1,
      name: "Premium Casual T-Shirt",
      category: "Men",
      price: 599,
      oldPrice: 899,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
      badge: "BESTSELLER"
    },
    {
      id: 2,
      name: "Classic Running Shoes",
      category: "Shoes",
      price: 1499,
      oldPrice: 1999,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      badge: "POPULAR"
    },
    {
      id: 3,
      name: "Luxury Women's Handbag",
      category: "Accessories",
      price: 1299,
      oldPrice: 1799,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
      badge: "TRENDING"
    },
    {
      id: 4,
      name: "Modern Women's Outfit",
      category: "Women",
      price: 999,
      oldPrice: 1499,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
      badge: "NEW"
    },
    {
      id: 5,
      name: "Stylish Sneakers",
      category: "Shoes",
      price: 1899,
      oldPrice: 2499,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
      badge: "HOT"
    },
    {
      id: 6,
      name: "Premium Sunglasses",
      category: "Accessories",
      price: 799,
      oldPrice: 1199,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
      badge: "SALE"
    },
    {
      id: 7,
      name: "Men's Fashion Jacket",
      category: "Men",
      price: 1599,
      oldPrice: 2199,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
      badge: "TRENDING"
    },
    {
      id: 8,
      name: "Elegant Women's Bag",
      category: "Women",
      price: 1199,
      oldPrice: 1699,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
      badge: "POPULAR"
    }
  ];

  // Search and Filter

  let filteredProducts = products.filter((product) => {

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;

  });

  // Sorting

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Add to Cart

  const addToCart = (product) => {

    setCart((previousCart) => {

      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];

    });

    showMessage("Product added to cart!");
  };

  // Remove From Cart

  const removeFromCart = (id) => {

    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );

  };

  // Quantity Update

  const updateQuantity = (id, value) => {

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + value) }
          : item
      )
    );

  };

  // Wishlist

  const toggleWishlist = (id) => {

    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

  };

  // Notification

  const showMessage = (message) => {

    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2000);

  };

  // Cart Calculation

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  // Checkout

  const checkout = () => {

    if (cart.length === 0) {
      showMessage("Your cart is empty!");
      return;
    }

    alert("Order placed successfully! Thank you for shopping with ShopSphere.");

    setCart([]);
    setShowCart(false);

  };

  return (

    <div className="app">

      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">
          Shop<span>Sphere.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">

          <button
            className="wishlist-nav"
            onClick={() => {
              setCategory("All");
              setSearch("");
              document.getElementById("products").scrollIntoView();
            }}
          >
            ♡ Wishlist ({wishlist.length})
          </button>

          <button
            className="cart-button"
            onClick={() => setShowCart(true)}
          >
            🛒 Cart ({cartCount})
          </button>

        </div>

      </nav>

      {/* Notification */}

      {notification && (
        <div className="notification">
          ✓ {notification}
        </div>
      )}

      {/* Hero Section */}

      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-tag">
            ✨ NEW SEASON COLLECTION 2026
          </span>

          <h1>
            Discover Your
            <br />
            <span>Perfect Style.</span>
          </h1>

          <p>
            Explore the latest fashion trends.
            Find your style and make every moment special.
          </p>

          <a href="#products" className="shop-btn">
            Explore Collection →
          </a>

          <div className="hero-stats">

            <div>
              <h3>500+</h3>
              <span>Products</span>
            </div>

            <div>
              <h3>10K+</h3>
              <span>Customers</span>
            </div>

            <div>
              <h3>4.9★</h3>
              <span>Rating</span>
            </div>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Fashion Collection"
          />

          <div className="floating-card">
            <span>🔥 Trending Now</span>
            <h3>Up to 40% OFF</h3>
          </div>

        </div>

      </section>

      {/* Categories */}

      <section className="categories" id="categories">

        <h2>Shop By Category</h2>

        <p>Explore our exclusive collections</p>

        <div className="category-list">

          {["All", "Men", "Women", "Shoes", "Accessories"].map((item) => (

            <button
              key={item}
              className={category === item ? "active-category" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>

          ))}

        </div>

      </section>

      {/* Products */}

      <section className="products" id="products">

        <div className="section-heading">

          <div>
            <span className="small-heading">OUR COLLECTION</span>
            <h2>Featured Products</h2>
            <p>Handpicked products just for you.</p>
          </div>

          <div className="product-controls">

            <input
              type="text"
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

          </div>

        </div>

        <div className="product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <div className="product-card" key={product.id}>

                <div className="product-image">

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <span className="product-badge">
                    {product.badge}
                  </span>

                  <button
                    className={`heart-btn ${
                      wishlist.includes(product.id) ? "liked" : ""
                    }`}
                    onClick={() => toggleWishlist(product.id)}
                  >
                    {wishlist.includes(product.id) ? "♥" : "♡"}
                  </button>

                </div>

                <div className="product-info">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="rating">
                    ★★★★★ <span>{product.rating}</span>
                  </div>

                  <div className="price-row">

                    <div>
                      <span className="price">
                        ₹{product.price}
                      </span>

                      <del>₹{product.oldPrice}</del>
                    </div>

                    <button
                      className="add-btn"
                      onClick={() => addToCart(product)}
                    >
                      + Add
                    </button>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="no-products">
              <h2>😕 No Products Found</h2>
              <p>Try searching for something else.</p>
            </div>

          )}

        </div>

      </section>

      {/* Offer Banner */}

      <section className="offer-section">

        <div>
          <span>LIMITED TIME OFFER</span>
          <h2>Upgrade Your Style</h2>
          <p>Get up to 40% off on selected collections.</p>
          <a href="#products">Shop Now →</a>
        </div>

        <div className="offer-icon">🛍️</div>

      </section>

      {/* About */}

      <section className="about" id="about">

        <h2>Why Shop With Us?</h2>

        <div className="service-grid">

          <div>
            <span>🚚</span>
            <h3>Free Delivery</h3>
            <p>Free shipping on selected orders.</p>
          </div>

          <div>
            <span>🔒</span>
            <h3>Secure Shopping</h3>
            <p>Your shopping experience matters.</p>
          </div>

          <div>
            <span>↩️</span>
            <h3>Easy Returns</h3>
            <p>Simple and convenient returns.</p>
          </div>

          <div>
            <span>💬</span>
            <h3>Customer Support</h3>
            <p>We are here to help you.</p>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer>

        <h2>Shop<span>Sphere.</span></h2>

        <p>
          Your style, your choice. Shop smarter with ShopSphere.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#about">About</a>
        </div>

        <p className="copyright">
          © 2026 ShopSphere. All Rights Reserved.
        </p>

      </footer>

      {/* Cart Sidebar */}

      {showCart && (

        <div
          className="cart-overlay"
          onClick={() => setShowCart(false)}
        >

          <div
            className="cart-sidebar"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="cart-header">

              <h2>Shopping Cart ({cartCount})</h2>

              <button onClick={() => setShowCart(false)}>
                ✕
              </button>

            </div>

            {cart.length === 0 ? (

              <div className="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet.</p>

                <button onClick={() => setShowCart(false)}>
                  Continue Shopping
                </button>
              </div>

            ) : (

              <>

                <div className="cart-items">

                  {cart.map((item) => (

                    <div className="cart-item" key={item.id}>

                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">

                        <h4>{item.name}</h4>

                        <p>₹{item.price}</p>

                        <div className="quantity">

                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>

                        </div>

                      </div>

                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        🗑
                      </button>

                    </div>

                  ))}

                </div>

                <div className="cart-footer">

                  <div className="total-price">
                    <span>Total Amount</span>
                    <h2>₹{totalPrice.toLocaleString("en-IN")}</h2>
                  </div>

                  <button
                    className="checkout-btn"
                    onClick={checkout}
                  >
                    Proceed to Checkout →
                  </button>

                </div>

              </>

            )}

          </div>

        </div>

      )}

    </div>

  );

}

export default App;
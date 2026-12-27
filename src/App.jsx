import React, { useMemo, useState } from "react";
import { ShoppingBag, Search, Plus, Minus, X, Menu, Phone, MessageCircle, Leaf, Heart, ArrowRight, Trash2 } from "lucide-react";
import { products } from "./products";
import logo from "./assets/papad_logo.jpeg";
import banner from "./assets/brand-banner.webp";

// Change this number to the WhatsApp number that should receive orders.
// Use country code + number, without +, spaces or dashes. India = 91.
const WHATSAPP_NUMBER = "918975738160";

const categories = ["All Products", "Papad", "Snacks", "Powders", "Oils"];

function money(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function App() {
  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", pincode: "" });

  const visibleProducts = useMemo(() => products.filter((p) => {
    const matchesCategory = category === "All Products" || p.category === category;
    const matchesSearch = `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...current, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  }

  function changeQty(id, delta) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter((item) => item.qty > 0));
  }

  function placeOrder(event) {
    event.preventDefault();
    if (!cart.length) return;
    const lines = cart.map((item) => `• ${item.name} (${item.weight}) x ${item.qty} = ${money(item.price * item.qty)}`).join("\n");
    const message = `Hello The Papad Kitchen! I would like to place an order:\n\n${lines}\n\nTotal: ${money(total)}\n\nCustomer: ${customer.name}\nPhone: ${customer.phone}\nDelivery address: ${customer.address}\nPincode: ${customer.pincode}\n\nPlease confirm availability and delivery charges.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="site-shell">
      <div className="top-strip">Homemade with love • Traditional taste, natural quality</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="The Papad Kitchen home">
          <span className="brand-logo"><img src={logo} alt="The Papad Kitchen logo" /></span>
          <span className="brand-text"><small>Homemade with love</small><strong>The Papad Kitchen</strong><em>Traditional taste • Natural quality</em></span>
        </a>
        <nav className={mobileMenu ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#products" onClick={() => setMobileMenu(false)}>Our Products</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>About Us</a>
          <a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="Open cart">
            <ShoppingBag size={19} /><span>Cart</span><b>{cartCount}</b>
          </button>
          <button className="menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Menu /></button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow"><Leaf size={15} /> HOMEMADE • FRESH • TRADITIONAL</span>
            <h1>A little taste of <em>home</em> in every bite.</h1>
            <p>Discover homemade papad, crunchy chakli and traditional kitchen favourites, lovingly prepared for your family.</p>
            <a className="primary-button" href="#products">Explore Products <ArrowRight size={17} /></a>
            <div className="hero-points"><span><Heart size={15} /> Made with care</span><span><Leaf size={15} /> Traditional goodness</span></div>
          </div>
          <div className="hero-art">
            <img src={banner} alt="The Papad Kitchen homemade product range" />
            <div className="hero-stamp">Homemade<br /><b>with love</b> ♥</div>
          </div>
        </section>

        <section className="benefits">
          <div><span>🌿</span><p><b>Homemade goodness</b><small>Prepared with care</small></p></div>
          <div><span>🥣</span><p><b>Traditional recipes</b><small>Familiar Indian flavours</small></p></div>
          <div><span>📦</span><p><b>Easy ordering</b><small>Order from your home</small></p></div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div><span className="eyebrow">FROM OUR KITCHEN TO YOURS</span><h2>Our homemade favourites</h2><p>Choose your favourites and add them to your basket.</p></div>
            <div className="search-box"><Search size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></div>
          </div>
          <div className="category-row">
            {categories.map((item) => <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-visual visual-${product.category.toLowerCase()}`}>
                  {product.image
                    ? <img className="product-image" src={product.image} alt={product.name} />
                    : <span className="product-emoji">{product.emoji}</span>}
                  <span className="homemade-tag">Homemade</span>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category} · {product.weight}</span>
                  <h3>{product.name}</h3><p>{product.description}</p>
                  <div className="product-bottom"><strong>{money(product.price)}</strong><button onClick={() => addToCart(product)}><Plus size={16} /> Add</button></div>
                </div>
              </article>
            ))}
            {visibleProducts.length === 0 && <div className="empty-results">No products found. Try another search.</div>}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark">♥</div>
          <div><span className="eyebrow">A WARM WELCOME FROM OUR KITCHEN</span><h2>Homemade, just the way you love it.</h2><p>At The Papad Kitchen, we celebrate the flavours of home. From crispy papad to crunchy chakli and everyday kitchen essentials, our goal is to bring traditional goodness to your table.</p></div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-brand"><img src={logo} alt="" /><div><h3>The Papad Kitchen</h3><p>Homemade goodness in every bite.</p></div></div>
        <div className="footer-contact"><b>Contact & Orders</b><a href="tel:8975738160"><Phone size={16} /> 8975738160</a><a href="tel:6302130733"><Phone size={16} /> 6302130733</a><a href="tel:9146822567"><Phone size={16} /> 9146822567</a></div>
        <div className="copyright">© {new Date().getFullYear()} The Papad Kitchen. Made with love.</div>
      </footer>

      {cartOpen && <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setCartOpen(false)}>
        <aside className="drawer">
          <div className="drawer-head"><div><span className="eyebrow">YOUR BASKET</span><h2>Shopping cart ({cartCount})</h2></div><button className="icon-button" onClick={() => setCartOpen(false)}><X /></button></div>
          {cart.length === 0 ? <div className="cart-empty"><ShoppingBag size={38} /><h3>Your basket is empty</h3><p>Add some homemade favourites to get started.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div> :
            <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><div className="mini-product">{item.emoji}</div><div className="cart-item-details"><b>{item.name}</b><small>{item.weight} · {money(item.price)}</small><div className="quantity"><button onClick={() => changeQty(item.id, -1)}><Minus size={14} /></button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)}><Plus size={14} /></button></div></div><strong>{money(item.price * item.qty)}</strong><button className="remove-button" onClick={() => changeQty(item.id, -item.qty)} aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button></div>)}</div>
              <div className="cart-total"><span>Subtotal</span><strong>{money(total)}</strong></div><p className="delivery-note">Delivery charges, if any, will be confirmed on WhatsApp.</p><button className="primary-button full-button" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>Continue to checkout <ArrowRight size={17} /></button></>}
        </aside>
      </div>}

      {checkoutOpen && <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setCheckoutOpen(false)}>
        <section className="checkout-modal">
          <div className="drawer-head"><div><span className="eyebrow">ALMOST THERE</span><h2>Delivery details</h2></div><button className="icon-button" onClick={() => setCheckoutOpen(false)}><X /></button></div>
          <p className="checkout-intro">Enter your details. Your order will be sent to us on WhatsApp for confirmation.</p>
          <form onSubmit={placeOrder}>
            <label>Full name<input required value={customer.name} onChange={(e) => setCustomer({...customer, name: e.target.value})} placeholder="Your name" /></label>
            <label>Mobile number<input required type="tel" pattern="[0-9+\-\s]{10,15}" value={customer.phone} onChange={(e) => setCustomer({...customer, phone: e.target.value})} placeholder="Your phone number" /></label>
            <label>Delivery address<textarea required value={customer.address} onChange={(e) => setCustomer({...customer, address: e.target.value})} placeholder="House number, street, area, city" rows="3" /></label>
            <label>PIN code<input required inputMode="numeric" pattern="[0-9]{6}" value={customer.pincode} onChange={(e) => setCustomer({...customer, pincode: e.target.value})} placeholder="6-digit PIN code" /></label>
            <div className="checkout-total"><span>Order total</span><b>{money(total)}</b></div>
            <button className="whatsapp-button" type="submit"><MessageCircle size={19} /> Place order on WhatsApp</button>
          </form>
        </section>
      </div>}
      <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>
    </div>
  );
}

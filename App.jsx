import { useState } from "react";

const PRODUCTS = [
  {
    id: 1,
    name: "Posture Pro Corrector",
    category: "Bien-être",
    price: 44.99,
    originalPrice: 89.99,
    image: "https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_SL1500_.jpg",
    fallback: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    description: "Corrige ta posture en 30 jours. Parfait pour les gamers et télétravailleurs.",
    badge: "🔥 Best Seller US",
    rating: 4.8,
    reviews: 2341,
  },
  {
    id: 2,
    name: "LED Face Therapy Mask",
    category: "Bien-être",
    price: 119.99,
    originalPrice: 199.99,
    image: "https://m.media-amazon.com/images/I/61ZqP8PQWIL._AC_SL1500_.jpg",
    fallback: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80",
    description: "Thérapie lumière rouge cliniquement prouvée. Peau parfaite en 4 semaines.",
    badge: "⚡ Trending TikTok",
    rating: 4.7,
    reviews: 1876,
  },
  {
    id: 3,
    name: "ProBlend Portable Blender",
    category: "Bien-être",
    price: 34.99,
    originalPrice: 59.99,
    image: "https://m.media-amazon.com/images/I/61TBIGbhJCL._AC_SL1500_.jpg",
    fallback: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&q=80",
    description: "Smoothies en 30 secondes, partout. Recharge USB-C, 6 lames en acier.",
    badge: "✅ Top Rated",
    rating: 4.9,
    reviews: 3210,
  },
  {
    id: 4,
    name: "RGB Gaming Headset X7",
    category: "Gaming",
    price: 59.99,
    originalPrice: 99.99,
    image: "https://m.media-amazon.com/images/I/71pxDlHJFkL._AC_SL1500_.jpg",
    fallback: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80",
    description: "Son surround 7.1, micro antibruit, RGB personnalisable. Compatible PC/PS/Xbox.",
    badge: "🎮 Gaming Pick",
    rating: 4.6,
    reviews: 987,
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    category: "Gaming",
    price: 79.99,
    originalPrice: 129.99,
    image: "https://m.media-amazon.com/images/I/71YiMDMxHDL._AC_SL1500_.jpg",
    fallback: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80",
    description: "Switches tactiles ultra-précis, rétroéclairage RGB, anti-ghosting 100%.",
    badge: "🏆 Pro Choice",
    rating: 4.8,
    reviews: 1543,
  },
  {
    id: 6,
    name: "Oversized Urban Hoodie",
    category: "Mode",
    price: 49.99,
    originalPrice: 79.99,
    image: "https://m.media-amazon.com/images/I/61MmlZzEywL._AC_SL1500_.jpg",
    fallback: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    description: "Coton premium 400g, coupe oversized streetwear. Unisexe, S à XXL.",
    badge: "🌍 Ship Worldwide",
    rating: 4.7,
    reviews: 2109,
  },
];

const CATEGORIES = ["Tous", "Gaming", "Bien-être", "Mode"];

function ProductImage({ src, fallback, alt, style }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      style={style}
      onError={() => setImgSrc(fallback)}
    />
  );
}

export default function NexDrop() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(null);
  const [orderComplete, setOrderComplete] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", card: "", expiry: "", cvv: "" });

  const filtered = selectedCategory === "Tous" ? PRODUCTS : PRODUCTS.filter(p => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setSelectedProduct(null);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const handleOrder = (e) => {
    e.preventDefault();
    setOrderComplete(true);
    setCart([]);
    setTimeout(() => { setOrderComplete(false); setCheckoutStep(null); setCartOpen(false); }, 4000);
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#0a0a0f", minHeight: "100vh", color: "#f0f0f5" }}>

      {/* NAVBAR */}
      <nav style={{ background: "rgba(10,10,20,0.95)", borderBottom: "1px solid #1e1e2e", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #6c63ff, #00d4ff)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16 }}>N</div>
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.5px" }}>Nex<span style={{ color: "#6c63ff" }}>Drop</span></span>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setSelectedCategory(c)} style={{ background: selectedCategory === c ? "linear-gradient(135deg, #6c63ff, #00d4ff)" : "transparent", border: selectedCategory === c ? "none" : "1px solid #2a2a3e", color: "#f0f0f5", padding: "6px 14px", borderRadius: 20, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
              {c}
            </button>
          ))}
        </div>
        <button onClick={() => setCartOpen(true)} style={{ background: "linear-gradient(135deg, #6c63ff, #00d4ff)", border: "none", color: "#fff", padding: "8px 18px", borderRadius: 20, cursor: "pointer", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
          🛒 <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 10, padding: "1px 7px", fontSize: 12 }}>{cartCount}</span>
        </button>
      </nav>

      {/* HERO */}
      <div style={{ textAlign: "center", padding: "64px 24px 48px", background: "radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.15) 0%, transparent 70%)" }}>
        <div style={{ display: "inline-block", background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.3)", borderRadius: 20, padding: "4px 16px", fontSize: 12, fontWeight: 600, color: "#a89fff", marginBottom: 16, letterSpacing: 1 }}>
          🌍 LIVRAISON MONDIALE · PAIEMENT SÉCURISÉ
        </div>
        <h1 style={{ fontSize: 52, fontWeight: 900, margin: "0 0 16px", letterSpacing: "-2px", lineHeight: 1.1 }}>
          Les produits qui<br /><span style={{ background: "linear-gradient(135deg, #6c63ff, #00d4ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>cartonnent aux US</span>
        </h1>
        <p style={{ color: "#8888aa", fontSize: 18, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>
          Sélectionnés pour toi. Livrés directement. Zéro stock, zéro prise de tête.
        </p>
      </div>

      {/* PRODUCTS GRID */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
        {filtered.map(product => (
          <div key={product.id} onClick={() => setSelectedProduct(product)}
            style={{ background: "#12121e", border: "1px solid #1e1e2e", borderRadius: 16, overflow: "hidden", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "#6c63ff"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "#1e1e2e"; }}>
            <div style={{ position: "relative", height: 220, overflow: "hidden", background: "#1a1a2e" }}>
              <ProductImage src={product.image} fallback={product.fallback} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(10,10,20,0.85)", backdropFilter: "blur(8px)", borderRadius: 20, padding: "4px 12px", fontSize: 11, fontWeight: 700, color: "#f0f0f5", border: "1px solid rgba(108,99,255,0.3)" }}>
                {product.badge}
              </div>
              <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(10,10,20,0.85)", backdropFilter: "blur(8px)", borderRadius: 20, padding: "4px 10px", fontSize: 11, color: "#8888aa", border: "1px solid #1e1e2e" }}>
                {product.category}
              </div>
            </div>
            <div style={{ padding: 20 }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700 }}>{product.name}</h3>
              <p style={{ color: "#8888aa", fontSize: 13, margin: "0 0 16px", lineHeight: 1.5 }}>{product.description}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <span style={{ fontSize: 22, fontWeight: 800, color: "#00d4ff" }}>${product.price}</span>
                  <span style={{ fontSize: 13, color: "#555566", textDecoration: "line-through", marginLeft: 8 }}>${product.originalPrice}</span>
                </div>
                <div style={{ fontSize: 12, color: "#8888aa" }}>⭐ {product.rating} ({product.reviews.toLocaleString()})</div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); addToCart(product); }} style={{ width: "100%", marginTop: 14, background: "linear-gradient(135deg, #6c63ff, #00d4ff)", border: "none", color: "#fff", padding: "12px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
                Ajouter au panier
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div onClick={() => setSelectedProduct(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#12121e", border: "1px solid #2a2a3e", borderRadius: 20, maxWidth: 600, width: "100%", overflow: "hidden" }}>
            <div style={{ height: 280, background: "#1a1a2e", overflow: "hidden" }}>
              <ProductImage src={selectedProduct.image} fallback={selectedProduct.fallback} alt={selectedProduct.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>{selectedProduct.name}</h2>
                <span style={{ background: "rgba(108,99,255,0.15)", color: "#a89fff", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{selectedProduct.category}</span>
              </div>
              <p style={{ color: "#8888aa", lineHeight: 1.6, marginBottom: 20 }}>{selectedProduct.description}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                <span style={{ fontSize: 32, fontWeight: 900, color: "#00d4ff" }}>${selectedProduct.price}</span>
                <span style={{ fontSize: 16, color: "#555566", textDecoration: "line-through" }}>${selectedProduct.originalPrice}</span>
                <span style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                  -{Math.round((1 - selectedProduct.price / selectedProduct.originalPrice) * 100)}%
                </span>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => addToCart(selectedProduct)} style={{ flex: 1, background: "linear-gradient(135deg, #6c63ff, #00d4ff)", border: "none", color: "#fff", padding: "14px", borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 15 }}>
                  🛒 Ajouter au panier
                </button>
                <button onClick={() => setSelectedProduct(null)} style={{ background: "#1e1e2e", border: "1px solid #2a2a3e", color: "#8888aa", padding: "14px 20px", borderRadius: 12, cursor: "pointer", fontWeight: 600 }}>✕</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 300 }}>
          <div onClick={() => setCartOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 420, background: "#0f0f1a", borderLeft: "1px solid #1e1e2e", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid #1e1e2e", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>Mon Panier {cartCount > 0 && <span style={{ color: "#6c63ff" }}>({cartCount})</span>}</h2>
              <button onClick={() => setCartOpen(false)} style={{ background: "#1e1e2e", border: "none", color: "#8888aa", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>

            {orderComplete ? (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, textAlign: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
                <h3 style={{ color: "#00d4ff", fontSize: 24, fontWeight: 800, margin: "0 0 12px" }}>Commande confirmée !</h3>
                <p style={{ color: "#8888aa", lineHeight: 1.6 }}>Tu vas recevoir un email de confirmation. Livraison sous 7-14 jours.</p>
              </div>
            ) : checkoutStep === "checkout" ? (
              <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
                <h3 style={{ margin: "0 0 20px", fontWeight: 700 }}>Informations de livraison</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { key: "name", label: "Nom complet", placeholder: "John Doe" },
                    { key: "email", label: "Email", placeholder: "john@email.com" },
                    { key: "address", label: "Adresse complète", placeholder: "123 Main St, New York..." },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 12, color: "#8888aa", fontWeight: 600, display: "block", marginBottom: 6 }}>{f.label}</label>
                      <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} style={{ width: "100%", background: "#12121e", border: "1px solid #2a2a3e", borderRadius: 10, padding: "10px 14px", color: "#f0f0f5", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <div style={{ background: "#12121e", border: "1px solid #2a2a3e", borderRadius: 12, padding: 16, marginTop: 8 }}>
                    <div style={{ fontSize: 12, color: "#6c63ff", fontWeight: 700, marginBottom: 12 }}>🔒 Paiement sécurisé via Stripe</div>
                    {[
                      { key: "card", label: "Numéro de carte", placeholder: "4242 4242 4242 4242" },
                      { key: "expiry", label: "Expiration", placeholder: "MM/AA" },
                      { key: "cvv", label: "CVV", placeholder: "123" },
                    ].map(f => (
                      <div key={f.key} style={{ marginBottom: 10 }}>
                        <label style={{ fontSize: 12, color: "#8888aa", fontWeight: 600, display: "block", marginBottom: 6 }}>{f.label}</label>
                        <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} style={{ width: "100%", background: "#0a0a0f", border: "1px solid #2a2a3e", borderRadius: 8, padding: "10px 14px", color: "#f0f0f5", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 20, padding: 16, background: "#12121e", borderRadius: 12, border: "1px solid #1e1e2e" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 800 }}>
                    <span>Total</span>
                    <span style={{ color: "#00d4ff" }}>${total.toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={handleOrder} style={{ width: "100%", marginTop: 16, background: "linear-gradient(135deg, #6c63ff, #00d4ff)", border: "none", color: "#fff", padding: "16px", borderRadius: 12, cursor: "pointer", fontWeight: 800, fontSize: 16 }}>
                  Confirmer la commande →
                </button>
                <button onClick={() => setCheckoutStep(null)} style={{ width: "100%", marginTop: 8, background: "transparent", border: "1px solid #2a2a3e", color: "#8888aa", padding: "12px", borderRadius: 12, cursor: "pointer", fontWeight: 600 }}>
                  ← Retour au panier
                </button>
              </div>
            ) : (
              <>
                <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
                  {cart.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "60px 20px", color: "#555566" }}>
                      <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
                      <p>Ton panier est vide</p>
                    </div>
                  ) : cart.map(item => (
                    <div key={item.id} style={{ display: "flex", gap: 14, marginBottom: 16, background: "#12121e", borderRadius: 12, padding: 14, border: "1px solid #1e1e2e" }}>
                      <div style={{ width: 70, height: 70, borderRadius: 8, overflow: "hidden", background: "#1a1a2e", flexShrink: 0 }}>
                        <ProductImage src={item.image} fallback={item.fallback} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{item.name}</div>
                        <div style={{ color: "#00d4ff", fontWeight: 800, marginBottom: 8 }}>${item.price}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <button onClick={() => updateQty(item.id, -1)} style={{ background: "#1e1e2e", border: "none", color: "#f0f0f5", width: 26, height: 26, borderRadius: 6, cursor: "pointer", fontWeight: 700 }}>−</button>
                          <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} style={{ background: "#1e1e2e", border: "none", color: "#f0f0f5", width: 26, height: 26, borderRadius: 6, cursor: "pointer", fontWeight: 700 }}>+</button>
                          <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: "auto", background: "transparent", border: "none", color: "#555566", cursor: "pointer", fontSize: 16 }}>🗑</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {cart.length > 0 && (
                  <div style={{ padding: 24, borderTop: "1px solid #1e1e2e" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 20, fontWeight: 800 }}>
                      <span>Total</span>
                      <span style={{ color: "#00d4ff" }}>${total.toFixed(2)}</span>
                    </div>
                    <button onClick={() => setCheckoutStep("checkout")} style={{ width: "100%", background: "linear-gradient(135deg, #6c63ff, #00d4ff)", border: "none", color: "#fff", padding: "16px", borderRadius: 12, cursor: "pointer", fontWeight: 800, fontSize: 16 }}>
                      Commander maintenant →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid #1e1e2e", padding: "32px 24px", textAlign: "center", color: "#555566", fontSize: 13 }}>
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>Nex<span style={{ color: "#6c63ff" }}>Drop</span></div>
        <p style={{ margin: "0 0 8px" }}>Livraison mondiale · Paiement sécurisé Stripe · Support 24/7</p>
        <p style={{ margin: 0 }}>© 2026 NexDrop. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

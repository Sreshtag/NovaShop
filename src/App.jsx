
import { useState, useEffect } from 'react';
import { products } from './data/products';
import { trackEvent } from './analytics/ga4';

function App() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);

  // Read the visitor's previous consent choice
  const [consentChoice, setConsentChoice] = useState(
    () => localStorage.getItem('novaShopAnalyticsConsent')
  );

  // Send the consent choice to GTM
  useEffect(() => {
    if (consentChoice === null) return;

    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: 'nova_consent_update',
      analytics_storage: consentChoice
    });
  }, [consentChoice]);

  function handleConsent(choice) {
    localStorage.setItem('novaShopAnalyticsConsent', choice);
    setConsentChoice(choice);
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  function search(value) {
    setQuery(value);

    if (value.trim()) {
      trackEvent('search', {
        search_term: value.trim()
      });
    }
  }

  function viewProduct(product) {
    trackEvent('view_item', {
      currency: 'USD',
      value: product.price,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: 1
      }]
    });
  }

  function addToCart(product) {
    setCart((current) => [...current, product]);

    trackEvent('add_to_cart', {
      currency: 'USD',
      value: product.price,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: 1
      }]
    });
  }

  function beginCheckout() {
    if (!cart.length) return;

    const value = cart.reduce((sum, item) => sum + item.price, 0);

    trackEvent('begin_checkout', {
      currency: 'USD',
      value,
      items: cart.map((item) => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        price: item.price,
        quantity: 1
      }))
    });

    alert('Checkout event sent. We will connect this to a real checkout flow later.');
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <div className="logo">NOVASHOP</div>
          <div className="subtitle">GA4 Engagement Lab</div>
        </div>

        <div className="cart">
          Cart <span>{cart.length}</span>
        </div>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">ENGAGEMENT DATA LAB</p>
            <h1>Shop. Interact. Track.</h1>
            <p>
              This storefront is intentionally simple. The goal is to generate
              realistic customer engagement events for GA4 and, later, Salesforce Data Cloud.
            </p>
          </div>
        </section>

        <section className="toolbar">
          <input
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder="Search products..."
          />
          <button onClick={beginCheckout}>
            Begin Checkout ({cart.length})
          </button>
        </section>

        <section className="products">
          {filteredProducts.map((product) => (
            <article className="card" key={product.id}>
              <div className="product-image">{product.category}</div>
              <div className="card-content">
                <p className="category">{product.category}</p>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <div className="bottom">
                  <strong>${product.price.toFixed(2)}</strong>
                  <div>
                    <button
                      className="secondary"
                      onClick={() => viewProduct(product)}
                    >
                      View
                    </button>
                    <button onClick={() => addToCart(product)}>
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer>
        <span>NovaShop</span>
        <span>GA4 integration learning project</span>
      </footer>

      {consentChoice === null && (
        <div className="consent-banner">
          <div className="consent-content">
            <h3>Your privacy matters</h3>
            <p>
              We'd like to use analytics cookies to understand how visitors
              interact with NovaShop and improve your shopping experience.
              You can accept or reject analytics tracking.
            </p>
          </div>

          <div className="consent-actions">
            <button onClick={() => handleConsent('granted')}>
              Accept Analytics
            </button>
            <button
              className="secondary"
              onClick={() => handleConsent('denied')}
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
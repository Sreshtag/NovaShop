
import { useState, useEffect } from 'react';
import { products } from './data/products';
import { trackEvent } from './analytics/ga4';

function App() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [salesforceEvents, setSalesforceEvents] = useState([]);

  // Read the visitor's previous consent choice
  const [consentChoice, setConsentChoice] = useState(
    () => localStorage.getItem('novaShopAnalyticsConsent')
  );

  // Send consent choice to GTM
  useEffect(() => {
    if (consentChoice === null) return;

    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: 'nova_consent_update',
      analytics_storage: consentChoice
    });
  }, [consentChoice]);

  // Listen for Salesforce Web SDK events
  useEffect(() => {
    function handleSalesforceEvent(event) {
    const actionEvent = event.detail?.actionEvent;
    const interaction = actionEvent?.interaction;

    const eventName = interaction?.name || 'Salesforce interaction';

    const eventSource = interaction?.['gtm.uniqueEventId']
        ? 'GA4 / GTM'
        : 'Salesforce Web SDK';

    setSalesforceEvents((current) => [
        {
            id: Date.now() + Math.random(),
            name: eventName,
            source: eventSource,
            time: new Date().toLocaleTimeString()
        },
        ...current
    ].slice(0, 10));
}

    document.addEventListener(
      'interactions:onEventSend',
      handleSalesforceEvent
    );


    return () => {
      document.removeEventListener(
        'interactions:onEventSend',
        handleSalesforceEvent
      );
    };
  }, []);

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

    const value = cart.reduce(
      (sum, item) => sum + item.price,
      0
    );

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

    alert(
      'Checkout event sent. We will connect this to a real checkout flow later.'
    );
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
              realistic customer engagement events for GA4 and Salesforce Data Cloud.
            </p>
          </div>
        </section>

        {/* Salesforce Data Cloud Event Monitor */}
        <section className="event-monitor">
          <div className="monitor-header">
            <div>
              <p className="eyebrow">SALESFORCE INTEGRATION</p>
              <h2>Data Cloud Event Monitor</h2>
            </div>

            <span className="monitor-status">SDK Events</span>
          </div>

          {salesforceEvents.length === 0 ? (
            <p className="empty-events">
              No Salesforce events detected yet.
              Start interacting with NovaShop!
            </p>
          ) : (
            <div className="event-list">
              {salesforceEvents.map((item) => (
                <div className="event-row" key={item.id}>
                  <div className="event-check">✓</div>

                  <div className="event-info">
                    <strong>{item.name}</strong>
                    <strong>{item.source}</strong>
                    <strong>{item.time}</strong>
                    <span>
                      Salesforce Event API request dispatched
                    </span>
                  </div>

                  <time>{item.time}</time>
                </div>
              ))}
            </div>
          )}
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
              <div className="product-image">
                {product.category}
              </div>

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
        <span>GA4 + Salesforce Data Cloud Integration Lab</span>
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

// GA4 integration layer.
// We will configure the Google tag and event tracking here together.
// Keeping analytics separate from the UI makes the integration easier to study.

export function trackEvent(eventName, parameters = {}) {
  if (typeof window.gtag !== 'function') {
    console.log('[GA4 not configured]', eventName, parameters);
    return;
  }

  window.gtag('event', eventName, parameters);
}

export function trackPageView(pagePath, pageTitle) {
  trackEvent('page_view', {
    page_location: window.location.href,
    page_path: pagePath,
    page_title: pageTitle
  });
}
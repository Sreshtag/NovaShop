
export function trackEvent(eventName, parameters = {}) {
  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    ...parameters,
    event: eventName
  });
}

export function trackPageView(pagePath, pageTitle) {
  trackEvent('page_view', {
    page_location: window.location.href,
    page_path: pagePath,
    page_title: pageTitle
  });
}

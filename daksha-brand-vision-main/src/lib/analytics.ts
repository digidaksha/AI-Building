
// Google Analytics and Meta Pixel setup

// Initialize Google Analytics
export const initGoogleAnalytics = (measurementId: string) => {
  // Add Google Analytics script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  // Initialize GA
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]) {
    window.dataLayer.push(args);
  }
  gtag('js', new Date());
  gtag('config', measurementId);

  console.log('Google Analytics initialized with ID:', measurementId);
};

// Initialize Meta Pixel
export const initMetaPixel = (pixelId: string) => {
  // Add Meta Pixel script and initialize
  const fbq = function() {
    // @ts-ignore - fbq may not exist until script loads
    (window.fbq?.callMethod ? 
      // @ts-ignore
      window.fbq.callMethod.apply(window.fbq, arguments) : 
      // @ts-ignore
      window.fbq.queue.push(arguments));
  };
  
  // Initialize fbq if not already initialized
  if (!window.fbq) {
    window.fbq = fbq;
    window.fbq.queue = [];
    window.fbq.version = '2.0';
    window.fbq.loaded = true;
  }
  
  // Load Facebook pixel script
  const t = document.createElement('script');
  t.async = true;
  t.src = 'https://connect.facebook.net/en_US/fbevents.js';
  const s = document.getElementsByTagName('script')[0];
  s.parentNode?.insertBefore(t, s);
  
  // Initialize pixel with ID
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
  
  console.log('Meta Pixel initialized with ID:', pixelId);
};

// Track page view
export const trackPageView = (path: string) => {
  // Google Analytics
  if (window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path
    });
  }
  
  // Meta Pixel
  if (window.fbq) {
    window.fbq('track', 'PageView');
  }
};

// Track form submission
export const trackFormSubmission = (formName: string) => {
  // Google Analytics
  if (window.gtag) {
    window.gtag('event', 'form_submission', {
      form_name: formName
    });
  }
  
  // Meta Pixel
  if (window.fbq) {
    window.fbq('track', 'SubmitApplication');
  }
};

// Declare global window interface
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq: any;
    _fbq?: any;
  }
}

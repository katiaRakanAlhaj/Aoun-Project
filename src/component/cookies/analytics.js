const MEASUREMENT_ID = "G-H9LL0X2ZP0";

// Only count visits to the real website, not localhost or test copies
const LIVE_HOSTS = ["marnas.om", "www.marnas.om"];

let started = false;

// Call this only after the visitor accepts cookies
export const startAnalytics = () => {
  if (started || !LIVE_HOSTS.includes(window.location.hostname)) return;
  started = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

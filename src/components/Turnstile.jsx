import { useEffect, useRef } from 'react';

let sdk;
function loadSdk() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!sdk) sdk = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => reject(new Error('Security check unavailable'));
    document.head.append(script);
  });
  return sdk;
}

export default function Turnstile({ onToken, resetKey }) {
  const container = useRef(null);
  useEffect(() => {
    let disposed = false; let widget; let api;
    // Public widget key, also available to local Vite servers without .env files.
    const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY || '0x4AAAAAAG3iMu1snLuq5cLq';
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (!sitekey) { onToken('', 'Security check is unavailable. Please email Allen directly.'); return; }
      loadSdk().then(turnstile => {
        api = turnstile;
        // loadSdk resolves on the async script's load event. ready() rejects
        // async/defer scripts, so rendering directly here is intentional.
        if (disposed) return;
        widget = api.render(container.current, { sitekey, action: 'contact', theme: document.documentElement.dataset.theme || 'dark', size: 'compact', callback: token => onToken(token, ''), 'expired-callback': () => onToken('', 'Security check expired. Please complete it again.'), 'error-callback': code => onToken('', `Security check could not load (code ${code}). Please try again later or email Allen directly.`) });
      }).catch(() => onToken('', 'Security check could not load. Please email Allen directly.'));
    }, { rootMargin: '200px' });
    observer.observe(container.current);
    return () => { disposed = true; observer.disconnect(); if (widget !== undefined) api?.remove(widget); };
  }, [onToken, resetKey]);
  return <div ref={container} className="turnstile-check" aria-label="Security verification" />;
}

import { useEffect, useState } from 'react';
import logo from '../assets/new/Logo.png';

const MINIMUM_DISPLAY_TIME = 900;
const FADE_DURATION = 350;

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const startedAt = Date.now();
    let hideTimer;
    let removeTimer;

    const finishLoading = () => {
      const remainingTime = Math.max(0, MINIMUM_DISPLAY_TIME - (Date.now() - startedAt));

      hideTimer = window.setTimeout(() => {
        setIsLeaving(true);
        removeTimer = window.setTimeout(() => setIsVisible(false), FADE_DURATION);
      }, remainingTime);
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      window.addEventListener('load', finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener('load', finishLoading);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`site-preloader${isLeaving ? ' site-preloader--leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Hotel Matoshree"
    >
      <div className="site-preloader__content">
        <img className="site-preloader__logo" src={logo} alt="Hotel Matoshree" />
        <p className="site-preloader__tagline">हॉटेल धाराशिवचे मातोश्री</p>
        <div className="site-preloader__line" aria-hidden="true">
          <span />
        </div>
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}

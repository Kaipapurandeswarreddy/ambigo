const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=in.ambigo.user';


function StoreBadgeGoogle() {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="ambigo-store-badge"
      aria-label="Get it on Google Play"
    >
      <svg className="ambigo-store-badge__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5 3.321c0-1.077 1.186-1.722 2.088-1.082l12.753 9.038c.813.576.813 1.87 0 2.446L7.088 22.76C6.186 23.401 5 22.755 5 21.679V3.321z"
        />
      </svg>
      <span className="ambigo-store-badge__text">
        <span className="ambigo-store-badge__eyebrow">GET IT ON</span>
        <span className="ambigo-store-badge__name">Google Play</span>
      </span>
    </a>
  );
}

const PreFooterCta = () => {
  return (
    <section className="ambigo-prefooter-cta" aria-labelledby="prefooter-cta-title">
      <div className="ambigo-prefooter-cta__wash" aria-hidden="true" />
      <div className="ambigo-prefooter-cta__glow ambigo-prefooter-cta__glow--left" aria-hidden="true" />
      <div className="ambigo-prefooter-cta__glow ambigo-prefooter-cta__glow--right" aria-hidden="true" />

      <span className="ambigo-prefooter-cta__plus ambigo-prefooter-cta__plus--1" aria-hidden="true">
        +
      </span>
      <span className="ambigo-prefooter-cta__plus ambigo-prefooter-cta__plus--2" aria-hidden="true">
        +
      </span>
      <span className="ambigo-prefooter-cta__shape ambigo-prefooter-cta__shape--dot" aria-hidden="true" />
      <span className="ambigo-prefooter-cta__shape ambigo-prefooter-cta__shape--ring" aria-hidden="true" />

      <div className="ambigo-prefooter-cta__inner">
        <figure className="ambigo-prefooter-cta__art ambigo-prefooter-cta__art--left">
          <img
            src="/Ambulance-pana.svg"
            alt=""
            width={750}
            height={500}
            className="ambigo-prefooter-cta__illustration"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="ambigo-prefooter-cta__content">
          <h2 id="prefooter-cta-title" className="ambigo-prefooter-cta__title">
            India&apos;s First On-Demand Ambulance App
          </h2>
          <p className="ambigo-prefooter-cta__lead">
            Book emergency transport and connect with hospitals — fast, reliable care when it
            matters most.
          </p>

          <div className="ambigo-prefooter-cta__stores">
            <StoreBadgeGoogle />
          </div>
        </div>

        <figure className="ambigo-prefooter-cta__art ambigo-prefooter-cta__art--right">
          <img
            src="/Doctor-pana.svg"
            alt=""
            width={750}
            height={500}
            className="ambigo-prefooter-cta__illustration"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
};

export default PreFooterCta;

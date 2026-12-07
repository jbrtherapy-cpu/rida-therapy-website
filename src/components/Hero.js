import React from 'react';

function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" /> COUNSELLING IN PERSON &amp; ONLINE</p>
          <h1 id="hero-heading">Individual and couples counselling in Oldham and Manchester</h1>
          <p className="hero-intro">A space to talk through what’s been difficult, on your own or as a couple. If you’d like to bring your faith into counselling, I offer an Islamic perspective. People of all faiths and backgrounds are welcome.</p>
          <div className="hero-actions">
            <a href="#contact" className="cta-button">Request a free 15-minute consultation</a>
            <a href="#services" className="text-link">Explore counselling <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <svg viewBox="0 0 440 490" fill="none" focusable="false">
            <defs>
              <linearGradient id="arch-fill" x1="44" x2="402" y1="65" y2="480" gradientUnits="userSpaceOnUse">
                <stop stopColor="#dce2c6" /><stop offset="1" stopColor="#819c7d" />
              </linearGradient>
              <clipPath id="arch-crop"><path d="M82 429V211a138 138 0 0 1 276 0v218Z" /></clipPath>
            </defs>
            <path d="M55 444V211a165 165 0 0 1 330 0v233" stroke="#d4b989" />
            <path d="M68 437V211a152 152 0 0 1 304 0v226" stroke="#d4b989" strokeOpacity=".55" />
            <path d="M82 429V211a138 138 0 0 1 276 0v218Z" fill="url(#arch-fill)" />
            <g clipPath="url(#arch-crop)">
              <circle cx="265" cy="188" r="43" fill="#f2d8a2" />
              <path d="M24 342c84-20 125-92 205-89 82 3 108 62 183 54v135H24Z" fill="#e9d9aa" />
              <path d="M19 343c76 16 111-54 184-56 73-2 115 67 206 52v101H19Z" fill="#aab997" />
              <path d="M24 386c61 2 135-70 210-64 78 7 111 63 176 52v70H24Z" fill="#667f63" />
              <path d="M42 414c65-1 109-65 184-58 63 6 122 68 167 52v40H42Z" fill="#385943" />
              <path d="M85 400c70-27 107-53 155-41 42 11 84 45 120 53M81 416c68-23 103-49 151-40 45 9 78 38 127 49M82 431c57-17 103-47 146-38 40 8 61 28 115 43" stroke="#e9cf9b" strokeOpacity=".65" />
            </g>
            <path d="M31 145v24m-12-12h24m366 89v30m-15-15h30M105 42v18m-9-9h18m221 414v14m-7-7h14" stroke="#d4b989" strokeLinecap="round" />
            <path d="M145 453h150m-123 13h96" stroke="#d4b989" strokeOpacity=".65" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Hero;

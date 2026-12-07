import React from 'react';
import { Link } from 'react-router-dom';
import { serviceData } from '../serviceData'; // 1. IMPORT YOUR NEW SERVICE DATA

function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow">FIND THE RIGHT SUPPORT</p>
          <h2>How I can help</h2>
          <p>Start with what brings you here. We can talk through which kind of support feels right for you.</p>
        </div>
        <div className="services-grid">
          
          {/* 2. MAP OVER THE DATA TO CREATE THE CARDS */}
          {serviceData.map((service, index) => (
            <Link to={`/services/${service.slug}`} key={service.slug} className="service-card-link">
              <div className="service-card">
                <span className="service-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <span className="card-action">Learn more <span aria-hidden="true">↗</span></span> {/* 3. ADD A "READ MORE" PROMPT */}
              </div>
            </Link>
          ))}

        </div>
        <aside className="short-session-callout" aria-labelledby="short-session-title">
          <div>
            <h3 id="short-session-title">30-minute online counselling</h3>
            <p>One thing on your mind? A half-hour to talk it through. £20 per session.</p>
          </div>
          <a className="cta-button" href="/30-minute-counselling">Explore 30-minute counselling</a>
        </aside>
      </div>
    </section>
  );
}

export default Services;
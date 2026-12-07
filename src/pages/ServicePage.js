import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { serviceData } from '../serviceData'; // Import from your new service file
import '../ServicePage.css'; // We will create this new CSS file

function ServicePage() {
  // Get the 'slug' from the URL (e.g., "anxiety-stress")
  const { slug } = useParams();
  
  // Find the correct service from our data file
  const service = serviceData.find((service) => service.slug === slug);

  // If no service is found, show a message
  if (!service) {
    return (
      <div className="service-page-container">
        <h1>Service Not Found</h1>
        <p>Sorry, we couldn't find the service you were looking for.</p>
        <Link to="/" className="back-link">← Back to Home</Link>
      </div>
    );
  }

  // If the service is found, display it
  return (
    <div className="service-page">
      <div className="container">
        <div className="service-content">
          <h1>{service.title}</h1>
          {service.content}
          {slug === 'relationship-counselling' && (
            <aside className="related-reading" aria-labelledby="related-heading">
              <h2 id="related-heading">Further reading</h2>
              <ul>
                <li><Link to="/advice-hub/foundations-of-a-stronger-relationship">Foundations of a Stronger Relationship</Link></li>
                <li><Link to="/advice-hub/how-to-rebuild-trust-after-conflict">How to Rebuild Trust After Conflict</Link></li>
                <li><Link to="/advice-hub/emotional-safety-in-islamic-marriage">Emotional Safety in Islamic Marriage</Link> (an optional faith-based perspective)</li>
              </ul>
            </aside>
          )}
          <Link to="/#contact" className="cta-button">Request a free 15-minute consultation</Link>
        </div>
        <div className="back-link-container">
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default ServicePage;
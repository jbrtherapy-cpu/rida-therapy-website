import React from 'react';
import { useParams, Link } from 'react-router-dom';
import articleData from '../articleData';
import '../ArticlePage.css'; // We will create this CSS file next

function ArticlePage() {
  // Get the 'slug' from the URL (e.g., "managing-anxiety")
  const { slug } = useParams();
  
  // Find the correct article from our data file
  const article = articleData.find((article) => article.slug === slug);

  // If no article is found, show a message
  if (!article) {
    return (
      <div className="article-page container">
        <h1>Article Not Found</h1>
        <p>Sorry, we couldn't find the article you were looking for.</p>
        <Link to="/advice-hub" className="back-link">← Back to Advice Hub</Link>
      </div>
    );
  }

  // If the article is found, display it
  return (
    <div className="article-page">
      <div className="container">
        <div className="article-content">
          <h1>{article.title}</h1>
          {article.content}
          <aside className="related-reading" aria-labelledby="next-step">
            <h2 id="next-step">Would you like to talk it through?</h2>
            {['foundations-of-a-stronger-relationship', 'how-to-rebuild-trust-after-conflict', 'emotional-safety-in-islamic-marriage'].includes(slug) && (
              <p><Link to="/services/relationship-counselling">Learn about couples counselling</Link></p>
            )}
            <Link to="/#contact" className="cta-button">Request a free 15-minute consultation</Link>
          </aside>
        </div>
        <div className="back-link-container">
          <Link to="/advice-hub" className="back-link">← Back to Advice Hub</Link>
        </div>
      </div>
    </div>
  );
}

export default ArticlePage;
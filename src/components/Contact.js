import React from 'react';
import '../ContactForm.css'; // We will create this new CSS file

function Contact() {
  return (
    <section id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading">Request a free 15-minute consultation</h2>
        <p>
          We can speak by phone or online. It’s a chance to ask questions, hear how I work and see if we’re a good fit.
        </p>

        <form 
          action="https://formspree.io/f/xwprgznj" 
          method="POST" 
          className="contact-form"
        >
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <p className="form-hint" id="message-hint">You can tell me whether you’d prefer phone or online and when you’re usually free. Please leave out medical or other sensitive details.</p>
            <textarea id="message" name="message" rows="5" aria-describedby="message-hint" required></textarea>
          </div>
          <button type="submit" className="cta-button form-button">Send consultation request</button>
        </form>
        <p className="contact-note">I will respond to all inquiries within 1-2 business days.</p>
      </div>
    </section>
  );
}

export default Contact;
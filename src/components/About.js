import React from 'react';
// IMPORTANT: Add your photo to `src/assets` and update the path here
import profilePhoto from '../assets/jabran-photo.jpg'; 

function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <img src={profilePhoto} alt="Jabran Rafiq" />
          </div>
          <div className="about-text">
            <p className="eyebrow">MEET YOUR THERAPIST</p>
            <h2>Hi, I’m Jabran</h2>
            <p>I am a psychotherapist and Registered Member of BACP (MBACP) with over 10 years of experience helping people find clarity and peace. From my bases in Oldham and Manchester, I have been privileged to help clients from within Greater Manchester, across England and abroad, including in Dubai, Hong Kong, the USA, Ethiopia, and beyond.</p>
            <p>This international experience has given me a deep understanding of how messy and complex life can be. I have a special focus on helping clients navigate the delicate balance of cultural expectations, generational trauma, and immigrant family dynamics. I appreciate the courage it takes to question traditional advice and forge your own path.</p>
            <p>My role isn't to judge your background, but to honour your experience. Together, in a confidential setting, we will explore your challenges and uncover the tools you already possess to build a life that feels authentic to you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">Contact Me</h2>
          <p className="section-subtitle">Let's work together</p>
          <div className="section-divider"></div>
        </div>

        <div className="contact-wrapper">
          {/* Single Card - Let's Connect */}
          <div className="contact-info-card">
            <div className="contact-icon-large">💬</div>
            <h3>Let's Connect</h3>
            <p className="contact-description">
              Feel free to reach out to me through any of these platforms. 
              I'll get back to you as soon as possible!
            </p>
            
            <div className="social-buttons">
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=komalzahid.dev@gmail.com" className="social-btn email-btn">
                📧 Send Email
              </a>
              <a href="https://linkedin.com/in/komal-zahid-5992572a4" target="_blank" rel="noopener noreferrer" className="social-btn linkedin-btn">
                💼 LinkedIn
              </a>
              <a href="https://github.com/Komal-commits-ai" target="_blank" rel="noopener noreferrer" className="social-btn github-btn">
                💻 GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
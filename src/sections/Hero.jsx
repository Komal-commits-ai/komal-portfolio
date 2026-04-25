import profileImg from '../assets/profile.jpeg';

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-wrapper">
          {/* Left side - Animated Text */}
          <div className="hero-text">
            <span className="hero-hello animated-text">Hi I am</span>
            <h1 className="hero-name gradient-text">Komal Zahid</h1>
            <p className="hero-role typing-text">MERN Full Stack and ASP.NET Developer</p>
            <div className="hero-buttons">
              <button 
                className="hire-me-btn"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Hire Me ✨
              </button>
            </div>
          </div>

          {/* Right side - Moving Image with Purple Glow */}
          <div className="hero-image">
            <div className="image-wrapper">
              <img 
                src={profileImg} 
                alt="Komal Zahid"
                className="moving-image purple-glow"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
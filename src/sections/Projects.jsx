import { useState } from 'react';
import quiz from '../assets/quiz.jpeg';
import cake from '../assets/cake.jpeg';
import cakeVideo from '../assets/cakecraze.mp4'; 

function Projects() {
  const [showVideo, setShowVideo] = useState(false);

  const projects = [
    {
      title: "MERN Quiz App",
      description: "Full stack quiz app. Create and attempt already created quizzes with scoring system",
      category: "Full Stack",
      image: quiz,
      link: "https://quizapp-frontend-ii6m.onrender.com/",
      type: "url"
    },
    {
      title: "E-Commerce Bakery (ASP.NET MVC)",
      description: "Online bakery store with authentication, product listing and cart system.",
      category: "E-Commerce",
      image: cake,
      video: cakeVideo,
      type: "video"
    }
  ];

  const handleViewProject = (project) => {
    if (project.type === "url") {
      window.open(project.link, "_blank");
    } else if (project.type === "video") {
      setShowVideo(true);
    }
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Some of my recent work</p>
          <div className="section-divider"></div>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="portfolio-card">
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <span className="portfolio-category">{project.category}</span>
                </div>
              </div>
              <div className="portfolio-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <button 
                  onClick={() => handleViewProject(project)}
                  className="portfolio-link"
                >
                  View Project →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="video-modal" onClick={() => setShowVideo(false)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowVideo(false)}>×</button>
            <video 
              src={cakeVideo} 
              controls 
              autoPlay 
              className="modal-video"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
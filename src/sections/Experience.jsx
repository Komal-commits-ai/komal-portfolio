import pucitPic from '../assets/pic.jpg';
import internPic1 from '../assets/1.jpeg';
import internPic2 from '../assets/2.jpeg';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "Teacher Assistant (OOP, DSA)",
      company: "PUCIT (Punjab University)",
      duration: "1 Year",
      description: "Worked as OOP, DSA Teacher Assistant that improved my concepts deeply, helped me in building my own projects.",
      images: [pucitPic],
      icon: "👨‍🏫"
    },
    {
      id: 2,
      title: "Software Engineering Intern",
      company: "Eyratech NASTP",
      duration: "Present",
      description: "Developing full-stack applications and contributing to production systems.",
      images: [internPic1, internPic2],
      icon: "💼"
    }
  ];

  return (
    <section id='experience'>
      {/* Stats Section */}
      <div className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">Experiences</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">20+</div>
              <div className="stat-label">Project done</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">80+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>

      {/* Work Experience Section */}
      <section id="experience" className="work-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title gradient-text">Work Experience</h2>
            <p className="section-subtitle">My professional journey</p>
            <div className="section-divider"></div>
          </div>
          
          <div className="experiences-list">
            {/* Experience 1 */}
            <div className="experience-item">
              <div className="experience-left">
                <img src={pucitPic} alt="PUCIT" className="experience-small-img" />
              </div>
              <div className="experience-right">
                <div className="experience-icon">👨‍🏫</div>
                <h3 className="experience-title">Teacher Assistant (OOP, DSA)</h3>
                <p className="experience-company">PUCIT (Punjab University) | 1 Year</p>
                <p className="experience-description">
                  Worked as OOP, DSA Teacher Assistant that improved my concepts deeply, 
                  helped me in building my own projects.
                </p>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="experience-item">
              <div className="experience-left">
                <div className="double-small-img">
                  <img src={internPic1} alt="Internship 1" className="small-img-1" />
                  <img src={internPic2} alt="Internship 2" className="small-img-2" />
                </div>
              </div>
              <div className="experience-right">
                <div className="experience-icon">💼</div>
                <h3 className="experience-title">Software Engineering Intern</h3>
                <p className="experience-company">Eyratech NASTP | Present</p>
                <p className="experience-description">
                  Developing full-stack applications and contributing to production systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Experience;
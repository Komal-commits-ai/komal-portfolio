const Skills = () => {
  const skills = [
    { name: "Python", level: 90 },
    { name: "C++", level: 85 },
    { name: "C#", level: 88 },
    { name: "JavaScript", level: 92 },
    { name: "React", level: 90 },
    { name: "Node.js", level: 87 },
    { name: "ASP.NET", level: 85 },
    { name: "MongoDb", level: 80 },
    { name: "Express", level: 85 }
  ];

  return (
    <section id="services" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">What I bring to the table</p>
          <div className="section-divider"></div>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-header">
                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
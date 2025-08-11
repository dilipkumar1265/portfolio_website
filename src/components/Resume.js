import React from 'react';

function Resume() {
  return (
    <section id="resume" className="py-5 bg-light animate__animated animate__fadeInUp">
      <div className="container">
        <h2 className="mb-4">Resume</h2>
        <ul className="nav nav-tabs" id="resumeTab" role="tablist">
          <li className="nav-item" role="presentation">
            <button className="nav-link active" id="education-tab" data-bs-toggle="tab" data-bs-target="#education" type="button" role="tab">Education</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className="nav-link" id="experience-tab" data-bs-toggle="tab" data-bs-target="#experience" type="button" role="tab">Experience</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className="nav-link" id="skills-tab" data-bs-toggle="tab" data-bs-target="#skills" type="button" role="tab">Skills</button>
          </li>
        </ul>
        <div className="tab-content mt-3" id="resumeTabContent">
          <div className="tab-pane fade show active" id="education" role="tabpanel">
            <ul>
              <li>Bachelor of Technology, Computer Science, XYZ University</li>
              <li>Certifications: ...</li>
            </ul>
          </div>
          <div className="tab-pane fade" id="experience" role="tabpanel">
            <ul>
              <li>Software Engineer, ABC Corp, 2022-2025</li>
              <li>Intern, DEF Ltd, 2021</li>
            </ul>
          </div>
          <div className="tab-pane fade" id="skills" role="tabpanel">
            <ul>
              <li>JavaScript, React, Bootstrap, Node.js, ...</li>
            </ul>
          </div>
        </div>
        <a href="/assets/DILIP'S_NEW_RESUME.pdf" className="btn btn-primary mt-3" download>
          Download Full Resume (PDF)
        </a>
      </div>
    </section>
  );
}

export default Resume;
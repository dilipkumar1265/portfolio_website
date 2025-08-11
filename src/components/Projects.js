import React, { useState } from 'react';

const projects = [
  {
    title: "Project One",
    description: "Short description of project one.",
    details: "Full details about project one, technologies used, your role, etc."
  },
  {
    title: "Project Two",
    description: "Short description of project two.",
    details: "Full details about project two, technologies used, your role, etc."
  }
  // Add more projects as needed
];

function Projects() {
  const [modalProject, setModalProject] = useState(null);

  return (
    <section id="projects" className="py-5 animate__animated animate__fadeInRight">
      <div className="container">
        <h2 className="mb-4">Projects</h2>
        <div className="row">
          {projects.map((project, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="card mb-4 shadow-sm animate__animated animate__zoomIn">
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.description}</p>
                  <button className="btn btn-outline-primary" onClick={() => setModalProject(project)}>
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Modal */}
        {modalProject && (
          <div className="modal show d-block" tabIndex="-1" role="dialog" style={{background: "rgba(0,0,0,0.5)"}}>
            <div className="modal-dialog">
              <div className="modal-content animate__animated animate__fadeInUp">
                <div className="modal-header">
                  <h5 className="modal-title">{modalProject.title}</h5>
                  <button type="button" className="btn-close" onClick={() => setModalProject(null)}></button>
                </div>
                <div className="modal-body">
                  <p>{modalProject.details}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
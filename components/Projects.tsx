import React from 'react';
import { PROJECTS } from '../constants';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-5 bg-body-secondary">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Projects</h2>
          <div className="bg-primary mx-auto rounded-pill" style={{ width: '80px', height: '6px' }}></div>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {PROJECTS.map((project, index) => (
            <div key={index} className="col">
                <div className="card h-100 border-0 shadow-sm hover-lift">
                  <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div className="p-3 bg-primary-subtle rounded text-primary">
                        <FolderGit2 size={24} />
                      </div>
                      <div>
                         {project.link && (
                            <a 
                              href={project.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-secondary hover-primary"
                              aria-label="View Code/Live"
                            >
                               {project.isLive ? <ExternalLink size={22} /> : <Github size={22} />}
                            </a>
                         )}
                      </div>
                    </div>
                    
                    <h3 className="h5 fw-bold mb-2">
                      {project.title}
                    </h3>
                    <p className="card-text text-secondary small mb-4 flex-grow-1">
                      {project.description}
                    </p>
                    
                    <div className="d-flex flex-wrap gap-2 mt-auto">
                      {project.tech.map((tech, i) => (
                        <span 
                          key={i}
                          className="badge bg-secondary-subtle text-secondary fw-normal"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
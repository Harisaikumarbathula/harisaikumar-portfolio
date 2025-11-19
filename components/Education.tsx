import React from 'react';
import { EDUCATION, CERTIFICATIONS } from '../constants';
import { GraduationCap, Award, Calendar, ExternalLink } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-5">
      <div className="container py-5">
        
        <div className="row gy-5">
          {/* Education Column */}
          <div className="col-lg-6">
            <div className="d-flex align-items-center gap-3 mb-5">
              <GraduationCap className="text-primary" size={32} />
              <h2 className="fw-bold mb-0">Education</h2>
            </div>
            
            <div className="ps-3">
              {EDUCATION.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  
                  <div className="card border-0 shadow-sm bg-body-tertiary">
                    <div className="card-body p-4">
                        <h3 className="h5 fw-bold">{edu.institution}</h3>
                        <div className="text-primary fw-medium mb-2">
                        {edu.degree}
                        </div>
                        <div className="text-secondary small mb-3 d-flex align-items-center">
                        <Calendar size={14} className="me-2" />
                        {edu.duration}
                        </div>
                        <span className="badge bg-success-subtle text-success rounded-pill">
                        {edu.score}
                        </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="col-lg-6">
            <div className="d-flex align-items-center gap-3 mb-5">
              <Award className="text-purple" color="#8b5cf6" size={32} />
              <h2 className="fw-bold mb-0">Certifications</h2>
            </div>

            <div className="d-flex flex-column gap-3">
              {CERTIFICATIONS.map((cert, index) => (
                <a 
                  key={index} 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none"
                >
                  <div className="card border-0 shadow-sm hover-lift">
                    <div className="card-body p-4 d-flex justify-content-between align-items-center">
                        <div>
                            <h3 className="h6 fw-bold mb-1 text-body-emphasis">{cert.title}</h3>
                            <p className="text-secondary small mb-0">
                                Issued by {cert.issuer}
                            </p>
                        </div>
                        <ExternalLink size={18} className="text-secondary" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
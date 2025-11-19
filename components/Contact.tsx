import React from 'react';
import { PROFILE } from '../constants';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-dark text-white py-5 mt-auto">
      <div className="container py-4">
        <div className="row gy-5 align-items-center">
          <div className="col-md-6">
            <h2 className="fw-bold mb-4">Get In Touch</h2>
            <p className="text-secondary mb-5 lead">
              I'm actively seeking new opportunities in Software Development and AI/ML. Feel free to reach out!
            </p>
            
            <div className="d-flex flex-column gap-4">
              <a href={`mailto:${PROFILE.email}`} className="d-flex align-items-center gap-3 text-decoration-none text-white group">
                <div className="p-3 bg-secondary bg-opacity-25 rounded text-info">
                  <Mail size={24} />
                </div>
                <span className="text-light">{PROFILE.email}</span>
              </a>
              
              <div className="d-flex align-items-center gap-3">
                <div className="p-3 bg-secondary bg-opacity-25 rounded text-success">
                  <Phone size={24} />
                </div>
                <span className="text-light">{PROFILE.phone}</span>
              </div>
            </div>
          </div>

          <div className="col-md-6 d-flex flex-column align-items-center align-items-md-end">
             <div className="card bg-secondary bg-opacity-10 border-secondary border-opacity-25 p-4 w-100" style={{ maxWidth: '350px' }}>
                <div className="card-body text-center">
                    <h3 className="h5 fw-bold text-white mb-4">Connect Socially</h3>
                    <div className="d-flex justify-content-center gap-4">
                    <a 
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light rounded-circle p-3"
                    >
                        <Linkedin size={24} />
                    </a>
                    <a 
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light rounded-circle p-3"
                    >
                        <Github size={24} />
                    </a>
                    </div>
                </div>
             </div>
          </div>
        </div>
        
        <div className="mt-5 pt-4 border-top border-secondary border-opacity-25 text-center text-secondary small">
          <p className="mb-0">© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
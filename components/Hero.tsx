import React from 'react';
import { PROFILE } from '../constants';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-5 mt-5">
      <div className="container py-5">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 text-center text-lg-start">
            <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3 fs-6">
              Computer Science Engineer
            </span>
            <h1 className="display-4 fw-bold mb-3">
              Hi, I'm <br/>
              <span className="text-primary">
                {PROFILE.name}
              </span>
            </h1>
            <div className="d-flex align-items-center justify-center justify-content-lg-start gap-2 text-secondary mb-4">
              <MapPin size={18} />
              <span>{PROFILE.location}</span>
            </div>
            <p className="lead mb-5 text-secondary">
              Specializing in AI & ML with a passion for building data-driven and innovative web solutions.
            </p>
            
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
              <a 
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg d-flex align-items-center gap-2"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a 
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-lg d-flex align-items-center gap-2"
              >
                <Github size={20} />
                GitHub
              </a>
              <a 
                href="#contact"
                className="btn btn-outline-secondary btn-lg d-flex align-items-center gap-2"
              >
                <Mail size={20} />
                Contact Me
              </a>
            </div>
          </div>
          
          <div className="col-lg-6 d-flex justify-content-center">
            <div className="card border-0 shadow-lg p-4 bg-body-tertiary" style={{ width: '100%', maxWidth: '400px', borderRadius: '20px' }}>
                <div className="card-body font-monospace">
                    <div className="d-flex gap-2 mb-3">
                        <div className="rounded-circle bg-danger" style={{width: '12px', height: '12px'}}></div>
                        <div className="rounded-circle bg-warning" style={{width: '12px', height: '12px'}}></div>
                        <div className="rounded-circle bg-success" style={{width: '12px', height: '12px'}}></div>
                    </div>
                    <div className="text-secondary small mb-2"># Python Developer</div>
                    <div className="mb-2">
                        <span className="text-primary">class</span> <span className="text-warning">Engineer</span> <span className="text-body">{`{`}</span>
                    </div>
                    <div className="ps-4 mb-1">
                        <span className="text-info">skills</span>: <span className="text-success">['Python', 'ML', 'Bootstrap']</span>;
                    </div>
                    <div className="ps-4 mb-1">
                         <span className="text-info">passion</span>: <span className="text-warning">"Innovation"</span>;
                    </div>
                    <div className="ps-4 mb-2">
                         <span className="text-info">status</span>: <span className="text-success">"Ready to Work"</span>;
                    </div>
                    <div className="text-body">{`}`}</div>
                </div>
                <div className="card-footer bg-transparent border-top text-muted small d-flex justify-content-between">
                    <span>{PROFILE.name}</span>
                    <span>v1.0.0</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
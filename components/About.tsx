import React from 'react';
import { PROFILE } from '../constants';
import { User } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-5 bg-body-secondary">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">About Me</h2>
          <div className="bg-primary mx-auto rounded-pill" style={{ width: '80px', height: '6px' }}></div>
        </div>
        
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <div className="d-flex flex-column flex-md-row gap-4 align-items-start">
              <div className="p-3 bg-primary-subtle rounded-circle text-primary">
                  <User size={32} />
              </div>
              <div>
                  <h3 className="h4 fw-bold mb-3">
                      Professional Summary
                  </h3>
                  <p className="text-secondary lead">
                      {PROFILE.summary}
                  </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
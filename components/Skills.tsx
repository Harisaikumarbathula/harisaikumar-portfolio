import React from 'react';
import { SKILLS } from '../constants';
import { Code, Layout, Terminal, Users, Cpu } from 'lucide-react';

const SkillCard: React.FC<{ title: string; items: string[]; icon: React.ReactNode }> = ({ title, items, icon }) => (
  <div className="card h-100 border-0 shadow-sm hover-lift">
    <div className="card-body p-4">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div className="p-2 bg-primary-subtle rounded text-primary">
          {icon}
        </div>
        <h3 className="h5 fw-bold mb-0">{title}</h3>
      </div>
      <div className="d-flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span 
            key={index} 
            className="badge bg-secondary-subtle text-body-emphasis fs-6 fw-normal"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-5">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Technical Skills</h2>
          <div className="bg-primary mx-auto rounded-pill" style={{ width: '80px', height: '6px' }}></div>
          <p className="text-secondary mt-3">My technical toolkit and proficiency</p>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 justify-content-center">
          <div className="col">
            <SkillCard 
                title="Languages" 
                items={SKILLS.languages} 
                icon={<Code size={24} />}
            />
          </div>
          <div className="col">
            <SkillCard 
                title="Frameworks" 
                items={SKILLS.frameworks} 
                icon={<Layout size={24} />}
            />
          </div>
          <div className="col">
            <SkillCard 
                title="Operating System" 
                items={SKILLS.operatingSystems} 
                icon={<Cpu size={24} />}
            />
          </div>
          <div className="col">
            <SkillCard 
                title="Tools" 
                items={SKILLS.tools} 
                icon={<Terminal size={24} />}
            />
          </div>
          <div className="col">
            <SkillCard 
                title="Soft Skills" 
                items={SKILLS.softSkills} 
                icon={<Users size={24} />}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
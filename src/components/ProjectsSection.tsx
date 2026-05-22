import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useBuilder } from '../context/BuilderContext';
import { LiveProjectButton, FadeIn } from './Reusable';
import { Sparkles, Edit2, Check } from 'lucide-react';
import { ProjectItem } from '../types';

export const ProjectsSection: React.FC = () => {
  const { portfolio, builderState } = useBuilder();

  return (
    <section 
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] -mt-10 sm:-mt-12 md:-mt-14 pb-32 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] overflow-hidden"
    >
      {/* Visual editor border guidelines */}
      {builderState.isEditing && (
        <div className="absolute inset-0 border-2 border-dashed border-cyan-500/30 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] pointer-events-none z-50">
          <div className="absolute top-4 left-6 bg-cyan-600 text-white text-xs px-2.5 py-1 rounded flex items-center gap-1 font-mono">
            <Sparkles size={10} /> PROJECTS SECTION (3 STICKY-STACK CARDS)
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 pt-20 flex flex-col items-center">
        {/* Dynamic header using .hero-heading style gradient */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 
            id="projects-heading"
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-24 text-[3rem] sm:text-[6.5rem] md:text-[8.5rem] lg:text-[10rem] select-none"
            style={{
              backgroundImage: builderState.stylePreset.headingGradient
            }}
          >
            {portfolio.projects.title}
          </h2>
        </FadeIn>

        {/* Dynamic Stacking Container */}
        <div className="w-full flex flex-col gap-12 sm:gap-16 md:gap-20">
          {portfolio.projects.items.map((project, index) => (
            <ProjectCardWrapper 
              key={project.id} 
              project={project} 
              index={index} 
              totalCards={portfolio.projects.items.length} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Wrapper supporting useScroll target scales per card
interface ProjectCardWrapperProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
}

const ProjectCardWrapper: React.FC<ProjectCardWrapperProps> = ({ project, index, totalCards }) => {
  const { builderState, updateProjectText } = useBuilder();
  const wrapperRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside this cards wrapper relative to viewport
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"]
  });

  // Scale calculation: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  
  // Create beautiful, responsive smooth dynamic transforms
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  // Handle local text modification inside the card
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(project.name);
  const [categoryInput, setCategoryInput] = useState(project.category);

  const saveEdits = () => {
    updateProjectText(project.id, nameInput, categoryInput);
    setIsEditing(false);
  };

  return (
    <div 
      ref={wrapperRef}
      className="relative w-full h-[95vh] sm:h-[90vh] md:h-[85vh] flex justify-center items-start sticky"
      style={{
        // Stacking top margin offsets to create layered header spacing
        top: `calc(80px + ${index * 26}px)`,
        zIndex: index + 10,
      }}
    >
      <motion.div
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C]/90 backdrop-blur-md p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden"
        style={{
          scale,
          willChange: 'transform'
        }}
      >
        {/* TOP ROW OF THE CARD */}
        <div className="flex justify-between items-center w-full mb-4 sm:mb-6 md:mb-8 border-b border-[#D7E2EA]/10 pb-4">
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Project numbering */}
            <span className="font-black text-[2.5rem] sm:text-[4rem] md:text-[5rem] text-[#D7E2EA] leading-none select-none">
              {project.num}
            </span>

            {/* Project metadata */}
            {isEditing ? (
              <div className="flex flex-col gap-2 bg-[#222]/90 border border-purple-500/50 p-3 rounded-xl pointer-events-auto z-50">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="bg-black text-[#D7E2EA] text-xs font-semibold uppercase px-2 py-1 rounded"
                  placeholder="Project Name"
                />
                <input
                  type="text"
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value)}
                  className="bg-black text-[#D7E2EA]/60 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded"
                  placeholder="Category"
                />
                <div className="flex gap-2 justify-end">
                  <button onClick={() => setIsEditing(false)} className="text-[10px] text-gray-400">Cancel</button>
                  <button onClick={saveEdits} className="text-[10px] text-purple-400 font-bold flex items-center gap-0.5">
                    <Check size={9} /> Save
                  </button>
                </div>
              </div>
            ) : (
              <div 
                className={`flex flex-col select-all ${builderState.isEditing ? 'hover:bg-cyan-500/10 p-1 rounded cursor-pointer border border-transparent hover:border-cyan-500/20' : ''}`}
                onClick={() => {
                  if (builderState.isEditing) setIsEditing(true);
                }}
              >
                <div className="flex items-center gap-1">
                  <h4 className="font-semibold text-sm sm:text-lg md:text-2xl text-[#D7E2EA] uppercase tracking-tight select-none">
                    {project.name}
                  </h4>
                  {builderState.isEditing && <Edit2 size={10} className="text-cyan-400 opacity-0 group-hover:opacity-100" />}
                </div>
                <span className="text-xs sm:text-sm text-[#D7E2EA]/60 uppercase tracking-widest select-none">
                  / {project.category}
                </span>
              </div>
            )}
          </div>

          <div>
            <LiveProjectButton 
              onClick={() => {
                alert(`Redirecting to live build for "${project.name}" (Live site integration mockup ready!)`);
              }}
              label="Live Project"
            />
          </div>
        </div>

        {/* BOTTOM ROW (TWO-COLUMN IMAGE GRID WITH SPECS) */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4 md:gap-6 items-stretch flex-grow h-full py-2">
          {/* Left Column (40% width / 5 cols) - 2 Stacked Images */}
          <div className="col-span-5 flex flex-col justify-between gap-3 sm:gap-4 md:gap-5">
            {/* Top Image */}
            <div 
              className="w-full relative shadow-lg overflow-hidden flex-grow"
              style={{
                height: 'clamp(110px, 16vw, 210px)'
              }}
            >
              <img
                src={project.col1_img1}
                alt={`${project.name} layout 1`}
                className="w-full h-full object-cover rounded-[24px] sm:rounded-[36px] md:rounded-[40px] hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>

            {/* Bottom Image */}
            <div 
              className="w-full relative shadow-lg overflow-hidden flex-grow"
              style={{
                height: 'clamp(140px, 22vw, 320px)'
              }}
            >
              <img
                src={project.col1_img2}
                alt={`${project.name} layout 2`}
                className="w-full h-full object-cover rounded-[24px] sm:rounded-[36px] md:rounded-[40px] hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column (60% width / 7 cols) - 1 Tall Image */}
          <div className="col-span-7 relative shadow-lg overflow-hidden">
            <div className="w-full h-full">
              <img
                src={project.col2_img}
                alt={`${project.name} hero mockup`}
                className="w-full h-full object-cover rounded-[24px] sm:rounded-[36px] md:rounded-[40px] hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useBuilder } from '../context/BuilderContext';
import { ContactButton, Magnet, FadeIn } from './Reusable';
import { Edit2, Sparkles, Check } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { portfolio, builderState, updateHeroText } = useBuilder();
  const [isEditingLocal, setIsEditingLocal] = useState(false);
  const [titleInput, setTitleInput] = useState(portfolio.hero.title);
  const [subTextInput, setSubTextInput] = useState(portfolio.hero.subText);

  const saveEdits = () => {
    updateHeroText(titleInput, subTextInput);
    setIsEditingLocal(false);
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden select-none z-0"
      style={{
        background: builderState.stylePreset.bg,
      }}
    >
      {/* Visual builder border indicator */}
      {builderState.isEditing && (
        <div className="absolute inset-0 border-2 border-dashed border-purple-500/40 pointer-events-none z-50">
          <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1 font-mono">
            <Sparkles size={10} /> HERO SECTION (EDITABLE)
          </div>
        </div>
      )}

      {/* NAVBAR */}
      <FadeIn delay={0} y={-20}>
        <nav 
          id="hero-navbar"
          className="flex justify-between items-center w-full px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]"
        >
          <div className="hover:opacity-70 transition-opacity duration-200 cursor-pointer text-white font-semibold tracking-widest text-lg sm:text-xl md:text-2xl">
            SHINE
          </div>

          <div className="flex gap-4 sm:gap-8 md:gap-12">
            <button 
              id="nav-link-about"
              onClick={() => handleScrollTo('about')}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer text-xs sm:text-sm md:text-[1rem]"
            >
              About
            </button>
            <button 
              id="nav-link-price"
              onClick={() => handleScrollTo('services')}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer text-xs sm:text-sm md:text-[1rem]"
            >
              Services
            </button>
            <button 
              id="nav-link-projects"
              onClick={() => handleScrollTo('projects')}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer text-xs sm:text-sm md:text-[1rem]"
            >
              Projects
            </button>
            <button 
              id="nav-link-contact"
              onClick={() => handleScrollTo('about')}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer text-xs sm:text-sm md:text-[1rem]"
            >
              Contact
            </button>
          </div>
        </nav>
      </FadeIn>

      {/* PORTRAIT PLACEHOLDER / MAGNET */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <FadeIn delay={0.6} y={30} className="pointer-events-auto">
          <Magnet 
            padding={portfolio.hero.magnetConfig.padding}
            strength={builderState.stylePreset.magnetStrength}
            className="flex items-center justify-center"
          >
            <div className="relative group cursor-grab active:cursor-grabbing">
              {portfolio.hero.avatarUrl.endsWith('.mp4') || portfolio.hero.avatarUrl.includes('.mp4') ? (
                <video
                  src={portfolio.hero.avatarUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] h-auto object-contain rounded-3xl drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)] max-h-[70vh]"
                />
              ) : (
                <img
                  src={portfolio.hero.avatarUrl}
                  alt="Shine portrait"
                  className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] filter grayscale-[10%]"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
              )}
              
              {/* Overlay edit badge in edit mode */}
              {builderState.isEditing && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                  <div className="bg-purple-600 text-xs text-white px-2.5 py-1.5 rounded-lg flex items-center gap-1">
                    <Sparkles size={12} /> Magnetic 3D Widget
                  </div>
                </div>
              )}
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* CORE HEADING SECTION */}
      <div className="w-full flex-grow flex flex-col justify-center items-center px-4 z-20">
        <div className="relative w-full text-center overflow-hidden py-4 sm:py-8">
          {builderState.isEditing && !isEditingLocal ? (
            <button
              onClick={() => setIsEditingLocal(true)}
              className="absolute top-2 right-4 bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full cursor-pointer z-50 flex items-center gap-1 text-xs"
            >
              <Edit2 size={12} /> Edit Hero Content
            </button>
          ) : null}

          {isEditingLocal ? (
            <div className="bg-[#121212]/95 border border-purple-500/50 p-6 rounded-2xl max-w-xl mx-auto z-50 relative pointer-events-auto shadow-2xl">
              <h4 className="text-purple-400 text-sm font-semibold mb-4 uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={12} /> Live text customization
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#BBCCD7] text-xs font-medium mb-1 uppercase text-left">Main Heading Text</label>
                  <input
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-[#333] text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-[#BBCCD7] text-xs font-medium mb-1 uppercase text-left">Role Bio Text</label>
                  <textarea
                    rows={3}
                    value={subTextInput}
                    onChange={(e) => setSubTextInput(e.target.value)}
                    className="w-full bg-[#1A1A1A] border border-[#333] text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={() => setIsEditingLocal(false)}
                    className="px-4 py-1.5 text-xs text-gray-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveEdits}
                    className="px-4 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <Check size={12} /> Save Changes
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <FadeIn delay={0.15} y={40}>
              <h1 
                id="hero-header-text"
                className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]"
                style={{
                  backgroundImage: builderState.stylePreset.headingGradient
                }}
              >
                {portfolio.hero.title}
              </h1>
            </FadeIn>
          )}
        </div>
      </div>

      {/* BOTTOM BAR INFO */}
      <div className="w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 pt-4 flex justify-between items-end z-20">
        {/* Left SubText Bio */}
        <div className="relative group max-w-[160px] sm:max-w-[220px] md:max-w-[260px]">
          <FadeIn delay={0.35} y={20}>
            <p 
              id="hero-role-text"
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug cursor-text"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
              onDoubleClick={() => {
                if (builderState.isEditing) setIsEditingLocal(true);
              }}
              title={builderState.isEditing ? "Double click to edit" : undefined}
            >
              {portfolio.hero.subText}
            </p>
          </FadeIn>
        </div>

        {/* Right Action Button */}
        <div>
          <FadeIn delay={0.5} y={20}>
            <ContactButton 
              onClick={() => handleScrollTo('about')}
              label="Contact Me"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

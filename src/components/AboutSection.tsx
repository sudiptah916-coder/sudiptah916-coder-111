import React, { useState } from 'react';
import { useBuilder } from '../context/BuilderContext';
import { ContactButton, AnimatedText, FadeIn } from './Reusable';
import { Sparkles, Edit2, Check } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  const { portfolio, builderState, updateAboutText } = useBuilder();
  const [isEditing, setIsEditing] = useState(false);
  const [bioInput, setBioInput] = useState(portfolio.about.bioText);
  const [copied, setCopied] = useState(false);

  const saveEdits = () => {
    updateAboutText(bioInput);
    setIsEditing(false);
  };

  const handleContactClick = () => {
    navigator.clipboard.writeText("shine@motionsites-designer.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleScrollToContact = () => {
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      className="relative min-h-screen w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Design mode indicator border */}
      {builderState.isEditing && (
        <div className="absolute inset-0 border-2 border-dashed border-sky-500/40 pointer-events-none z-50">
          <div className="absolute top-2 left-2 bg-sky-600 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1 font-mono">
            <Sparkles size={10} /> ABOUT SECTION (EDITABLE BIO & 3D ICONS)
          </div>
        </div>
      )}

      {/* DECORATIVE 3D FLOATING ICONS */}
      {/* Moon icon top-left */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 pointer-events-none select-none">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src={portfolio.about.moonUrl}
            alt="3D Moon Ornament"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] animate-bounce duration-5000"
            style={{ animationDuration: '6s' }}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Top-Right Lego Icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 pointer-events-none select-none">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src={portfolio.about.legoUrl}
            alt="3D Lego Ornament"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] animate-bounce"
            style={{ animationDuration: '8s' }}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Bottom-Left 3D Object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 pointer-events-none select-none">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src={portfolio.about.objectUrl}
            alt="3D Shape Ornament"
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] animate-spin"
            style={{ animationDuration: '20s' }}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Bottom-Right 3D Group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 pointer-events-none select-none">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src={portfolio.about.groupUrl}
            alt="3D Ornament Group"
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] animate-bounce"
            style={{ animationDuration: '7s' }}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* FLEX CONTAINER */}
      <div className="flex flex-col items-center justify-center text-center z-20 max-w-4xl relative w-full">
        {/* HEADING with Hero Heading style */}
        <div className="relative mb-10 sm:mb-14 md:mb-16">
          <FadeIn delay={0} y={40}>
            <h2 
              id="about-header"
              className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[3rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem]"
              style={{
                backgroundImage: builderState.stylePreset.headingGradient
              }}
            >
              {portfolio.about.title}
            </h2>
          </FadeIn>
        </div>

        {/* BIO CONTENT (either editor or AnimatedText character scroll text) */}
        <div className="relative w-full flex justify-center mb-16 sm:mb-20 md:mb-24 px-4 min-h-[140px]">
          {builderState.isEditing && !isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="absolute top-[-30px] bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full cursor-pointer z-40 text-xs flex items-center gap-1"
            >
              <Edit2 size={12} /> Edit Bio Text
            </button>
          ) : null}

          {isEditing ? (
            <div className="bg-[#121212]/95 border border-purple-500/50 p-6 rounded-2xl w-full max-w-[560px] z-50 text-left shadow-2xl">
              <h4 className="text-purple-400 text-xs font-semibold mb-3 uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={12} /> Live Bio editor
              </h4>
              <textarea
                rows={5}
                value={bioInput}
                onChange={(e) => setBioInput(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-[#333] text-[#D7E2EA] px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-purple-500 resize-none leading-relaxed"
              />
              <div className="flex gap-2 justify-end pt-3">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1.5 text-xs text-gray-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEdits}
                  className="px-3 py-1.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                >
                  <Check size={12} /> Save
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-[560px] font-medium text-center leading-relaxed text-[#D7E2EA] text-[1rem] sm:text-[1.2rem] md:text-[1.35rem]">
              <AnimatedText text={portfolio.about.bioText} />
            </div>
          )}
        </div>

        {/* BOTTOM CONTACT BUTTON */}
        <div className="flex flex-col items-center gap-3">
          <FadeIn delay={0.4} y={30}>
            <ContactButton 
              onClick={handleContactClick}
              label={copied ? "Email Copied!" : "Contact Me"}
            />
          </FadeIn>
          {copied && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#BE4C00] font-mono text-sm tracking-wide bg-gradient-to-r from-yellow-50 to-amber-100 dark:from-yellow-950/30 dark:to-orange-950/20 px-4 py-1.5 rounded-full border border-orange-500/20"
            >
              ✉️ shine@motionsites-designer.com copied to clipboard!
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
};

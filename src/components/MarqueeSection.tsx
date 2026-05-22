import React, { useRef, useState, useEffect } from 'react';
import { useBuilder } from '../context/BuilderContext';
import { marqueeGifs } from '../data';
import { Sparkles } from 'lucide-react';

export const MarqueeSection: React.FC = () => {
  const { builderState } = useBuilder();
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      // Calculate section top in terms of absolute document Y position
      const absoluteSectionTop = rect.top + window.scrollY;
      
      const offset = (window.scrollY - absoluteSectionTop + window.innerHeight) * 0.3;
      setScrollOffset(offset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on load to establish positions
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Split gifs into 11 for Row 1, and remaining 10 for Row 2
  const row1Gifs = marqueeGifs.slice(0, 11);
  const row2Gifs = marqueeGifs.slice(11);

  // Triple lists for seamless marquee loops
  const tripledRow1 = [...row1Gifs, ...row1Gifs, ...row1Gifs];
  const tripledRow2 = [...row2Gifs, ...row2Gifs, ...row2Gifs];

  // Specific offsets calculated
  const row1Translation = scrollOffset - 200;
  const row2Translation = -(scrollOffset - 200);

  return (
    <section 
      ref={sectionRef}
      id="marquee"
      className="relative w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden select-none"
    >
      {/* Editorial tag in design mode */}
      {builderState.isEditing && (
        <div className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1 font-mono z-50">
          <Sparkles size={10} /> DYNAMIC SHOWCASE MARQUEE (SCROLL-CONTROLLED)
        </div>
      )}

      <div className="flex flex-col gap-3 md:gap-4 w-full">
        {/* ROW 1 (moves right on scroll) */}
        <div className="relative w-full overflow-hidden">
          <div 
            className="flex gap-3 w-max"
            style={{
              transform: `translateX(${row1Translation}px)`,
              willChange: 'transform',
              transition: 'transform 0.1s ease-out'
            }}
          >
            {tripledRow1.map((gif, idx) => (
              <div 
                key={`row1-${idx}`} 
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[225px] md:w-[420px] md:h-[270px] flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/5 shadow-2xl hover:scale-102 transition-transform duration-300"
              >
                <img
                  src={gif}
                  alt={`Marquee row 1 gif - ${idx}`}
                  className="w-full h-full object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2 (moves left on scroll) */}
        <div className="relative w-full overflow-hidden">
          <div 
            className="flex gap-3 w-max"
            style={{
              transform: `translateX(${row2Translation}px)`,
              willChange: 'transform',
              transition: 'transform 0.1s ease-out'
            }}
          >
            {tripledRow2.map((gif, idx) => (
              <div 
                key={`row2-${idx}`} 
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[225px] md:w-[420px] md:h-[270px] flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/5 shadow-2xl hover:scale-102 transition-transform duration-300"
              >
                <img
                  src={gif}
                  alt={`Marquee row 2 gif - ${idx}`}
                  className="w-full h-full object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

// Contact Button component
interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({ 
  onClick, 
  className = '', 
  label = "Contact Me" 
}) => {
  return (
    <button
      id="shine-contact-button"
      onClick={onClick}
      className={`relative rounded-full font-medium uppercase tracking-widest transition-transform duration-200 active:scale-95 cursor-pointer text-white select-none
        px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base ${className}`}
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
    >
      <span className="relative z-10">{label}</span>
    </button>
  );
};

// Live Project Button component
interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  onClick,
  className = '',
  label = "Live Project"
}) => {
  return (
    <button
      id="shine-live-project-button"
      onClick={onClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest transition-all duration-300 hover:bg-[#D7E2EA]/10 cursor-pointer px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base ${className}`}
    >
      {label}
    </button>
  );
};

// FadeIn motion wrapper
interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  as = 'div'
}) => {
  // Use custom target dynamic elements utilizing motion
  const MotionComponent = (motion as any)[as] || motion.div;

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {children}
    </MotionComponent>
  );
};

// Magnet Component with mouse-following tracking
interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [transition, setTransition] = useState(inactiveTransition);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Distance from mouse to center of magnet container
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Max interactive margin is rect dimension plus specified padding threshold
      const activationRadius = Math.max(rect.width, rect.height) / 2 + padding;

      if (distance < activationRadius) {
        // Move slightly towards the mouse
        const moveX = dx / strength;
        const moveY = dy / strength;
        setTransform({ x: moveX, y: moveY });
        setTransition(activeTransition);
      } else {
        // Reset back to center
        setTransform({ x: 0, y: 0 });
        setTransition(inactiveTransition);
      }
    };

    const handleMouseLeave = () => {
      setTransform({ x: 0, y: 0 });
      setTransition(inactiveTransition);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    containerRef.current?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      containerRef.current?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div 
      ref={containerRef} 
      className={`inline-block select-none ${className}`}
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        transition: transition,
        willChange: 'transform'
      }}
    >
      {children}
    </div>
  );
};

// Character-by-character scroll reveal text animation
interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // useScroll with targeted scroll intersection points
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });

  const words = text.split(" ");

  return (
    <div 
      ref={containerRef} 
      className={`relative select-none flex flex-wrap justify-center ${className}`}
    >
      {words.map((word, wordIndex) => {
        // Split word into characters to animate each character separately
        const chars = Array.from(word);
        return (
          <span key={wordIndex} className="mr-[0.4em] mb-[0.2em] inline-flex">
            {chars.map((char, charIndex) => {
              // Calculate index relative to entire word layout for scroll indexing
              const relativePosCharIndex = (wordIndex * 6 + charIndex) / (text.length * 0.7);
              
              // Map character index to scrolling progress range
              const startRange = Math.min(0.95, relativePosCharIndex);
              const endRange = Math.min(1.0, relativePosCharIndex + 0.15);

              return (
                <CharacterSpan
                  key={charIndex}
                  char={char}
                  scrollYProgress={scrollYProgress}
                  range={[startRange, endRange]}
                />
              );
            })}
          </span>
        );
      })}
    </div>
  );
};

interface CharacterSpanProps {
  char: string;
  scrollYProgress: any;
  range: [number, number];
}

const CharacterSpan: React.FC<CharacterSpanProps> = ({
  char,
  scrollYProgress,
  range
}) => {
  // Use transform targeting opacity
  const opacity = useTransform(scrollYProgress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* Invisible size anchor to keep layout perfectly stable */}
      <span className="opacity-0">{char}</span>
      {/* Smoothly fade elements */}
      <motion.span 
        className="absolute top-0 left-0"
        style={{ opacity }}
      >
        {char}
      </motion.span>
    </span>
  );
};

import React from 'react';
import { BuilderProvider, useBuilder } from './context/BuilderContext';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { BuilderSidebar, VisualCanvasWidget } from './components/BuilderSidebar';

const PortfolioViewport: React.FC = () => {
  const { builderState } = useBuilder();

  // Map section ids to their structural component instances
  const renderSection = (id: string) => {
    switch (id) {
      case 'hero':
        return <HeroSection key="hero" />;
      case 'marquee':
        return <MarqueeSection key="marquee" />;
      case 'about':
        return <AboutSection key="about" />;
      case 'services':
        return <ServicesSection key="services" />;
      case 'projects':
        return <ProjectsSection key="projects" />;
      default:
        return null;
    }
  };

  return (
    <div 
      className="relative min-h-screen w-full transition-colors duration-500 overflow-x-clip font-sans select-none"
      style={{
        backgroundColor: builderState.stylePreset.bg,
        color: '#D7E2EA'
      }}
    >
      {/* 1. RENDER EACH SECTION ACCORDING TO CURRENT DYNAMIC BUILDER RANKING */}
      {builderState.sections.map((sec) => {
        if (!sec.visible) return null;
        return renderSection(sec.id);
      })}

      {/* 2. OVERLAY DRAGGABLE FLOATING CREATIVE WIDGETS */}
      <div className="pointer-events-none fixed inset-0 z-40 select-none">
        {builderState.widgets.map((widget) => (
          <div key={widget.id} className="pointer-events-auto">
            <VisualCanvasWidget widget={widget} />
          </div>
        ))}
      </div>

      {/* 3. VISUAL CONTROL SIDE PANEL */}
      <BuilderSidebar />
    </div>
  );
};

export default function App() {
  return (
    <BuilderProvider>
      <PortfolioViewport />
    </BuilderProvider>
  );
}

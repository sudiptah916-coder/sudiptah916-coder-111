import React, { createContext, useContext, useState, useEffect } from 'react';
import { PortfolioData, SectionConfig, CustomWidget, BuilderState } from '../types';
import { initialPortfolioData, initialSections, initialWidgets } from '../data';

interface BuilderContextType {
  portfolio: PortfolioData;
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>>;
  builderState: BuilderState;
  setBuilderState: React.Dispatch<React.SetStateAction<BuilderState>>;
  updateHeroText: (title: string, subText: string) => void;
  updateAboutText: (bioText: string) => void;
  updateServiceText: (id: string, title: string, desc: string) => void;
  updateProjectText: (id: string, name: string, category: string) => void;
  reorderSections: (dragIndex: number, hoverIndex: number) => void;
  toggleSectionVisibility: (id: string) => void;
  addCustomWidget: (widget: Omit<CustomWidget, 'id'>) => void;
  updateWidgetPosition: (id: string, x: number, y: number) => void;
  removeWidget: (id: string) => void;
  resetAll: () => void;
}

const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

export const BuilderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem('shine_3d_portfolio_data');
    return saved ? JSON.parse(saved) : initialPortfolioData;
  });

  const [builderState, setBuilderState] = useState<BuilderState>(() => {
    const saved = localStorage.getItem('shine_3d_builder_state');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      isEditing: false,
      sections: initialSections,
      stylePreset: {
        bg: '#0C0C0C',
        headingGradient: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)',
        magnetStrength: 3,
        headingText: "Shine — Website Designer"
      },
      widgets: initialWidgets
    };
  });

  // Keep state persistent
  useEffect(() => {
    localStorage.setItem('shine_3d_portfolio_data', JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    localStorage.setItem('shine_3d_builder_state', JSON.stringify(builderState));
  }, [builderState]);

  const updateHeroText = (title: string, subText: string) => {
    setPortfolio(prev => ({
      ...prev,
      hero: { ...prev.hero, title, subText }
    }));
  };

  const updateAboutText = (bioText: string) => {
    setPortfolio(prev => ({
      ...prev,
      about: { ...prev.about, bioText }
    }));
  };

  const updateServiceText = (id: string, title: string, desc: string) => {
    setPortfolio(prev => ({
      ...prev,
      services: {
        ...prev.services,
        items: prev.services.items.map(item => item.id === id ? { ...item, title, desc } : item)
      }
    }));
  };

  const updateProjectText = (id: string, name: string, category: string) => {
    setPortfolio(prev => ({
      ...prev,
      projects: {
        ...prev.projects,
        items: prev.projects.items.map(item => item.id === id ? { ...item, name, category } : item)
      }
    }));
  };

  const reorderSections = (dragIndex: number, hoverIndex: number) => {
    setBuilderState(prev => {
      const items = [...prev.sections];
      const [reorderedItem] = items.splice(dragIndex, 1);
      items.splice(hoverIndex, 0, reorderedItem);
      return {
        ...prev,
        sections: items
      };
    });
  };

  const toggleSectionVisibility = (id: string) => {
    setBuilderState(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === id ? { ...s, visible: !s.visible } : s)
    }));
  };

  const addCustomWidget = (widget: Omit<CustomWidget, 'id'>) => {
    const newWidget: CustomWidget = {
      ...widget,
      id: `widget-${Date.now()}`
    };
    setBuilderState(prev => ({
      ...prev,
      widgets: [...prev.widgets, newWidget]
    }));
  };

  const updateWidgetPosition = (id: string, x: number, y: number) => {
    setBuilderState(prev => ({
      ...prev,
      widgets: prev.widgets.map(w => w.id === id ? { ...w, x, y } : w)
    }));
  };

  const removeWidget = (id: string) => {
    setBuilderState(prev => ({
      ...prev,
      widgets: prev.widgets.filter(w => w.id !== id)
    }));
  };

  const resetAll = () => {
    setPortfolio(initialPortfolioData);
    setBuilderState({
      isEditing: false,
      sections: initialSections,
      stylePreset: {
        bg: '#0C0C0C',
        headingGradient: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)',
        magnetStrength: 3,
        headingText: "Shine — Website Designer"
      },
      widgets: initialWidgets
    });
  };

  return (
    <BuilderContext.Provider value={{
      portfolio,
      setPortfolio,
      builderState,
      setBuilderState,
      updateHeroText,
      updateAboutText,
      updateServiceText,
      updateProjectText,
      reorderSections,
      toggleSectionVisibility,
      addCustomWidget,
      updateWidgetPosition,
      removeWidget,
      resetAll
    }}>
      {children}
    </BuilderContext.Provider>
  );
};

export const useBuilder = () => {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error('useBuilder must be used within a BuilderProvider');
  }
  return context;
};

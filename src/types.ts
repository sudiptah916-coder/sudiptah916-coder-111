export interface SectionConfig {
  id: string;
  name: string;
  visible: boolean;
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  desc: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  name: string;
  category: string;
  col1_img1: string;
  col1_img2: string;
  col2_img: string;
}

export interface CustomWidget {
  id: string;
  type: 'social' | 'badge' | 'text' | 'sphere' | 'glow';
  label: string;
  content: string;
  x: number;
  y: number;
}

export interface PortfolioData {
  hero: {
    title: string;
    subText: string;
    avatarUrl: string;
    magnetConfig: {
      padding: number;
      strength: number;
    };
  };
  about: {
    title: string;
    bioText: string;
    moonUrl: string;
    objectUrl: string;
    legoUrl: string;
    groupUrl: string;
  };
  services: {
    title: string;
    items: ServiceItem[];
  };
  projects: {
    title: string;
    items: ProjectItem[];
  };
}

export interface BuilderState {
  isEditing: boolean;
  sections: SectionConfig[];
  stylePreset: {
    bg: string;
    headingGradient: string;
    magnetStrength: number;
    headingText: string;
  };
  widgets: CustomWidget[];
}

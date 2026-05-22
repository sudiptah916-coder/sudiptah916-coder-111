import { PortfolioData, SectionConfig, CustomWidget } from './types';

export const initialSections: SectionConfig[] = [
  { id: 'hero', name: 'Hero Section', visible: true },
  { id: 'marquee', name: 'Marquee Showcase', visible: true },
  { id: 'about', name: 'About Shine', visible: true },
  { id: 'services', name: 'Creative Services', visible: true },
  { id: 'projects', name: 'Project Stacks', visible: true },
];

export const initialPortfolioData: PortfolioData = {
  hero: {
    title: "Shine — Website Designer",
    subText: "a digital creator driven by crafting immersive, high-end, and conversion-focused websites",
    avatarUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4",
    magnetConfig: {
      padding: 150,
      strength: 3
    }
  },
  about: {
    title: "About me",
    bioText: "With more than five years of experience in craft, i focus on high-fidelity web design, custom frontend interactions, and product engineering, i truly enjoy creating high-converting websites that stand out and scale. Let's build something incredible together!",
    moonUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    objectUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    legoUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    groupUrl: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
  },
  services: {
    title: "Services",
    items: [
      {
        id: 's1',
        num: '01',
        title: 'Bespoke UI/UX Design',
        desc: 'Designing clean, modern, and high-converting layouts with rigorous attention to responsive typography, layout structure, and pixel-prefect user experience.'
      },
      {
        id: 's2',
        num: '02',
        title: 'Frontend Engineering',
        desc: 'Writing optimized React, TypeScript, and Tailwind CSS code with dynamic animations that bring static mockups into performant interactive realities.'
      },
      {
        id: 's3',
        num: '03',
        title: '3D & Motion integration',
        desc: 'Incorporating stunning spatial 3D elements, motion graphics, and rich interactive components that add unmatched aesthetic depth and digital luxury to your brand.'
      },
      {
        id: 's4',
        num: '04',
        title: 'Brand Systems',
        desc: 'Cohesive systemic design including logos, custom icon families, design guidelines, and typography pairings matching your target audience perfectly.'
      },
      {
        id: 's5',
        num: '05',
        title: 'Conversion Audit',
        desc: 'Evaluating current user flow patterns and page performance to refine speed, restructure visual hierarchy, and boost overall conversions.'
      }
    ]
  },
  projects: {
    title: "Project",
    items: [
      {
        id: 'p1',
        num: '01',
        name: 'Nextlevel Studio',
        category: 'Live Website Design',
        col1_img1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
        col1_img2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
        col2_img: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85'
      },
      {
        id: 'p2',
        num: '02',
        name: 'Aura Premium Branding',
        category: 'Interactive Web Mockup',
        col1_img1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
        col1_img2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
        col2_img: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85'
      },
      {
        id: 'p3',
        num: '03',
        name: 'Solaris Digital',
        category: 'Client Web Application',
        col1_img1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
        col1_img2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
        col2_img: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85'
      }
    ]
  }
};

export const marqueeGifs = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif"
];

export const initialWidgets: CustomWidget[] = [
  {
    id: 'w1',
    type: 'badge',
    label: 'Interactive Capsule',
    content: '★ SHOOTING STAR WEB AWARD',
    x: 10,
    y: 12
  },
  {
    id: 'w2',
    type: 'social',
    label: 'Dribbble Link',
    content: '🏀 @shine_designs',
    x: 82,
    y: 8
  }
];


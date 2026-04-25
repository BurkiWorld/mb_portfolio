export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  category: string;
  link?: string;
  tools?: string[];
  role?: string;
  client?: string;
  duration?: string;
  fullDescription?: {
    overview: string;
    challenge?: string;
    solution?: string;
    results?: string;
  };
  additionalImages?: string[];
  videos?: { url: string; title: string }[];
  collaborators?: Array<string | { name: string; url: string }>;
}

interface CategoryData {
  name: string;
  color: string;
  projects: Project[];
}

export const projectsData: Record<string, CategoryData> = {
  fotografie: {
    name: 'Fotografie',
    color: '#f59e0b',
    projects: [
      {
        "id": "portrait-fokus",
        "title": "Portrait Fokus+",
        "description": "Schwarzweiss-Portraits mit Fokus auf Detailreichtum und Lichtsetzung.",
        "imageUrl": "/images/portraits_fokus/JantienAnnelou.jpg",
        "date": "Oktober 2024",
        "category": "Portrait Fotografie",
        "tools": ["Nikon D5500", "Nikkor 50mm f/1.4", "Photoshop"],
        "role": "Fotograf & Editor",
        "client": "Hochschule Luzern Design, Film & Kunst",
        "duration": "2 Wochen",
        "fullDescription": {
          "overview": "Im Fokus+ Modul der HSLU wurden Grundlagen der Fotografiegeschichte sowie verschiedene fotografische Techniken vermittelt. Als Abschluss entstand ein eigenes Portraitprojekt. Ziel war es, ausdrucksstarke und detailreiche Schwarzweiss-Portraits zu erstellen, die durch Lichtführung und Klarheit überzeugen. Für die Aufnahmen wurde ein schwarzer Vorhang als Hintergrund verwendet und mit Profoto-Blitzlicht gearbeitet, um gezielte Kontraste zu setzen. In der Nachbearbeitung in Photoshop wurde die Schärfe zusätzlich verstärkt. Entstanden ist eine Serie von präzisen, kontrastreichen Portraits mit starkem Fokus auf Details und Ausdruck.",
          "challenge": "",
          "solution": "",
          "results": ""
        },
        additionalImages: [
          '/images/portraits_fokus/JantienA4.jpg',
          '/images/portraits_fokus/AnnelouA4.jpg',
          '/images/portraits_fokus/PasciA4.jpg',
          '/images/portraits_fokus/YvesA4.jpg',
          '/images/portraits_fokus/MikeA4.jpg',
        ],
      },
      {
        "id": "portraits-ece24",
        "title": "Vereins Portraits EC Emmenbrücke 2024",
        "description": "Dynamische Vereins- und Spielerportraits mit experimenteller Licht- und Rauchinszenierung.",
        "imageUrl": "/images/portraits_ece24/_DSC0114klein.jpg",
        "date": "Oktober 2024",
        "category": "Portrait Fotografie",
        "tools": ["Nikon D5500", "Nikkor 50mm f/1.4", "Photoshop"],
        "role": "Fotograf & Editor",
        "client": "Einrad Club Emmenbrücke",
        "duration": "1 Tag",
        "fullDescription": {
          "overview": "Für den Einrad Club Emmenbrücke entstanden Vereins-, Mannschafts- und Einzelportraits für die Website und Social Media. Die Herausforderung bestand darin, klassische Vereinsfotos mit einem modernen und auffälligen Look zu kombinieren. Ein schwarzer Vorhang diente als Hintergrund. Mithilfe einer Rauchmaschine wurde eine atmosphärische Rauchkulisse erzeugt, die zusätzlich vom Boden aus beleuchtet wurde, um Tiefe und Dynamik zu schaffen. Es entstand eine vielseitige Bildserie mit starkem visuellen Charakter, die den Verein modern und professionell präsentiert.",
          "challenge": "",
          "solution": "",
          "results": ""
        },
        additionalImages: [
          '/images/portraits_ece24/_DSC0165klein.jpg',
          '/images/portraits_ece24/_DSC0171klein.jpg',
          '/images/portraits_ece24/_DSC0177klein.jpg',
          '/images/portraits_ece24/_DSC0198klein.jpg',
        ],
      },
      {
        "id": "portraits-ece25",
        "title": "Vereins Portraits EC Emmenbrücke 2025",
        "description": "Vereinsportraits mit starker digitaler Nachbearbeitung.",
        "imageUrl": "/images/portraits_ece25/BH_all.jpg",
        "date": "Oktober 2025",
        "category": "Portrait Fotografie",
        "tools": ["Canon", "50mm", "Photoshop"],
        "role": "Fotograf & Editor",
        "client": "Einrad Club Emmenbrücke",
        "duration": "1 Tag",
        "fullDescription": {
          "overview": "Auch 2025 durfte ich erneut die Vereins-, Mannschafts- und Spielerportraits für den Einrad Club Emmenbrücke umsetzen. Ziel war es, die Bildsprache weiterzuentwickeln und eine noch experimentellere visuelle Wirkung zu erzielen. Es wurde vorallem mit digitalen Techniken in Photoshop gearbeitet, um eine stimmige und kreative Gesamtwirkung zu erzeugen. Die entstandene Serie kombiniert reale Inszenierung mit digitaler Veredelung und hebt sich durch ihren experimentellen Look klar von klassischen Vereinsportraits ab.",
          "challenge": "",
          "solution": "",
          "results": ""
        },
        additionalImages: [
          '/images/portraits_ece25/Annelou.jpg',
          '/images/portraits_ece25/Jantien.jpg',
          '/images/portraits_ece25/Mike.jpg',
          '/images/portraits_ece25/BH1.jpg',
          '/images/portraits_ece25/Pasci.jpg',
        ],
      },
      {
        id: 'architectural-studies',
        title: 'Architectural Studies',
        description: 'Modern architecture through a minimal lens.',
        imageUrl: 'https://images.unsplash.com/photo-1665043548178-8e606eca11eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBtaW5pbWFsfGVufDF8fHx8MTc3NTE2NTMzNXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'October 2025',
        category: 'Architectural Fotografie',
        tools: ['Phase One', 'Tilt-Shift Lenses', 'Capture One'],
        role: 'Architectural Photographer',
        client: 'Architecture Firms',
        duration: '9 months',
        fullDescription: {
          overview: 'A minimalist approach to architectural fotografie, focusing on form, light, and geometric composition. This series explores how modern buildings interact with their environment and create visual poetry.',
          challenge: 'Architectural fotografie requires perfect lighting and often means working around building schedules and weather conditions. Capturing the essence of a structure while maintaining artistic vision is always a balance.',
          solution: 'Careful planning and multiple site visits at different times of day ensured optimal lighting. Using tilt-shift lenses allowed for precise control over perspective and focus.',
          results: 'The work has been featured in architectural publications and used by architecture firms for their portfolios and marketing materials.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1080',
          'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1080',
        ],
      },
    ],
  },
  webdev: {
    name: 'Web Development',
    color: '#3b82f6',
    projects: [
      {
        id: 'ecommerce-platform',
        title: 'E-Commerce Platform',
        description: 'Modern e-commerce solution with seamless user experience and real-time inventory.',
        imageUrl: 'https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBkZXNrJTIwbGFwdG9wfGVufDF8fHx8MTc3NTIwNzU0NHww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'February 2026',
        category: 'E-Commerce',
        link: 'https://example.com',
        tools: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
        role: 'Lead Developer',
        client: 'Retail Client',
        duration: '6 months',
        collaborators: [
          { name: 'Sarah Johnson', url: 'https://example.com/sarah' },
          { name: 'Mike Chen', url: 'https://example.com/mike' }
        ],
        fullDescription: {
          overview: 'A full-featured e-commerce platform built from scratch, featuring real-time inventory management, secure payment processing, and an intuitive admin dashboard. The platform handles thousands of products and processes hundreds of transactions daily.',
          challenge: 'Building a scalable solution that could handle high traffic during sales events while maintaining fast load times and secure transactions. Integration with existing inventory systems was also complex.',
          solution: 'Implemented a microservices architecture with React for the frontend and Node.js for the backend. Used Redis for caching and PostgreSQL for data persistence. Implemented comprehensive testing and CI/CD pipelines.',
          results: 'The platform launched successfully and has processed over $2M in transactions in the first quarter. Page load times average under 2 seconds, and the client reported a 40% increase in conversion rates.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1080',
          'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1080',
        ],
        videos: [
          {
            url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            title: 'Platform Demo & Walkthrough'
          }
        ],
      },
      {
        id: 'mobile-app-interface',
        title: 'Mobile App Interface',
        description: 'Responsive mobile application with intuitive navigation and elegant design.',
        imageUrl: 'https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc1MjEwMDA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'November 2025',
        category: 'Mobile Development',
        link: '#',
        tools: ['React Native', 'TypeScript', 'Firebase', 'Redux'],
        role: 'Mobile Developer',
        client: 'Tech Startup',
        duration: '4 months',
        fullDescription: {
          overview: 'A cross-platform mobile application that delivers a native-like experience on both iOS and Android. The app features offline functionality, push notifications, and seamless data synchronization.',
          challenge: 'Creating a truly native experience using React Native while maintaining a single codebase. Performance optimization for lower-end devices was crucial.',
          solution: 'Utilized React Native best practices including lazy loading, code splitting, and optimized rendering. Implemented proper state management with Redux and offline-first architecture with Firebase.',
          results: 'The app has been downloaded over 50,000 times with a 4.7-star rating. Users praise the smooth performance and intuitive interface.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1080',
          'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1080',
        ],
      },
      {
        id: 'dashboard-analytics',
        title: 'Dashboard Analytics',
        description: 'Data visualization dashboard for complex analytics and reporting.',
        imageUrl: 'https://images.unsplash.com/photo-1567003762442-2078a0da1cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzc1MjI4NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'September 2025',
        category: 'Data Visualization',
        link: '#',
        tools: ['React', 'D3.js', 'Recharts', 'Python', 'FastAPI'],
        role: 'Full-Stack Developer',
        client: 'Enterprise Client',
        duration: '5 months',
        fullDescription: {
          overview: 'An enterprise analytics dashboard that processes and visualizes millions of data points in real-time. Features customizable widgets, export capabilities, and role-based access control.',
          challenge: 'Rendering large datasets without performance degradation while maintaining interactive visualizations. Complex data aggregation and transformation needed to happen in real-time.',
          solution: 'Implemented virtualization for large data tables, used web workers for heavy computations, and optimized database queries with proper indexing. Created a flexible widget system for customization.',
          results: 'The dashboard is now used by over 500 employees across the organization. Processing time for reports decreased by 80%, and decision-makers have real-time access to critical business metrics.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1080',
          'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1080',
        ],
      },
      {
        id: 'saas-platform',
        title: 'SaaS Platform',
        description: 'Scalable cloud-based software solution with enterprise features.',
        imageUrl: 'https://images.unsplash.com/photo-1665043548178-8e606eca11eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBtaW5pbWFsfGVufDF8fHx8MTc3NTE2NTMzNXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'July 2025',
        category: 'SaaS Development',
        link: '#',
        tools: ['Next.js', 'GraphQL', 'Docker', 'Kubernetes', 'MongoDB'],
        role: 'Technical Lead',
        client: 'SaaS Startup',
        duration: '8 months',
        fullDescription: {
          overview: 'A comprehensive SaaS platform offering team collaboration tools, project management, and integrations with popular third-party services. Built with scalability and security as top priorities.',
          challenge: 'Designing a multi-tenant architecture that could scale horizontally while keeping data isolated and secure. Integration with numerous third-party APIs required robust error handling.',
          solution: 'Implemented a microservices architecture with GraphQL for flexible data querying. Used Kubernetes for orchestration and auto-scaling. Implemented comprehensive monitoring and alerting.',
          results: 'The platform successfully onboarded 1,000+ companies in the first year. System uptime exceeds 99.9%, and the platform processes millions of API calls daily.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1080',
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1080',
        ],
      },
    ],
  },
  design: {
    name: 'Design',
    color: '#891814',
    projects: [
      {
        id: 'brand-identity',
        title: 'Brand Identity System',
        description: 'Complete brand identity with logo, colors, and visual guidelines.',
        imageUrl: 'https://images.unsplash.com/photo-1633533451997-8b6079082e3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwZGVzaWdufGVufDF8fHx8MTc3NTEyMjE3NHww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'January 2026',
        category: 'Brand Design',
        tools: ['Figma', 'Illustrator', 'After Effects'],
        role: 'Brand Designer',
        client: 'Tech Startup',
        duration: '3 months',
        collaborators: [
          { name: 'Anna Schmidt', url: 'https://example.com/anna' },
          { name: 'Max Müller', url: 'https://example.com/max' }
        ],
        fullDescription: {
          overview: 'A comprehensive brand identity system created for a technology startup, including logo design, color palette, typography system, and complete brand guidelines. The identity needed to feel modern, trustworthy, and innovative.',
          challenge: 'Creating a distinctive brand identity in the crowded tech space while ensuring it would work across digital and physical applications. The brand needed to appeal to both B2B and B2C audiences.',
          solution: 'Conducted extensive market research and competitor analysis. Developed multiple concepts and refined based on stakeholder feedback. Created a flexible design system that maintains consistency across all touchpoints.',
          results: 'The new brand identity successfully launched across all company channels. Brand recognition increased by 60% in post-launch surveys, and the client received positive feedback from investors and customers.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1080',
          'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=1080',
        ],
      },
      {
        id: 'geometric-patterns',
        title: 'Geometric Patterns',
        description: 'Abstract geometric designs exploring form and composition.',
        imageUrl: 'https://images.unsplash.com/photo-1595411425732-e69c1abe2763?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW9tZXRyaWMlMjBkZXNpZ24lMjBwYXR0ZXJufGVufDF8fHx8MTc3NTIyODYyOXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'October 2025',
        category: 'Abstract Design',
        tools: ['Illustrator', 'Processing', 'Blender'],
        role: 'Visual Designer',
        client: 'Personal Project',
        duration: '2 months',
        fullDescription: {
          overview: 'An exploration of geometric forms and patterns, creating abstract compositions that balance complexity with simplicity. This project experiments with symmetry, color theory, and mathematical precision.',
          challenge: 'Creating visually interesting patterns that maintain mathematical precision while feeling organic and aesthetically pleasing. Finding the right balance between order and chaos.',
          solution: 'Used a combination of traditional design tools and generative design techniques. Wrote custom scripts in Processing to generate base patterns, then refined them manually in Illustrator.',
          results: 'The patterns have been licensed for use in various commercial applications including textiles, packaging, and digital backgrounds. Several pieces were exhibited in a local design showcase.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1080',
          'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1080',
        ],
      },
      {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        description: 'User interface designs focused on usability and visual appeal.',
        imageUrl: 'https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc1MjEwMDA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'August 2025',
        category: 'UI/UX Design',
        tools: ['Figma', 'Sketch', 'Principle', 'Maze'],
        role: 'UI/UX Designer',
        client: 'Financial Services',
        duration: '4 months',
        fullDescription: {
          overview: 'Complete UI/UX redesign of a financial services application, focusing on simplifying complex workflows and improving accessibility. The design needed to make financial management feel approachable and intuitive.',
          challenge: 'Financial applications often feel overwhelming with dense information and complex interactions. The challenge was to simplify without losing functionality, and ensure the design was accessible to users of all technical abilities.',
          solution: 'Conducted user research including interviews and usability testing. Created user personas and journey maps. Designed a clean, component-based interface with clear information hierarchy and progressive disclosure.',
          results: 'Post-launch metrics showed a 45% reduction in support tickets and a 35% increase in user engagement. User satisfaction scores improved from 6.2 to 8.7 out of 10.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1080',
          'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1080',
        ],
      },
      {
        id: 'creative-toolkit',
        title: 'Creative Toolkit',
        description: 'Design system and component library for rapid prototyping.',
        imageUrl: 'https://images.unsplash.com/photo-1709803312782-0c3b175875ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMHRvb2xzfGVufDF8fHx8MTc3NTIyODYyOXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'May 2025',
        category: 'Design Systems',
        tools: ['Figma', 'Storybook', 'React', 'Tailwind CSS'],
        role: 'Design System Lead',
        client: 'Design Agency',
        duration: '6 months',
        fullDescription: {
          overview: 'A comprehensive design system and component library built to standardize design across multiple products and teams. Includes UI components, design tokens, patterns, and extensive documentation.',
          challenge: 'Creating a system flexible enough to accommodate different product needs while maintaining consistency. Ensuring adoption across multiple teams with varying levels of design system experience.',
          solution: 'Built the system collaboratively with input from designers and developers. Created extensive documentation and live examples. Implemented automated testing and version control for components.',
          results: 'Design and development time decreased by 40% for projects using the system. Consistency across products improved significantly, and the system has been adopted by 8 different product teams.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1561070791-36c11767b26a?w=1080',
          'https://images.unsplash.com/photo-1600267185393-e158a98703de?w=1080',
        ],
      },
    ],
  },
  other: {
    name: 'Other Projects',
    color: '#10b981',
    projects: [
      {
        id: 'creative-experiments',
        title: 'Creative Experiments',
        description: 'Experimental projects pushing creative boundaries.',
        imageUrl: 'https://images.unsplash.com/photo-1567003762442-2078a0da1cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzc1MjI4NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'March 2026',
        category: 'Experimental',
        tools: ['Various'],
        role: 'Creator',
        client: 'Personal Project',
        duration: 'Ongoing',
        fullDescription: {
          overview: 'A collection of experimental works exploring new techniques, technologies, and creative processes. These projects serve as a playground for testing ideas without the constraints of client requirements.',
          challenge: 'Balancing creative exploration with producing meaningful outcomes. Knowing when an experiment is complete versus when it needs more refinement.',
          solution: 'Set specific learning goals for each experiment and time-boxed the exploration phase. Documented learnings and applied successful techniques to client work.',
          results: 'Several experiments led to innovative solutions that were later applied to client projects. The experimental work keeps creative skills sharp and provides inspiration.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1549289524-06cf8837ace5?w=1080',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1080',
        ],
      },
      {
        id: 'collaborative-work',
        title: 'Collaborative Work',
        description: 'Projects created in collaboration with other creative professionals.',
        imageUrl: 'https://images.unsplash.com/photo-1709803312782-0c3b175875ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMHRvb2xzfGVufDF8fHx8MTc3NTIyODYyOXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'December 2025',
        category: 'Collaboration',
        tools: ['Various'],
        role: 'Collaborator',
        client: 'Various',
        duration: '6 months',
        collaborators: [
          { name: 'Julia Weber', url: 'https://example.com/julia' },
          'Thomas Klein',
          { name: 'Lisa Hoffmann', url: 'https://example.com/lisa' }
        ],
        fullDescription: {
          overview: 'A series of collaborative projects working with other designers, developers, and artists. These projects combine different skillsets and perspectives to create work that wouldn\'t be possible individually.',
          challenge: 'Coordinating across different working styles, timezones, and creative visions. Ensuring everyone\'s contributions are valued while maintaining project cohesion.',
          solution: 'Established clear communication protocols and used collaborative tools effectively. Regular check-ins and shared documentation kept everyone aligned.',
          results: 'The collaborative projects resulted in award-winning work and established valuable professional relationships that continue to generate new opportunities.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1080',
          'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1080',
        ],
      },
      {
        id: 'personal-projects',
        title: 'Personal Projects',
        description: 'Side projects and passion work exploring new ideas.',
        imageUrl: 'https://images.unsplash.com/photo-1665043548178-8e606eca11eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBtaW5pbWFsfGVufDF8fHx8MTc3NTE2NTMzNXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'September 2025',
        category: 'Personal',
        tools: ['Mixed Media'],
        role: 'Creator',
        client: 'Personal',
        duration: 'Ongoing',
        fullDescription: {
          overview: 'Personal passion projects that explore interests outside of regular client work. These projects allow for complete creative freedom and often lead to unexpected discoveries.',
          challenge: 'Finding time and energy for personal projects while managing client work and other responsibilities. Maintaining motivation on long-term projects without external deadlines.',
          solution: 'Scheduled dedicated time for personal projects and treated them with the same importance as client work. Breaking larger projects into smaller milestones helped maintain momentum.',
          results: 'Personal projects have led to new skills, portfolio pieces, and even new client opportunities. They provide balance and prevent creative burnout.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1080',
          'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=1080',
        ],
      },
      {
        id: 'research-development',
        title: 'Research & Development',
        description: 'Exploring emerging technologies and methodologies.',
        imageUrl: 'https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBkZXNrJTIwbGFwdG9wfGVufDF8fHx8MTc3NTIwNzU0NHww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'June 2025',
        category: 'R&D',
        tools: ['Emerging Technologies'],
        role: 'Researcher',
        client: 'Self-Directed',
        duration: 'Ongoing',
        fullDescription: {
          overview: 'Ongoing research into emerging technologies, design methodologies, and creative techniques. This work focuses on staying ahead of industry trends and developing expertise in cutting-edge tools.',
          challenge: 'The rapidly changing technology landscape makes it difficult to choose which areas to focus on. Balancing depth of knowledge with breadth of exploration.',
          solution: 'Identified key areas of interest aligned with career goals and market demand. Created a structured learning plan with hands-on projects to apply new knowledge.',
          results: 'Developed expertise in several emerging technologies that have become valuable assets in client work. Published articles sharing insights and positioned as a thought leader in specific areas.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1080',
          'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=1080',
        ],
      },
    ],
  },
};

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
  photography: {
    name: 'Photography',
    color: '#f59e0b',
    projects: [
      {
        id: 'landscape-series',
        title: 'Landscape Series',
        description: 'Capturing the beauty of nature through stunning landscape photography.',
        imageUrl: 'https://images.unsplash.com/photo-1685466881466-c482f3d940c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzUxNDU2ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'March 2026',
        category: 'Landscape Photography',
        tools: ['Canon EOS R5', 'Lightroom', 'Photoshop'],
        role: 'Photographer & Editor',
        client: 'Personal Project',
        duration: '3 months',
        fullDescription: {
          overview: 'This landscape series explores the raw beauty of nature across different seasons and locations. Each photograph captures a unique moment in time, showcasing the interplay of light, color, and natural forms.',
          challenge: 'The main challenge was to capture landscapes in their most dramatic moments, which often required waiting for the perfect lighting conditions and weather. Many shots were taken during golden hour or in challenging weather conditions.',
          solution: 'I developed a systematic approach to location scouting and timing, using weather apps and sunrise/sunset calculators to plan each shoot. Multiple visits to locations ensured I could capture the perfect moment.',
          results: 'The series has been featured in several photography publications and exhibitions. The work demonstrates technical mastery of landscape photography while maintaining an artistic and emotional connection to nature.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1080',
          'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1080',
        ],
      },
      {
        id: 'urban-exploration',
        title: 'Urban Exploration',
        description: 'Street photography documenting city life and architecture.',
        imageUrl: 'https://images.unsplash.com/photo-1762436933065-fe6d7f51d4f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3NTIyNjkwMXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'January 2026',
        category: 'Street Photography',
        tools: ['Sony A7 III', 'Prime Lenses', 'Capture One'],
        role: 'Street Photographer',
        client: 'Personal Project',
        duration: '6 months',
        fullDescription: {
          overview: 'An ongoing documentation of urban life, capturing candid moments and the unique character of city streets. This project focuses on the intersection of architecture, people, and daily life.',
          challenge: 'Street photography requires quick reflexes and the ability to anticipate moments before they happen. Balancing respect for subjects with capturing authentic moments was crucial.',
          solution: 'I spent extensive time in specific neighborhoods to become a familiar presence, allowing for more natural interactions and authentic captures. Using smaller, less conspicuous equipment helped maintain the candid nature of the work.',
          results: 'The project has garnered attention on social media and led to commissioned work for urban development publications. The series authentically captures the pulse of modern city life.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1080',
          'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1080',
        ],
      },
      {
        id: 'portrait-collection',
        title: 'Portrait Collection',
        description: 'Artistic portraits capturing emotion and personality.',
        imageUrl: 'https://images.unsplash.com/photo-1660018322118-184703f102fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBob3RvZ3JhcGh5JTIwYXJ0aXN0aWN8ZW58MXx8fHwxNzc1MjI4NjI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'December 2025',
        category: 'Portrait Photography',
        tools: ['Fujifilm GFX 100', 'Studio Lighting', 'Photoshop'],
        role: 'Portrait Photographer',
        client: 'Various Editorial Clients',
        duration: '12 months',
        fullDescription: {
          overview: 'A collection of environmental and studio portraits that explore the unique stories and personalities of diverse subjects. Each portrait aims to reveal something deeper about the individual beyond their appearance.',
          challenge: 'Creating a comfortable environment where subjects could be themselves while maintaining creative direction and achieving the desired artistic vision.',
          solution: 'I developed a conversational approach to portrait sessions, spending time getting to know subjects before shooting. This rapport-building resulted in more authentic and powerful portraits.',
          results: 'Several portraits from this collection have won awards and been published in editorial magazines. Clients praised the authentic and emotionally resonant quality of the work.',
        },
        additionalImages: [
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1080',
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1080',
        ],
      },
      {
        id: 'architectural-studies',
        title: 'Architectural Studies',
        description: 'Modern architecture through a minimal lens.',
        imageUrl: 'https://images.unsplash.com/photo-1665043548178-8e606eca11eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBtaW5pbWFsfGVufDF8fHx8MTc3NTE2NTMzNXww&ixlib=rb-4.1.0&q=80&w=1080',
        date: 'October 2025',
        category: 'Architectural Photography',
        tools: ['Phase One', 'Tilt-Shift Lenses', 'Capture One'],
        role: 'Architectural Photographer',
        client: 'Architecture Firms',
        duration: '9 months',
        fullDescription: {
          overview: 'A minimalist approach to architectural photography, focusing on form, light, and geometric composition. This series explores how modern buildings interact with their environment and create visual poetry.',
          challenge: 'Architectural photography requires perfect lighting and often means working around building schedules and weather conditions. Capturing the essence of a structure while maintaining artistic vision is always a balance.',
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
    color: '#a855f7',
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

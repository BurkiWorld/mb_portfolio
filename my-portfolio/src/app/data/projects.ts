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
  videos?: { url: string; title: string; type: string }[];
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
        id: 'tierfotografie',
        title: 'Tierfotografie',
        description: 'Tieren in ihrer natürlichen Umgebung von Sri Lanka.',
        imageUrl: '',
        date: 'Juli 2024',
        category: 'Tierfotografie',
        tools: ["Nikon D5500", "Nikkor 300mm f/4.5", "Lightroom"],
        role: 'Fotograf',
        client: 'Ferienreise',
        duration: '3 Wochen',
        fullDescription: {
          overview: '',
          challenge: '',
          solution: '',
          results: '',
        },
        additionalImages: [
          '',
          '',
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
            title: 'Platform Demo & Walkthrough',
            type: 'normal'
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
        id: 'mb-draft',
        title: 'MB Draft',
        description: 'Erste erfahrung mit erstellung von Grafischen Elementen.',
        imageUrl: '/images/mbDraft/Sonnenuntergang MB Draft_v3.png',
        date: '2020 - 2021',
        category: 'Brand Design',
        tools: ['Gimp2.0', 'PowerPoint', 'Cinema 4D'],
        role: 'Brand Designer',
        client: 'Eigenes Projekt',
        duration: '1 Jahr',
        links: [{ 'url': 'https://mbdraft.myspreadshop.ch/', 'label': 'MB Draft Shop' }],
        collaborators: [
        ],
        fullDescription: {
          overview: 'Bereits als ich klein war habe ich mit Farben und Leinwand gemahlt. Mit dem Technischen Know-How auf dem Computer und der Freien Zeit der Corona Pandemie, wollte ich eigene Textilien kreieren. Und so bekann ich mit Fonts und Formen auf Gimp2.0 und Powerpoint zu experimentieren. Es entstanden viele bunte und abstrakte Designs, die ich auf T-Shirts, Hoodies drucken liess. Es war eine spannende Reise in die Welt des Grafikdesigns und der Textilproduktion, die meine Kreativität beflügelte und mir wertvolle Einblicke in den Designprozess gab. Die Textilien lies ich auf Spreadshirt drucken, wo ich auch einen eigenen Shop eröffnete, um meine Designs zu verkaufen.',
          challenge: 'Die größte Herausforderung bestand darin, mit begrenzten Ressourcen und ohne formale Design-Ausbildung eine kohärente und ansprechende visuelle Identität zu schaffen. Es waren viele Iterationen und Fehlversuche nötig, bis ich ein Design fand, das wirklich zu mir und meiner Vision passte. Zudem war die technische Umsetzung mit GIMP und PowerPoint anspruchsvoll, da diese Tools nicht speziell für professionelles Grafikdesign ausgelegt sind. Hinzu kam die notwendige Optimierung für den Textildruck, um sicherzustellen, dass Farben und Details präzise auf den Stoff übertragen werden.',
          solution: 'Ich begann Fotografien in Shilouetten umzuwandeln und mit diesem weiter experimentierte. Um möglichst scharfe Bilder zu erhalten wurden die Bilder im GIMP mit sehr hohen Auflösung erstellt.',
          results: 'Aus ein, zwei Logos und zwei, drei Textilbestellungen wurde nach und nach eine Marke aufgebaut. Es entstanden eine Instagram-Seite, ein Spreadshirt-Shop sowie eine kleine, aber feine Community von Menschen, die meine Designs tragen und unterstützen. Es war eine unglaublich bereichernde Erfahrung, die mir nicht nur gestalterische Fähigkeiten vermittelt hat, sondern mir auch gezeigt hat, wie man mit Leidenschaft und Durchhaltevermögen eine kreative Vision zum Leben erweckt. Dies hat meine Liebe zum Design vertieft und mich dazu inspiriert, weiterhin neue kreative Projekte zu verfolgen. Zudem habe ich die Welt der 3D-Grafik mit Cinema 4D erkundet, um mein Marketing weiterzuentwickeln und zu verfeinern. Es war eine spannende Reise, die meine kreativen Fähigkeiten erweitert und mir wertvolle Einblicke in die Welt des Grafikdesigns gegeben hat.',
        },
        additionalImages: [
          '/images/mbDraft/60F07AAC-B0CD-4B66-B86C-35413CD60F07.jpg',
          '/images/mbDraft/A9EEA94E-113A-4420-9A76-B111175BA1EB.jpg',
          '/images/mbDraft/Enlight56.jpg',
          '/images/mbDraft/Enlight57.jpg',
          '/images/mbDraft/Enlight59.jpg',
        ],
        videos: [
          {
            url: "../images/mbDraft/MB_Light_Balls_ton_kurz_1080x1920_v.2.mp4",
            title: 'MB Draft Werbevideo',
            type: 'short'
          }
        ],
      },
      {
        id: 'easy-optik',
        title: 'Easy Optik',
        description: 'Für die damalige Firma Easy Optik, durfte ich den Content für die Social Media Kanäle erstellen.',
        imageUrl: '/images/easyOptik/DSC_0221.JPG',
        date: '2021',
        category: 'Werbung & Produktfotografie',
        tools: ['Illustrator', 'Photoshop', 'After Effects', 'Premiere Pro'],
        role: 'Visual Designer',
        client: 'Easy Optik by Megaoptik AG',
        duration: '1 Jahr',
        fullDescription: {
          overview: 'Als meine Schwester die Möglichkeit bekam, die neu eröffnete Filiale von easyOptik zu leiten, und ich durch die Corona-Pandemie viel Zeit hatte, bot es sich an, dass ich den Content für die Social-Media-Kanäle des Unternehmens erstellen konnte. Dabei entstanden Produktfotos, Werbevideos und Social-Media-Posts. Es war eine spannende Erfahrung, die mir nicht nur gestalterische Fähigkeiten vermittelt, sondern mir auch die Welt der Produktinszenierung nähergebracht hat.Gleichzeitig bot sich mir die Möglichkeit, meine Kreativität in einem kommerziellen Kontext einzusetzen und wertvolle Einblicke in die Welt des Werbedesigns zu gewinnen.',
          challenge: 'Die größte Herausforderung bestand darin, dass der Style Guide bereits schon da war. Also musste ich mit den bestehenden Farben, Fonts und Grafiken arbeiten. Es war eine spannende Herausforderung, die es erforderte, kreative Lösungen zu finden, um ansprechenden Content zu erstellen, der dennoch den bestehenden Style Guide respektiert. Auch die Produktfotografie war eine neue Erfahrung für mich, da es wichtig war, die Brillen so zu inszenieren, dass sie attraktiv und verkaufsfördernd wirken. Ich bedauere, dass ich keine Bilder von den Produkten gemachte habe, bei denen Models diese Brillen tragen, da dies sicherlich eine noch ansprechendere Präsentation ermöglicht hätte.',
          solution: 'Für gelungene Animierte Posts habe ich After Effects und Premiere Pro verwendet, um die statischen Designs zum Leben zu erwecken. Es war eine spannende Reise, die meine kreativen Fähigkeiten erweitert und mir wertvolle Einblicke in die Welt des Werbedesigns gegeben hat.',
          results: 'Ich bin mit meinem ersten Bezahlten Werbeprojekt sehr zufrieden. Es war eine unglaublich bereichernde Erfahrung, die mir nicht nur neue Tools und Techniken vermittelt hat, sondern mir auch gezeigt hat, dass man mit Kreativität in der Werbewelt wirklich etwas bewirken kann.',
        },
        additionalImages: [
          '/images/easyOptik/DSC_0232.jpg',
          '/images/easyOptik/DSC_0439.jpg',
        ],
        videos: [
          {
            url: "/images/easyOptik/EasyOptik_Laden_v3_1080p25f.mp4",
            title: 'Filialvideo Easy Optik',
            type: 'normal'
          },
          {
            url: "/images/easyOptik/EasyOptik_Aktion_1080x1920_Finale_nurWeb.mp4",
            title: 'Aktionsvideo Easy Optik',
            type: 'short'
          },
          {
            url: "/images/easyOptik/EasyOptik_50P_1080x1920_Finale.mp4",
            title: '50% Easy Optik',
            type: 'short'
          }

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

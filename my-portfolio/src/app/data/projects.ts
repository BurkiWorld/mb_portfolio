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
        title: 'Tierfotografie Sri Lanka',
        description: 'Tieren in ihrer natürlichen Umgebung von Sri Lanka.',
        imageUrl: '/images/srilanka/tier1.jpg',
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
          '/images/srilanka/tier1.jpg',
          '/images/srilanka/tier2.jpg',
          '/images/srilanka/tier3.jpg',
          '/images/srilanka/tier4.jpg',
        ],
      },
    ],
  },
  webdev: {
    name: 'Web Development',
    color: '#3b82f6',
    projects: [
      //#region Coming Soon
      {
        id: '',
        title: 'coming soon',
        description: '',
        imageUrl: 'https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBkZXNrJTIwbGFwdG9wfGVufDF8fHx8MTc3NTIwNzU0NHww&ixlib=rb-4.1.0&q=80&w=1080',
        date: '',
        category: '',
        link: '',
        tools: [],
        role: '',
        client: '',
        duration: '',
        collaborators: [
          { name: '', url: '' },
          { name: '', url: '' }
        ],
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
        videos: [
          {
            url: '',
            title: '',
            type: ''
          }
        ],
      },//#endregion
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
        id: '',
        title: 'coming soon',
        description: '',
        imageUrl: 'https://images.unsplash.com/photo-1567003762442-2078a0da1cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzc1MjI4NjI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
        date: '',
        category: '',
        tools: [''],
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
    ],
  },
};

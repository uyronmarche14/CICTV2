export interface ContentData {
  hero: {
    title: string;
    title2: string;
    title3: string;
    subtitle: string;
    description: string;
    primaryButton: {
      text: string;
      link: string;
    };
    secondaryButton: {
      text: string;
      link: string;
    };
  };
  about: {
    title: string;
    subtitle: string;
    description: string;
    features: {
      id: number;
      title: string;
      description: string;
      icon: string;
    }[];
  };
  programs: {
    title: string;
    subtitle: string;
    items: {
      id: number;
      title: string;
      description: string;
      icon: string;
      link?: string;
    }[];
  };
  footer: {
    title: string;
    description: string;
    links: {
      title: string;
      items: {
        text: string;
        link: string;
      }[];
    }[];
    contact: {
      email: string;
      phone: string;
      location: string;
    };
    copyright: string;
  };
}

export const contentData: ContentData = {
  hero: {
    title: "Pagbati!",
    title2: "TECHSKOLARS",
    title3: "TAGUIG",
    subtitle: "College of ICT",
    description: "Welcome to the College of ICT Student Welfare Portal. Explore cutting-edge technology, innovative programs, and transform your future with us.",
    primaryButton: {
      text: "Get Started",
      link: "#programs"
    },
    secondaryButton: {
      text: "Learn More",
      link: "#about"
    }
  },
  about: {
    title: "About CICT",
    subtitle: "Excellence in Technology Education",
    description: "The College of Information and Communications Technology is dedicated to excellence in education, research, and innovation in the rapidly evolving field of technology.",
    features: [
      {
        id: 1,
        title: "Excellence",
        description: "Committed to providing high-quality education and fostering innovation",
        icon: "🏆"
      },
      {
        id: 2,
        title: "Innovation",
        description: "Leading the way in cutting-edge technology and research development",
        icon: "💡"
      },
      {
        id: 3,
        title: "Community",
        description: "Building strong connections between students, faculty, and industry",
        icon: "🤝"
      }
    ]
  },
  programs: {
    title: "Our Programs",
    subtitle: "Comprehensive Academic Offerings",
    items: [
      {
        id: 1,
        title: "Bachelor's Programs",
        description: "Comprehensive undergraduate programs in Computer Science, Information Technology, and Information Systems.",
        icon: "🎓",
        link: "#bachelors"
      },
      {
        id: 2,
        title: "Master's Programs",
        description: "Advanced graduate studies with cutting-edge research opportunities and industry partnerships.",
        icon: "📚",
        link: "#masters"
      },
      {
        id: 3,
        title: "Research Labs",
        description: "State-of-the-art laboratories equipped with modern technology for innovation and discovery.",
        icon: "🔬",
        link: "#research"
      },
      {
        id: 4,
        title: "Industry Partnerships",
        description: "Strong connections with leading tech companies for internships, projects, and career opportunities.",
        icon: "🏢",
        link: "#partnerships"
      }
    ]
  },
  footer: {
    title: "College of Information and Communications Technology",
    description: "Advancing technology education and research for a better future.",
    links: [
      {
        title: "Quick Links",
        items: [
          { text: "About", link: "#about" },
          { text: "Programs", link: "#programs" },
          { text: "Contact", link: "#contact" }
        ]
      },
      {
        title: "Resources",
        items: [
          { text: "Student Portal", link: "#portal" },
          { text: "Faculty", link: "#faculty" },
          { text: "Research", link: "#research" }
        ]
      }
    ],
    contact: {
      email: "cict@university.edu",
      phone: "(123) 456-7890",
      location: "University Campus, Building A"
    },
    copyright: "© 2024 College of Information and Communications Technology. All rights reserved."
  }
};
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

export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface ProgramItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  link?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

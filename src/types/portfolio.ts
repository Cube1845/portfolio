export type TabKey = "home" | "about" | "projects" | "contact";
export type Language = "pl" | "en";

export type LocalizedText = {
  pl: string;
  en: string;
};

export type LocalizedProjectData = {
  topic: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
};

export type ProjectItem = {
  id: string;
  title: string;
  topic: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  stack: string[];
  link?: string;
  localized: LocalizedProjectData;
};

export type TranslationSet = {
  nav: Record<TabKey, string>;
  languageLabel: string;
  home: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    copy: string;
    projectsCta: string;
    contactCta: string;
  };
  about: {
    title: string;
    copy: string;
    cards: { icon: string; title: string; text: string }[];
  };
  projects: {
    title: string;
    copy: string;
    viewProject: string;
    backToList: string;
    topicLabel: string;
    stackLabel: string;
    galleryLabel: string;
    loading: string;
    empty: string;
    readmeLabel: string;
    galleryEmpty: string;
  };
  contact: {
    title: string;
    nameLabel: string;
    emailLabel: string;
    githubLabel: string;
  };
};

import type { Language, TranslationSet } from "../types/portfolio";

const translations: Record<Language, TranslationSet> = {
  pl: {
    nav: {
      home: "Start",
      about: "O mnie",
      projects: "Projekty",
      contact: "Kontakt",
    },
    languageLabel: "Język",
    home: {
      eyebrow: "Portfolio",
      titleLead: "Cześć, jestem",
      titleAccent: "Jakub",
      titleTail: ", full-stack developer.",
      copy: "Buduję aplikacje webowe, dbając o czytelny, testowalny kod i dobre praktyki projektowe, takie jak SOLID.",
      projectsCta: "Zobacz projekty",
      contactCta: "Kontakt",
    },
    about: {
      title: "O mnie",
      copy: "Jestem developerem nastawionym na dostarczanie jakościowego software’u webowego. Moja główna specjalizacja to backend w .NET, ale mocno pracuję też w TypeScript, głównie w Angularze. Bardzo dobrze odnajduję się w pracy z bazami danych, API oraz utrzymaniem czystego, testowalnego kodu.",
      cards: [
        {
          icon: "🧠",
          title: "Backend (.NET) - moja główna specjalizacja",
          text: "Tworzę solidną logikę biznesową, projektuję API i dbam o niezawodność aplikacji od strony serwera.",
        },
        {
          icon: "⚙️",
          title: "TypeScript / Angular",
          text: "Buduję czytelny frontend i dobrze organizuję komunikację między interfejsem a backendem.",
        },
        {
          icon: "🗄️",
          title: "Bazy danych i API",
          text: "Pracowałem z relacyjnymi bazami danych, warstwą dostępu do danych i integracjami REST API.",
        },
        {
          icon: "🧪",
          title: "Czysty i testowalny kod",
          text: "Zależy mi na przejrzystej strukturze projektu, dobrych praktykach i kodzie łatwym do rozwoju.",
        },
        {
          icon: "🌐",
          title: "Silne fundamenty webowe",
          text: "Na co dzień korzystam z HTML, CSS i JavaScript, dzięki czemu sprawnie działam full-stackowo.",
        },
        {
          icon: "🚀",
          title: "Otwartość na naukę",
          text: "Jestem otwarty na nowe technologie i szybko się uczę, jeśli pomaga to budować lepsze produkty.",
        },
      ],
    },
    projects: {
      title: "Projekty",
      copy: "Moje projekty demonstrujące umiejętności rozwiązywania problemów, programowania i tworzenia interaktywnych aplikacji.",
      viewProject: "Otwórz projekt",
      backToList: "← Wróć do listy projektów",
      topicLabel: "Temat",
      stackLabel: "Technologie",
      galleryLabel: "Galeria",
      loading: "Pobieram projekty z GitHub...",
      empty: "Brak projektów do wyświetlenia.",
      readmeLabel: "Opis projektu",
      galleryEmpty:
        "Brak zdjęć. Dodaj pliki do /public/project-gallery i podaj ich ścieżki w manualProjects.ts.",
    },
    contact: {
      title: "Kontakt",
      nameLabel: "Imię i nazwisko",
      emailLabel: "Email",
      githubLabel: "GitHub",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Me",
      projects: "Projects",
      contact: "Contact",
    },
    languageLabel: "Language",
    home: {
      eyebrow: "Portfolio",
      titleLead: "Hi, I'm",
      titleAccent: "Jakub",
      titleTail: ", a full-stack developer.",
      copy: "I build web applications with a focus on clean, testable code and solid engineering practices like SOLID.",
      projectsCta: "See projects",
      contactCta: "Contact",
    },
    about: {
      title: "About me",
      copy: "I am a developer focused on delivering high-quality web software. My main strength is backend development in .NET, and I also work confidently with TypeScript, mainly Angular. I have hands-on experience with databases, APIs, and writing clean, testable code.",
      cards: [
        {
          icon: "🧠",
          title: "Backend (.NET) - primary skill",
          text: "I build robust business logic, design APIs, and keep server-side code reliable and maintainable.",
        },
        {
          icon: "⚙️",
          title: "TypeScript / Angular",
          text: "I create structured frontend applications and keep communication with backend services clean.",
        },
        {
          icon: "🗄️",
          title: "Databases & APIs",
          text: "I have worked with relational databases, data access layers, and REST API integrations.",
        },
        {
          icon: "🧪",
          title: "Clean, testable code",
          text: "I care about architecture, readability, and code that can be safely developed long-term.",
        },
        {
          icon: "🌐",
          title: "Strong web foundations",
          text: "I use HTML, CSS, and JavaScript daily, which helps me deliver across the full web stack.",
        },
        {
          icon: "🚀",
          title: "Open to learning",
          text: "I am eager to learn new tools and technologies whenever they help build better products.",
        },
      ],
    },
    projects: {
      title: "Projects",
      copy: "A showcase of projects demonstrating problem-solving, coding skills, and interactive application development.",
      viewProject: "Open project",
      backToList: "← Back to project list",
      topicLabel: "Topic",
      stackLabel: "Tech stack",
      galleryLabel: "Gallery",
      loading: "Loading projects from GitHub...",
      empty: "No projects to display.",
      readmeLabel: "Project description",
      galleryEmpty:
        "No images yet. Add files to /public/project-gallery and provide paths in manualProjects.ts.",
    },
    contact: {
      title: "Contact",
      nameLabel: "Name",
      emailLabel: "Email",
      githubLabel: "GitHub",
    },
  },
};

export function getTranslations(language: Language): TranslationSet {
  return translations[language];
}

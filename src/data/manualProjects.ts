import type { Language, ProjectItem } from "../types/portfolio";

const projectsData: Omit<
  ProjectItem,
  "topic" | "summary" | "description" | "readme"
>[] = [
  {
    id: "gierki",
    title: "Gierki",
    image: "",
    gallery: [
      "public/project-gallery/Gierki/1.png",
      "public/project-gallery/Gierki/2.png",
      "public/project-gallery/Gierki/3.png",
      "public/project-gallery/Gierki/4.png",
    ],
    stack: ["Angular", ".NET", "SignalR"],
    link: "https://github.com/Cube1845/Gierki",
    localized: {
      topic: { pl: "Kółko i krzyżyk", en: "Tic tac toe" },
      summary: {
        pl: "Moja pierwsza aplikacja - kółko i krzyżyk ",
        en: "My first app - Tic-Tac-Toe",
      },
      description: {
        pl: "Umożliwia grę w kółko i krzyżyk dwóm graczom z dwóch osobnych klientów z użyciem SignalR.",
        en: "Allows two players to play Tic-Tac-Toe from two separate clients using SignalR.",
      },
    },
  },
  {
    id: "test-manager",
    title: "TestManager",
    image: "",
    gallery: [
      "public/project-gallery/TestManager/1.png",
      "public/project-gallery/TestManager/2.png",
      "public/project-gallery/TestManager/3.png",
      "public/project-gallery/TestManager/4.png",
      "public/project-gallery/TestManager/5.png",
      "public/project-gallery/TestManager/6.png",
      "public/project-gallery/TestManager/7.png",
      "public/project-gallery/TestManager/8.png",
    ],
    stack: ["Angular", ".NET", "SQL Server"],
    link: "https://github.com/Cube1845/TestManager",
    localized: {
      topic: { pl: "Zarządzanie testami", en: "Test management" },
      summary: {
        pl: "Aplikacja do tworzenia i zarządzania testami oraz śledzenia wyników.",
        en: "Web app for creating and managing tests, tracking results efficiently.",
      },
      description: {
        pl: "Pozwala tworzyć testy, dodawać pytania, monitorować wyniki i zarządzać użytkownikami.",
        en: "Allows creating tests, adding questions, monitoring results, and managing users.",
      },
    },
  },
  {
    id: "quiz-hub",
    title: "QuizHub",
    image: "",
    gallery: [
      "public/project-gallery/QuizHub/1.png",
      "public/project-gallery/QuizHub/2.png",
      "public/project-gallery/QuizHub/3.png",
      "public/project-gallery/QuizHub/4.png",
      "public/project-gallery/QuizHub/5.png",
      "public/project-gallery/QuizHub/6.png",
      "public/project-gallery/QuizHub/7.png",
      "public/project-gallery/QuizHub/8.png",
      "public/project-gallery/QuizHub/9.png",
    ],
    stack: ["Angular", ".NET", "SQL Server"],
    link: "https://github.com/Cube1845/QuizHub",
    localized: {
      topic: { pl: "Zaawansowany system quizów", en: "Advanced quiz system" },
      summary: {
        pl: "Ulepszony system quizów z obrazami i multimediami.",
        en: "Enhanced quiz system with images and multimedia.",
      },
      description: {
        pl: "Pozwala tworzyć interaktywne quizy z grafiką, śledzić wyniki użytkowników i zarządzać testami.",
        en: "Enables creating interactive quizzes with images, tracking user results, and managing tests.",
      },
    },
  },
  {
    id: "solve-cuber",
    title: "SolveCuber",
    image: "",
    gallery: [
      "public/project-gallery/SolveCuber/1.png",
      "public/project-gallery/SolveCuber/2.png",
    ],
    stack: [".NET", "Algorithm", "Creativity", "Library", "Unit Tests"],
    link: "https://github.com/Cube1845/SolveCuber",
    localized: {
      topic: { pl: "Rozwiązywanie kostki Rubika", en: "Rubik’s Cube solver" },
      summary: {
        pl: "Narzędzie do rozwiązywania kostki Rubika z instrukcjami krok po kroku. Całość jest obtestowana testami jednostkowymi.",
        en: "Rubik’s Cube solving tool with step-by-step instructions. The whole thing is tested with unit tests.",
      },
      description: {
        pl: "Generuje scramble, rozwiązuje kostkę algorytmicznie i pokazuje każdy krok użytkownikowi. Całość jest obtestowana testami jednostkowymi.",
        en: "Generates scrambles, solves the cube algorithmically, and shows each step to the user. The whole thing is tested with unit tests.",
      },
    },
  },
  {
    id: "warships-x",
    title: "WarShipsX",
    image: "",
    gallery: [
      "public/project-gallery/WarShipsX/1.png",
      "public/project-gallery/WarShipsX/2.png",
      "public/project-gallery/WarShipsX/3.png",
      "public/project-gallery/WarShipsX/4.png",
      "public/project-gallery/WarShipsX/5.png",
    ],
    stack: ["Angular", ".NET", "PostgreSql", "SignalR", "Docker"],
    link: "https://github.com/Cube1845/WarShipsX",
    localized: {
      topic: { pl: "Gra strategiczna", en: "Strategy game" },
      summary: {
        pl: "Gra w statki wojenne z interaktywnymi planszami i logiką gry.",
        en: "Battleship-style game with interactive grids and game logic.",
      },
      description: {
        pl: "Gracz umieszcza statki, strzela w pola przeciwnika i śledzi trafienia/misses.",
        en: "Player places ships, fires at enemy grids, and tracks hits/misses.",
      },
    },
  },
  {
    id: "training-z",
    title: "TrainingZ",
    image: "",
    gallery: [
      "public/project-gallery/TrainingZ/1.png",
      "public/project-gallery/TrainingZ/2.png",
      "public/project-gallery/TrainingZ/3.png",
      "public/project-gallery/TrainingZ/4.png",
      "public/project-gallery/TrainingZ/5.png",
      "public/project-gallery/TrainingZ/6.png",
      "public/project-gallery/TrainingZ/7.png",
      "public/project-gallery/TrainingZ/8.png",
      "public/project-gallery/TrainingZ/9.png",
      "public/project-gallery/TrainingZ/10.png",
      "public/project-gallery/TrainingZ/11.png",
      "public/project-gallery/TrainingZ/12.png",
      "public/project-gallery/TrainingZ/13.png",
      "public/project-gallery/TrainingZ/14.png",
    ],
    stack: ["Angular", ".NET", "PostgreSql", "Docker", "Mobile"],
    link: "https://github.com/Cube1845/TrainingZ",
    localized: {
      topic: { pl: "Platforma treningowa", en: "Training platform" },
      summary: {
        pl: "Platforma dla trenerów i uczniów do zarządzania treningami i monitorowania postępów.",
        en: "Platform for coaches and students to manage training programs and track progress.",
      },
      description: {
        pl: "Pozwala tworzyć ćwiczenia, przypisywać treningi i wizualizować wyniki.",
        en: "Enables creating exercises, assigning workouts, and visualizing results.",
      },
    },
  },
];

export function getManualProjects(language: Language): ProjectItem[] {
  return projectsData.map((project) => ({
    ...project,
    topic: project.localized.topic[language],
    summary: project.localized.summary[language],
    description: project.localized.description[language],
  }));
}

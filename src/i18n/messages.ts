import type { Language } from "./language";

// Dicionário da interface (data-model.md Messages). Mesmas chaves nos dois idiomas.
export interface Messages {
  documentTitle: string;
  role: string;
  bio: readonly [string, string];
  photoAlt: string;
  languageGroupLabel: string;
  newTabSuffix: string;
  cvButtonLabel: string;
  cvTooltip: string;
  nextToAbout: string;
  aboutLabel: string;
}

export const messages: Record<Language, Messages> = {
  pt: {
    documentTitle: "Bianca Shiromoto · Desenvolvedora Front-end",
    role: "Desenvolvedora Front-end",
    bio: [
      "Desenvolvedora Front-end com background em Medicina Veterinária, onde atuei por sete anos como anestesista e intensivista antes de migrar para a tecnologia.",
      "Hoje, trago essa bagagem de atenção aos detalhes e resiliência diante de cenários complexos para o desenvolvimento de aplicações bem estruturadas, buscando sempre entregar interfaces acessíveis e que facilitem a vida das pessoas.",
    ],
    photoAlt: "Foto de Bianca Shiromoto",
    languageGroupLabel: "Idioma",
    newTabSuffix: "(abre em nova guia)",
    cvButtonLabel: "CV (currículo)",
    cvTooltip: "Currículo",
    nextToAbout: "Ir para Sobre mim",
    aboutLabel: "Sobre mim",
  },
  en: {
    documentTitle: "Bianca Shiromoto · Front-end Developer",
    role: "Front-end Developer",
    bio: [
      "Front-end developer with a background in Veterinary Medicine, where I worked for seven years as an anesthesiologist and intensivist before moving to tech.",
      "Today, I bring that background in attention to detail and resilience in the face of complex scenarios to the development of well-structured applications, always seeking to deliver accessible interfaces that make people's lives easier.",
    ],
    photoAlt: "Photo of Bianca Shiromoto",
    languageGroupLabel: "Language",
    newTabSuffix: "(opens in a new tab)",
    cvButtonLabel: "CV (resume)",
    cvTooltip: "Resume",
    nextToAbout: "Go to About me",
    aboutLabel: "About me",
  },
};

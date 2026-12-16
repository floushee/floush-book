import type { Translations } from './locale';

/** Texts used by the app frame (not by a single game). */
interface AppTexts {
  appTitle: string;
  backToHome: string;
  backgroundMusic: string;
}

export const appTexts: Translations<AppTexts> = {
  de: {
    appTitle: 'Floush Book',
    backToHome: 'Zurück zur Startseite',
    backgroundMusic: 'Hintergrundmusik',
  },
};

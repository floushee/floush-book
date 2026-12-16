import type { Translations } from '../../core/i18n/locale';

/** A word together with a picture of it, so children who cannot read know what it means. */
export interface PictureWord {
  /** Only the uppercase letters A–Z: no umlauts, no spaces. */
  word: string;
  picture: string;
}

export const pictureWords: Translations<PictureWord[]> = {
  de: [
    { word: 'AFFE', picture: '🐵' },
    { word: 'APFEL', picture: '🍎' },
    { word: 'AUTO', picture: '🚗' },
    { word: 'BALL', picture: '⚽' },
    { word: 'BANANE', picture: '🍌' },
    { word: 'BAUM', picture: '🌳' },
    { word: 'BIRNE', picture: '🍐' },
    { word: 'BLUME', picture: '🌸' },
    { word: 'BOOT', picture: '⛵' },
    { word: 'BUCH', picture: '📖' },
    { word: 'BUS', picture: '🚌' },
    { word: 'EIS', picture: '🍦' },
    { word: 'ENTE', picture: '🦆' },
    { word: 'FISCH', picture: '🐟' },
    { word: 'HAUS', picture: '🏠' },
    { word: 'HERZ', picture: '❤️' },
    { word: 'HUHN', picture: '🐔' },
    { word: 'HUND', picture: '🐶' },
    { word: 'HUT', picture: '🎩' },
    { word: 'IGEL', picture: '🦔' },
    { word: 'KATZE', picture: '🐱' },
    { word: 'KUCHEN', picture: '🎂' },
    { word: 'KUH', picture: '🐮' },
    { word: 'MAUS', picture: '🐭' },
    { word: 'MOND', picture: '🌙' },
    { word: 'OMA', picture: '👵' },
    { word: 'OPA', picture: '👴' },
    { word: 'PIZZA', picture: '🍕' },
    { word: 'ROBOTER', picture: '🤖' },
    { word: 'ROSE', picture: '🌹' },
    { word: 'SCHAF', picture: '🐑' },
    { word: 'SONNE', picture: '☀️' },
    { word: 'STERN', picture: '⭐' },
    { word: 'TIGER', picture: '🐯' },
    { word: 'TOMATE', picture: '🍅' },
    { word: 'ZEBRA', picture: '🦓' },
    { word: 'ZUG', picture: '🚂' },
  ],
};

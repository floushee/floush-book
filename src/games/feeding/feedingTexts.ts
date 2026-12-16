import type { Translations } from '../../core/i18n/locale';
import type { Animal, Food } from './meals';

/** For parents and screen readers only: the game itself works with pictures. */
interface FeedingTexts {
  animals: Record<Animal, string>;
  foods: Record<Food, string>;
  animalWants: (animal: string, food: string) => string;
}

export const feedingTexts: Translations<FeedingTexts> = {
  de: {
    animals: {
      rabbit: 'Hase',
      mouse: 'Maus',
      cat: 'Katze',
      dog: 'Hund',
      bear: 'Bär',
      monkey: 'Affe',
      panda: 'Panda',
      chick: 'Küken',
      squirrel: 'Eichhörnchen',
      pig: 'Schwein',
    },
    foods: {
      carrot: 'Karotte',
      cheese: 'Käse',
      fish: 'Fisch',
      bone: 'Knochen',
      honey: 'Honig',
      banana: 'Banane',
      bamboo: 'Bambus',
      corn: 'Mais',
      nut: 'Nuss',
      apple: 'Apfel',
    },
    animalWants: (animal, food) => `${animal} möchte: ${food}`,
  },
};

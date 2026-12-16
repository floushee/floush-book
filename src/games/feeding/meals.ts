import { pickRandom, shuffle } from '../../core/random';

export type Animal = 'rabbit' | 'mouse' | 'cat' | 'dog' | 'bear' | 'monkey' | 'panda' | 'chick' | 'squirrel' | 'pig';
export type Food = 'carrot' | 'cheese' | 'fish' | 'bone' | 'honey' | 'banana' | 'bamboo' | 'corn' | 'nut' | 'apple';

const ANIMALS: Animal[] = ['rabbit', 'mouse', 'cat', 'dog', 'bear', 'monkey', 'panda', 'chick', 'squirrel', 'pig'];

/** Each animal eats the food children know from picture books. */
export const FAVORITE_FOOD: Record<Animal, Food> = {
  rabbit: 'carrot',
  mouse: 'cheese',
  cat: 'fish',
  dog: 'bone',
  bear: 'honey',
  monkey: 'banana',
  panda: 'bamboo',
  chick: 'corn',
  squirrel: 'nut',
  pig: 'apple',
};

/** The foods are emoji pictures, softened with the paint filter like the memory cards. */
export const FOOD_PICTURES: Record<Food, string> = {
  carrot: '🥕',
  cheese: '🧀',
  fish: '🐟',
  bone: '🦴',
  honey: '🍯',
  banana: '🍌',
  bamboo: '🎋',
  corn: '🌽',
  nut: '🌰',
  apple: '🍎',
};

/** How many foods lie in front of the animal: its favorite and some that it does not want. */
const FOODS_TO_CHOOSE_FROM = 3;

/** One task: an animal and the foods the child can pick from. */
export interface Meal {
  animal: Animal;
  foods: Food[];
}

/** A new meal, if possible for a different animal than the last one. */
export function createMeal(previousAnimal?: Animal): Meal {
  const animal = pickRandom(ANIMALS, previousAnimal);
  const favorite = FAVORITE_FOOD[animal];
  const otherFoods = shuffle(Object.values(FAVORITE_FOOD).filter((food) => food !== favorite));
  const foods = shuffle([favorite, ...otherFoods.slice(0, FOODS_TO_CHOOSE_FROM - 1)]);
  return { animal, foods };
}

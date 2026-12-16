import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { isPointInside, useDrag, type Point } from '../../core/hooks/useDrag';
import { useTranslation } from '../../core/i18n/locale';
import { Celebration } from '../../core/rewards/Celebration';
import { StarProgress } from '../../core/rewards/StarProgress';
import { useStarRound } from '../../core/rewards/useStarRound';
import { AnimalFace, type MouthState } from './AnimalFace';
import { playMistakeSound } from '../../core/audio/gameSounds';
import { playEatingSound, playPickUpSound } from './feedingSounds';
import { feedingTexts } from './feedingTexts';
import { createMeal, FAVORITE_FOOD, FOOD_PICTURES, type Food } from './meals';
import './FeedingGame.css';

/** How the animal reacts to the food it was given. */
type Reaction = 'waiting' | 'eating' | 'refusing';

const MEALS_PER_ROUND = 5;
/** How long the animal chews before the next animal comes. */
const EATING_MILLISECONDS = 1800;
/** How long the animal shakes its head at the wrong food. */
const REFUSING_MILLISECONDS = 700;

/**
 * An animal shows in a thought bubble what it would like to eat.
 * The child drags the right food from the table into the animal's mouth.
 */
export default function FeedingGame() {
  const texts = useTranslation(feedingTexts);
  const { stars, starsPerRound, addStar, isCelebrating } = useStarRound(MEALS_PER_ROUND);

  const [meal, setMeal] = useState(() => createMeal());
  const [reaction, setReaction] = useState<Reaction>('waiting');
  /** True while food is dragged over the animal: it opens its mouth. */
  const [isFoodOverAnimal, setIsFoodOverAnimal] = useState(false);
  /** Where the eaten food was let go, so it can vanish there instead of flying back first. */
  const [eatenFoodOffset, setEatenFoodOffset] = useState<Point | null>(null);
  const animalRef = useRef<HTMLDivElement>(null);

  const favoriteFood = FAVORITE_FOOD[meal.animal];

  const { draggedItem: draggedFood, dragOffset, getDragHandlers } = useDrag<Food>({
    isEnabled: reaction === 'waiting' && !isCelebrating,
    onPickUp: playPickUpSound,
    onMove: (pointer) => setIsFoodOverAnimal(isPointInside(pointer, animalRef.current)),
    onDrop: (food, pointer, offset) => {
      setIsFoodOverAnimal(false);
      // Let go somewhere else: the food just slides back to the table.
      if (!isPointInside(pointer, animalRef.current)) return;

      if (food === favoriteFood) {
        setEatenFoodOffset(offset);
        setReaction('eating');
        addStar(); // also plays the star chime
        playEatingSound();
      } else {
        setReaction('refusing');
        playMistakeSound();
      }
    },
  });

  // After chewing comes the next animal; after refusing, the child tries again.
  useEffect(() => {
    if (reaction === 'waiting') return;

    const wasEating = reaction === 'eating';
    const timer = setTimeout(
      () => {
        if (wasEating) {
          setMeal((currentMeal) => createMeal(currentMeal.animal));
          setEatenFoodOffset(null);
        }
        setReaction('waiting');
      },
      wasEating ? EATING_MILLISECONDS : REFUSING_MILLISECONDS,
    );
    return () => clearTimeout(timer);
  }, [reaction]);

  return (
    <div className="feeding-game">
      <StarProgress stars={stars} starsPerRound={starsPerRound} />

      <div className="feeding-stage">
        <div
          ref={animalRef}
          className={`feeding-animal feeding-animal--${reaction}`}
          role="img"
          aria-label={texts.animals[meal.animal]}
          // A new animal pops in: the key makes React create a fresh element, which replays the animation.
          key={meal.animal}
        >
          <AnimalFace animal={meal.animal} mouth={getMouthState(reaction, isFoodOverAnimal)} size={200} />
        </div>

        <div
          className="feeding-thought"
          role="img"
          aria-label={texts.animalWants(texts.animals[meal.animal], texts.foods[favoriteFood])}
        >
          <span className="feeding-thought__dot feeding-thought__dot--small painted" />
          <span className="feeding-thought__dot painted" />
          <span className="feeding-thought__bubble painted">
            <span className="feeding-food-picture">{FOOD_PICTURES[favoriteFood]}</span>
          </span>
        </div>
      </div>

      <div className="feeding-table">
        {meal.foods.map((food) => {
          const isDragged = food === draggedFood;
          const isEaten = food === favoriteFood && eatenFoodOffset !== null;
          const offset = isDragged ? dragOffset : isEaten ? eatenFoodOffset : null;

          return (
            <button
              // The animal is part of the key, so every meal starts with fresh food tiles.
              key={`${meal.animal}-${food}`}
              className={getFoodClassName({ isDragged, isEaten })}
              style={offset ? ({ '--drag-x': `${offset.x}px`, '--drag-y': `${offset.y}px` } as CSSProperties) : undefined}
              aria-label={texts.foods[food]}
              {...getDragHandlers(food)}
            >
              <span className="feeding-food-picture">{FOOD_PICTURES[food]}</span>
            </button>
          );
        })}
      </div>

      {isCelebrating && <Celebration />}
    </div>
  );
}

function getMouthState(reaction: Reaction, isFoodOverAnimal: boolean): MouthState {
  if (reaction === 'eating') return 'chewing';
  if (isFoodOverAnimal) return 'open';
  return 'smiling';
}

function getFoodClassName({ isDragged, isEaten }: { isDragged: boolean; isEaten: boolean }) {
  const classNames = ['feeding-food', 'painted'];
  if (isDragged) classNames.push('feeding-food--dragged');
  if (isEaten) classNames.push('feeding-food--eaten');
  return classNames.join(' ');
}

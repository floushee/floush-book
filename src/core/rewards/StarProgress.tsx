import { StarIcon } from '../icons/StarIcon';
import './rewards.css';

interface StarProgressProps {
  stars: number;
  starsPerRound: number;
}

/** A row of star slots that fill up as the child solves tasks. */
export function StarProgress({ stars, starsPerRound }: StarProgressProps) {
  const slots = Array.from({ length: starsPerRound }, (_, index) => index < stars);

  return (
    <div className="star-progress" role="img" aria-label={`${stars} / ${starsPerRound}`}>
      {slots.map((isFilled, index) => (
        <span key={index} className={isFilled ? 'star star--filled' : 'star'}>
          <StarIcon isFilled={isFilled} size={40} />
        </span>
      ))}
    </div>
  );
}

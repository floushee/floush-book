import { StarIcon } from '../icons/StarIcon';
import './rewards.css';

/** Big bouncing stars across the screen: well done! Clicks go through it. */
export function Celebration() {
  return (
    <div className="celebration" aria-hidden="true">
      <span className="celebration-star">
        <StarIcon size={140} />
      </span>
      <span className="celebration-star celebration-star--big">
        <StarIcon size={220} />
      </span>
      <span className="celebration-star">
        <StarIcon size={140} />
      </span>
    </div>
  );
}

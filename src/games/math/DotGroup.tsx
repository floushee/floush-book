interface DotGroupProps {
  count: number;
  /** How many of the dots, counted from the end, are crossed out (taken away). */
  crossedOutCount?: number;
}

/**
 * Shows a number as dots, so children can count instead of read.
 * Dots are arranged in rows of five, which makes them easier to count.
 */
export function DotGroup({ count, crossedOutCount = 0 }: DotGroupProps) {
  const firstCrossedOutIndex = count - crossedOutCount;

  return (
    <div className="dot-group" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={index >= firstCrossedOutIndex ? 'dot dot--crossed-out' : 'dot'} />
      ))}
    </div>
  );
}

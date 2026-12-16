import type { KeyboardLayout } from '../../core/i18n/keyboardLayouts';

interface OnScreenKeyboardProps {
  layout: KeyboardLayout;
  /** The key the child should press next. It glows, so the child can find it on the real keyboard. */
  highlightedLabel?: string;
  onKeyPress: (label: string) => void;
}

/** A picture of the real keyboard. Its keys can also be clicked. */
export function OnScreenKeyboard({ layout, highlightedLabel, onKeyPress }: OnScreenKeyboardProps) {
  return (
    <div className="on-screen-keyboard">
      {layout.map((keys, rowIndex) => (
        <div key={rowIndex} className="on-screen-keyboard__row">
          {keys.map(({ code, label }) => (
            <button
              key={code}
              className={label === highlightedLabel ? 'keyboard-key keyboard-key--highlighted painted' : 'keyboard-key painted'}
              onClick={() => onKeyPress(label)}
              // Keep the focus away from the button: otherwise pressing
              // Space or Enter on the real keyboard would click it again.
              onMouseDown={(event) => event.preventDefault()}
            >
              {label}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

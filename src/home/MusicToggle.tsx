import { appTexts } from '../core/i18n/appTexts';
import { useTranslation } from '../core/i18n/locale';
import { useMusicSetting } from '../core/audio/musicSetting';
import { MusicIcon } from '../core/icons/MusicIcon';

/** A round button with music notes that switches the background music on and off. Meant for parents. */
export function MusicToggle() {
  const texts = useTranslation(appTexts);
  const { isMusicOn, toggleMusic } = useMusicSetting();

  return (
    <button
      className={isMusicOn ? 'music-toggle painted' : 'music-toggle music-toggle--off painted'}
      onClick={toggleMusic}
      aria-label={texts.backgroundMusic}
      aria-pressed={isMusicOn}
    >
      <MusicIcon size={48} isOff={!isMusicOn} />
    </button>
  );
}

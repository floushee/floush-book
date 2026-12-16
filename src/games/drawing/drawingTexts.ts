import type { Translations } from '../../core/i18n/locale';

interface DrawingTexts {
  colors: string;
  brushSize: string;
  eraser: string;
  clearDrawing: string;
}

export const drawingTexts: Translations<DrawingTexts> = {
  de: {
    colors: 'Farbe',
    brushSize: 'Pinselgröße',
    eraser: 'Radiergummi',
    clearDrawing: 'Alles löschen',
  },
};

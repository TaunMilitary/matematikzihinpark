import { EyeTheme } from '../models/types';

export interface EyeThemeMeta {
  id: EyeTheme;
  name: string;
  shortLabel: string;
  scientificTag: string;
  description: string;
  bestFor: string;
  canvasHex: string;
  surfaceHex: string;
  inkHex: string;
  accentHex: string;
  metaThemeColor: string;
  isDark: boolean;
}

export const EYE_THEMES: EyeThemeMeta[] = [
  {
    id: 'kagit',
    name: 'Sıcak Kâğıt',
    shortLabel: 'Kâğıt',
    scientificTag: 'Mavi ışık azaltıcı · Kitap tonu',
    description:
      'Saf beyazın parlama ve mavi ışık yükünü azaltan doğal kitap kâğıdı tonuyla uzun okumalarda göz yorgunluğunu düşürür.',
    bestFor: 'Gün içi ders çalışma ve okuma',
    canvasHex: '#EFE9DC',
    surfaceHex: '#F7F2E7',
    inkHex: '#221D17',
    accentHex: '#0D9488',
    metaThemeColor: '#EFE9DC',
    isDark: false,
  },
  {
    id: 'doga',
    name: 'Doğa Yeşili',
    shortLabel: 'Doğa',
    scientificTag: '555 nm dinlendirici · Odak dostu',
    description:
      'İnsan gözünün en az eforla algıladığı düşük doygunluklu adaçayı yeşili sayesinde uzun problem çözümlerinde göz kaslarını rahatlatır.',
    bestFor: 'Uzun matematik ve fen oturumları',
    canvasHex: '#E3ECE5',
    surfaceHex: '#EEF4EF',
    inkHex: '#17261D',
    accentHex: '#0F766E',
    metaThemeColor: '#E3ECE5',
    isDark: false,
  },
  {
    id: 'gunduz',
    name: 'Yumuşak Gündüz',
    shortLabel: 'Gündüz',
    scientificTag: 'Parlama önleyici mat taş',
    description:
      'Çok aydınlık odalarda saf beyaz (#FFFFFF) kamaşması oluşturmadan yüksek okunabilirlik sunan mat soğuk-nötr yüzey.',
    bestFor: 'Güneşli ve çok aydınlık ortamlar',
    canvasHex: '#E6ECF1',
    surfaceHex: '#F1F4F7',
    inkHex: '#152030',
    accentHex: '#0F1D3A',
    metaThemeColor: '#E6ECF1',
    isDark: false,
  },
  {
    id: 'gece',
    name: 'Gece Modu',
    shortLabel: 'Gece',
    scientificTag: 'Halasyon önleyici · Düşük ışık',
    description:
      'Saf siyah yerine derin gece mavisi ve yumuşak açık metin kullanarak akşam melatonin dengesini korur ve harf dağılmasını (halasyon) engeller.',
    bestFor: 'Akşam ve düşük ışıklı ortamlar',
    canvasHex: '#0D1526',
    surfaceHex: '#152036',
    inkHex: '#E4EBF5',
    accentHex: '#2DD4BF',
    metaThemeColor: '#0D1526',
    isDark: true,
  },
];

export function getEyeThemeMeta(theme: EyeTheme): EyeThemeMeta {
  return EYE_THEMES.find((t) => t.id === theme) ?? EYE_THEMES[0];
}

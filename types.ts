
export enum View {
  HOME = 'HOME',
  AAC_BOARD = 'AAC_BOARD',
  TTS = 'TTS',
  MEDICINE = 'MEDICINE',
  FAMILY = 'FAMILY',
  PRACTICE = 'PRACTICE',
  EMERGENCY = 'EMERGENCY'
}

export interface AACItem {
  id: string;
  icon: string;
  label: string;
  voiceText: string;
  category: string;
}

export interface QuickPhrase {
  id: string;
  text: string;
  color: string;
}

export interface Category {
  id: string;
  label: string;
  activeColor: string;
  borderColor?: string;
}

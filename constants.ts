
import { AACItem, Category, QuickPhrase } from './types';

export const CATEGORIES: Category[] = [
  { id: 'needs', label: 'Nhu cầu', activeColor: 'bg-[#1565c1]' },
  { id: 'feelings', label: 'Cảm xúc', activeColor: 'bg-[#1565c1]' },
  { id: 'medical', label: 'Y tế', activeColor: 'bg-white', borderColor: 'border-[#ef4444]' },
  { id: 'family', label: 'Người thân', activeColor: 'bg-[#1565c1]' },
];

export const AAC_ITEMS: AACItem[] = [
  { id: '1', icon: '🍚', label: 'Đói bụng', voiceText: 'Tôi thấy đói bụng, muốn ăn cơm.', category: 'needs' },
  { id: '2', icon: '💧', label: 'Khát nước', voiceText: 'Tôi thấy khát nước, cho tôi uống nước.', category: 'needs' },
  { id: '3', icon: '😴', label: 'Buồn ngủ', voiceText: 'Tôi thấy buồn ngủ, muốn đi nghỉ.', category: 'needs' },
  { id: '4', icon: '🚽', label: 'Đi vệ sinh', voiceText: 'Tôi muốn đi vệ sinh.', category: 'needs' },
  { id: '5', icon: '🥵', label: 'Nóng quá', voiceText: 'Trời nóng quá, bật quạt giúp tôi.', category: 'needs' },
  { id: '6', icon: '🥶', label: 'Lạnh quá', voiceText: 'Tôi thấy lạnh quá, cho tôi thêm chăn.', category: 'needs' },
  { id: '7', icon: '😊', label: 'Vui vẻ', voiceText: 'Tôi thấy rất vui.', category: 'feelings' },
  { id: '8', icon: '😢', label: 'Buồn', voiceText: 'Tôi thấy hơi buồn.', category: 'feelings' },
  { id: '9', icon: '💔', label: 'Đau ngực', voiceText: 'Tôi bị đau ngực, cần bác sĩ gấp!', category: 'medical' },
  { id: '10', icon: '😮‍💨', label: 'Khó thở', voiceText: 'Tôi thấy khó thở quá.', category: 'medical' },
];

export const QUICK_PHRASES: QuickPhrase[] = [
  { id: 'p1', text: 'Cho tôi uống nước', color: 'border-l-blue-500' },
  { id: 'p2', text: 'Tôi muốn ăn sáng', color: 'border-l-orange-500' },
  { id: 'p3', text: 'Gọi bác sĩ cho tôi', color: 'border-l-red-500' },
];

export const KEYBOARD_LAYOUT = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['SHIFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
  ['123', 'LANG', 'SPACE', '.', 'ENTER']
];

export type MediaItem = { id: string; caption?: string; time: string; color: string };

export const SHARED_MEDIA: MediaItem[] = [
  { id: 'm1', caption: 'رحلة المكتب 📸', time: '2 Dec', color: '#E57373' },
  { id: 'm2', time: '2 Dec', color: '#64B5F6' },
  { id: 'm3', caption: 'الاجتماع الأسبوعي', time: '28 Nov', color: '#81C784' },
  { id: 'm4', time: '28 Nov', color: '#FFB74D' },
  { id: 'm5', time: '15 Nov', color: '#9575CD' },
  { id: 'm6', caption: 'تصميم الشاشة الجديدة', time: '15 Nov', color: '#4DB6AC' },
  { id: 'm7', time: '2 Nov', color: '#F06292' },
  { id: 'm8', time: '2 Nov', color: '#7986CB' },
];

export type FileItem = { id: string; name: string; size: string; time: string };

export const SHARED_FILES: FileItem[] = [
  { id: 'f1', name: 'Project_Requirements.pdf', size: '1.2 MB', time: '2 Dec' },
  { id: 'f2', name: 'Meeting_Notes.docx', size: '340 KB', time: '28 Nov' },
  { id: 'f3', name: 'Budget_2026.xlsx', size: '88 KB', time: '15 Nov' },
];

export type LinkItem = { id: string; title: string; url: string; time: string };

export const SHARED_LINKS: LinkItem[] = [
  { id: 'l1', title: 'React Native Documentation', url: 'reactnative.dev', time: '2 Dec' },
  { id: 'l2', title: 'Expo Router Guide', url: 'docs.expo.dev', time: '28 Nov' },
];
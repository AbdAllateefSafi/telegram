export type Contact = {
  id: string;
  name: string;
  status: string;
  color: string;
};

export type Chat = {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  pinned?: boolean;
  muted?: boolean;
  isGroup?: boolean;
  isChannel?: boolean;
  color: string;
};
export const CONTACTS: Contact[] = [
  { id: '1', name: 'Sara Ahmad', status: 'Last seen recently', color: '#E57373' },
  { id: '3', name: 'Mohammad Khalil', status: 'online', color: '#81C784' },
  { id: '5', name: 'Lina Yousef', status: 'Last seen today at 9:40 AM', color: '#F06292' },
  { id: '7', name: 'Ahmad Nasser', status: 'online', color: '#4DB6AC' },
  { id: '8', name: 'Rana Saleh', status: 'Last seen yesterday', color: '#BA68C8' },
  { id: '9', name: 'Yousef Hamdan', status: 'Last seen recently', color: '#7986CB' },
  {id :'10', name:'abd safi', status:' deae', color :'#000000'}
  
];

export const CHATS: Chat[] = [
  {
    id: '1',
    name: 'Sara Ahmad',
    lastMessage: 'شو الأخبار؟ خلصنا المشروع؟',
    time: '2:48 PM',
    unreadCount: 3,
    pinned: true,
    color: '#E57373',
  },
  {
    id: '2',
    name: 'Design Team',
    lastMessage: 'Omar: راجعت التصميم، حلو كتير 👌',
    time: '1:10 PM',
    pinned: true,
        isGroup: true,
    muted: true,
    color: '#64B5F6',
  },
  {
    id: '3',
    name: 'Mohammad Khalil',
    lastMessage: 'تمام، نحكي بكرة الصبح',
    time: '11:32 AM',
    color: '#81C784',
  },
  {
    id: '4',
    name: 'Telegram News',
    lastMessage: 'New feature: message reactions are here!',
    time: 'Yesterday',
    muted: true,
        isChannel: true,

    color: '#9575CD',
  },
  {
    id: '5',
    name: 'Lina Yousef',
    lastMessage: 'شكرًا كتير ع المساعدة ❤️',
    time: 'Yesterday',
    unreadCount: 1,
    color: '#F06292',
  },
  {
    id: '6',
    name: 'Family Group',
    lastMessage: 'بابا: وصلنا بالسلامة الحمدلله',
    time: 'Monday',
        isGroup: true,

    color: '#FFB74D',
  },
];

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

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
export type GroupMember = { id: string; name: string; color: string; isAdmin?: boolean };

export type GroupInfo = {
  id: string;
  name: string;
  description: string;
  members: GroupMember[];
};

export const GROUPS: Record<string, GroupInfo> = {
  '2': {
    id: '2',
    name: 'Design Team',
    description: 'فريق تصميم واجهات المستخدم للمشروع',
    members: [
      { id: 'gm1', name: 'Omar Faris', color: '#64B5F6', isAdmin: true },
      { id: 'gm2', name: 'Sara Ahmad', color: '#E57373' },
      { id: 'gm3', name: 'Lina Yousef', color: '#F06292' },
      { id: 'gm4', name: 'You', color: '#229ED9' },
    ],
  },
  '6': {
    id: '6',
    name: 'Family Group',
    description: 'مجموعة العائلة 💙',
    members: [
      { id: 'gm5', name: 'Baba', color: '#FFB74D', isAdmin: true },
      { id: 'gm6', name: 'Mama', color: '#BA68C8' },
      { id: 'gm7', name: 'Ahmad', color: '#4DB6AC' },
      { id: 'gm8', name: 'You', color: '#229ED9' },
    ],
  },
};

export type GroupMessage = {
  id: string;
  senderName: string;
  senderColor: string;
  text: string;
  time: string;
  outgoing: boolean;
};

export const GROUP_MESSAGES: Record<string, GroupMessage[]> = {
  '2': [
    { id: '1', senderName: 'Sara Ahmad', senderColor: '#E57373', text: 'صباح الخير فريق!', time: '9:00 AM', outgoing: false },
    { id: '2', senderName: 'Omar Faris', senderColor: '#64B5F6', text: 'صباح النور ☀️', time: '9:02 AM', outgoing: false },
    { id: '3', senderName: 'Omar Faris', senderColor: '#64B5F6', text: 'راجعت التصميم، حلو كتير 👌', time: '1:10 PM', outgoing: false },
    { id: '4', senderName: 'You', senderColor: '#229ED9', text: 'تمام، بكمل عليه اليوم', time: '1:12 PM', outgoing: true },
  ],
  '6': [
    { id: '1', senderName: 'Baba', senderColor: '#FFB74D', text: 'وصلنا بالسلامة الحمدلله', time: '6:30 PM', outgoing: false },
    { id: '2', senderName: 'You', senderColor: '#229ED9', text: 'الحمدلله على السلامة ❤️', time: '6:35 PM', outgoing: true },
  ],
};
export type ChannelPost = {
  id: string;
  type: 'text' | 'image';
  text?: string;
  color?: string;
  time: string;
  views: number;
  reactions: number;
};

export type ChannelInfo = {
  id: string;
  name: string;
  description: string;
  subscriberCount: number;
  username: string;
  posts: ChannelPost[];
};

export const CHANNELS: Record<string, ChannelInfo> = {
  '4': {
    id: '4',
    name: 'Telegram News',
    description: 'آخر أخبار وتحديثات تطبيق Telegram الرسمية',
    subscriberCount: 125000,
    username: '@telegramnews',
    posts: [
      {
        id: 'p1',
        type: 'text',
        text: 'New feature: message reactions are here! اضغط مطولًا على أي رسالة لتفاعل بسرعة.',
        time: 'Yesterday',
        views: 48213,
        reactions: 982,
      },
      {
        id: 'p2',
        type: 'image',
        color: '#64B5F6',
        text: 'لقطة من واجهة الميزة الجديدة',
        time: 'Yesterday',
        views: 39120,
        reactions: 754,
      },
      {
        id: 'p3',
        type: 'text',
        text: 'شكرًا لكل مستخدمينا حول العالم 🎉 وصلنا لعدد جديد من المستخدمين هذا الشهر!',
        time: '2 Dec',
        views: 61002,
        reactions: 1420,
      },
    ],
  },
};
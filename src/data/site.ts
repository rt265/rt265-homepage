export interface NavItem {
  href: string;
  label: string;
  index: string;
}

export interface Service {
  index: string;
  name: string;
  href: string;
  host: string;
  tag: string;
  accent: 'pink' | 'green' | 'blue';
  description: string;
}

export interface Contact {
  key: string;
  label: string;
  value: string;
  href: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Skill {
  key: string;
  name: string;
  detail: string;
}

export const site = {
  name: 'Watermelonabc',
  handle: 'rt265',
  url: 'https://watermelonabc.top',
  title: '西瓜的自留地',
  description:
    'Watermelonabc（rt265）的个人主页。福州大学计算机科学与技术系学生，CTF 选手。',
} as const;

export const navItems: NavItem[] = [
  { href: '/', label: '欢迎', index: '01' },
  { href: '/services/', label: '服务', index: '02' },
  { href: '/about/', label: '关于', index: '03' },
];

export const services: Service[] = [
  {
    index: '01',
    name: 'Blog',
    href: 'https://blog.watermelonabc.top/',
    host: 'blog.watermelonabc.top',
    tag: 'blog',
    accent: 'pink',
    description: '我的个人博客，记录学习笔记与日常杂记……',
  },
  {
    index: '02',
    name: 'Memos',
    href: 'https://memos.watermelonabc.top/',
    host: 'memos.watermelonabc.top',
    tag: 'memos',
    accent: 'green',
    description: '我个人的碎碎念，感觉犯不着专门写个博文……',
  },
  {
    index: '03',
    name: 'Openlist',
    href: 'https://pan.watermelonabc.top/',
    host: 'memos.watermelonabc.top',
    tag: 'openlist',
    accent: 'blue',
    description: '我个人的中转网盘，目前主要是一些课程资料……',
  },
];

export const contacts: Contact[] = [
  {
    key: 'gh',
    label: 'GitHub',
    value: 'github.com/rt265',
    href: 'https://github.com/rt265',
  },
  {
    key: 'log',
    label: 'Blog',
    value: 'blog.watermelonabc.top',
    href: 'https://blog.watermelonabc.top/',
  },
  {
    key: 'tv',
    label: 'Bilibili',
    value: 'space.bilibili.com/23931315',
    href: 'https://space.bilibili.com/23931315',
  },
];

export const profileFacts: Fact[] = [
  { label: 'role', value: '计算机科学与技术系学生' },
  { label: 'focus', value: '移动安全 · 二进制' },
  { label: 'base', value: '福建 · 福州' },
];

export const idFacts: Fact[] = [
  { label: 'base', value: '福建 · 福州' },
  { label: 'school', value: '福州大学' },
  { label: 'major', value: '计算机科学与技术' },
  { label: 'team', value: 'FZU ROIS' },
];

export const skills: Skill[] = [
  {
    key: 'sec',
    name: '安全基础',
    detail: 'CTF 竞赛与二进制逆向',
  },
  { key: 'focus', name: '当前方向', detail: '移动安全' },
  { key: 'web', name: '前端与工具', detail: '现代前端技术、Astro' },
];

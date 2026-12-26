import type { ImageMetadata } from 'astro';

export interface Site {
  name: string;
  handle: string;
  url: string;
  title: string;
  description: string;
  profileAvatar?: ImageMetadata | string;
}

export interface NavItem {
  href: string;
  label: string;
  icon: string;
}

export interface Service {
  index: string;
  name: string;
  href: string;
  host: string;
  tag: string;
  accent: 'pink' | 'green' | 'blue';
  icon: string;
  description: string;
}

export interface Contact {
  icon: string;
  label: string;
  value: string;
  href: string;
}

export interface Fact {
  label: string;
  value: string;
  icon: string;
}

export interface Skill {
  icon: string;
  name: string;
  detail: string;
}

export const site: Site = {
  name: 'Watermelonabc',
  handle: 'rt265',
  url: 'https://watermelonabc.top',
  title: '西瓜的自留地',
  description:
    'Watermelonabc（rt265）的个人主页。福州大学计算机科学与技术系学生，CTF 选手。',
  profileAvatar: '/Avatar.webp',
};

export const navItems: NavItem[] = [
  { href: '/', label: '欢迎', icon: 'home' },
  { href: '/services/', label: '服务', icon: 'server' },
  { href: '/about/', label: '关于', icon: 'user' },
];

export const services: Service[] = [
  {
    index: '01',
    name: 'Blog',
    href: 'https://blog.watermelonabc.top/',
    host: 'blog.watermelonabc.top',
    tag: 'blog',
    accent: 'pink',
    icon: 'book',
    description: '我的个人博客，记录学习笔记与日常杂记……',
  },
  {
    index: '02',
    name: 'Memos',
    href: 'https://memos.watermelonabc.top/',
    host: 'memos.watermelonabc.top',
    tag: 'memos',
    accent: 'green',
    icon: 'pencil',
    description: '我个人的碎碎念，感觉犯不着专门写个博文……',
  },
  {
    index: '03',
    name: 'Openlist',
    href: 'https://pan.watermelonabc.top/',
    host: 'pan.watermelonabc.top',
    tag: 'openlist',
    accent: 'blue',
    icon: 'cloud',
    description: '我个人的中转网盘，目前主要是一些课程资料……',
  },
];

export const contacts: Contact[] = [
  {
    icon: 'github',
    label: 'GitHub',
    value: 'github.com/rt265',
    href: 'https://github.com/rt265',
  },
  {
    icon: 'rss',
    label: 'Blog',
    value: 'blog.watermelonabc.top',
    href: 'https://blog.watermelonabc.top/',
  },
  {
    icon: 'tv',
    label: 'Bilibili',
    value: 'space.bilibili.com/23931315',
    href: 'https://space.bilibili.com/23931315',
  },
];

export const profileFacts: Fact[] = [
  { label: 'role', value: '福州大学计科本科学生', icon: 'id-card' },
  { label: 'focus', value: '移动安全', icon: 'shield' },
  { label: 'base', value: '福建 · 福州', icon: 'map-marker' },
];

export const idFacts: Fact[] = [
  { label: 'base', value: '福建 · 福州', icon: 'map-marker' },
  { label: 'school', value: '福州大学', icon: 'graduation-cap' },
  { label: 'major', value: '计算机科学与技术', icon: 'book' },
  { label: 'team', value: 'FZU ROIS', icon: 'users' },
];

export const skills: Skill[] = [
  {
    icon: 'shield',
    name: '安全基础',
    detail: 'CTF 竞赛与二进制逆向',
  },
  { icon: 'mobile', name: '当前方向', detail: '移动安全' },
  { icon: 'code', name: '前端与工具', detail: '现代前端技术、Astro' },
];

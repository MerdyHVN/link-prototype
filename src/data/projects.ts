import { Project } from '@/types/project';

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Launching a Clothing Brand',
    color: {
      bg: 'from-[#d6e9ff] to-[#cde1fb]',
      tint: 'bg-[#e8f3ff]',
      border: 'border-[#a8c9f5]',
      text: 'text-[#0b4a88]',
      accent: '#2a72d4',
    },
    progress: 0.42,
    next: 'Design logo',
    deadline: (() => { const d = new Date(); d.setDate(d.getDate() + 14); return d.toISOString(); })(),
    posts: [
      { id: 'c1', user: 'Amelia', text: 'Mood board for SS26 palette', avatar: '🧵' },
      { id: 'c2', user: 'Ryan', text: 'Supplier shortlist updated', avatar: '📦' },
      { id: 'c3', user: 'Kai', text: 'Fabric samples arrived today', avatar: '🧶' },
    ],
  },
  {
    id: 'p2',
    title: 'Learning Web3',
    color: {
      bg: 'from-[#d7f5e3] to-[#c8f0da]',
      tint: 'bg-[#eafbf1]',
      border: 'border-[#9fd7bb]',
      text: 'text-[#0d6b4b]',
      accent: '#10a37f',
    },
    progress: 0.23,
    next: 'Finish smart contract basics',
    deadline: (() => { const d = new Date(); d.setDate(d.getDate() + 28); return d.toISOString(); })(),
    posts: [
      { id: 'w1', user: 'Zara', text: 'Notes on wallets vs custodial', avatar: '🧠' },
      { id: 'w2', user: 'Dev', text: 'Best resources for Solidity', avatar: '📚' },
      { id: 'w3', user: 'Liam', text: 'Testnet faucet list', avatar: '⛲' },
    ],
  },
  {
    id: 'p3',
    title: 'Building a Community Garden',
    color: {
      bg: 'from-[#ffe8ce] to-[#ffe0bd]',
      tint: 'bg-[#fff4e6]',
      border: 'border-[#f7cda1]',
      text: 'text-[#8a4d10]',
      accent: '#f59e0b',
    },
    progress: 0.7,
    next: 'Plan spring planting',
    deadline: (() => { const d = new Date(); d.setDate(d.getDate() + 7); return d.toISOString(); })(),
    posts: [
      { id: 'g1', user: 'Mina', text: 'Raised bed layout v2', avatar: '🪴' },
      { id: 'g2', user: 'Ola', text: 'Soil order confirmed', avatar: '🧺' },
      { id: 'g3', user: 'Theo', text: 'Volunteer rota draft', avatar: '🗓️' },
    ],
  },
];

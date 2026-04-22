import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Virtuoso',
    duration: 145,
    url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_311416fb93.mp3', // Synthwave Placeholder
    genre: 'Synthwave',
    cover: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=300&h=300&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'Neural Beats',
    duration: 182,
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a7351b.mp3', // Lo-fi Placeholder
    genre: 'Glitch Hop',
    cover: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=300&h=300&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Ether Shift',
    artist: 'Syntax Error',
    duration: 210,
    url: 'https://cdn.pixabay.com/audio/2021/11/23/audio_0c988358fd.mp3', // Ambient Placeholder
    genre: 'Ambient Electronic',
    cover: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=300&h=300&auto=format&fit=crop'
  }
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;
export const MIN_SPEED = 60;

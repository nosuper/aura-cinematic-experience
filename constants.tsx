
import React from 'react';
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'NEON GENESIS',
    category: 'Video Production',
    image: 'https://picsum.photos/id/1/800/600',
    video: 'https://player.vimeo.com/external/370365110.sd.mp4?s=3465e90df331777d46924f74d9e52c6f14b2d897&profile_id=139&oauth2_token_id=57447761',
    description: 'A cinematic exploration of cyberpunk aesthetics.'
  },
  {
    id: '2',
    title: 'THE VOID',
    category: 'Livestreaming',
    image: 'https://picsum.photos/id/2/800/600',
    video: 'https://player.vimeo.com/external/370365110.sd.mp4?s=3465e90df331777d46924f74d9e52c6f14b2d897&profile_id=139&oauth2_token_id=57447761',
    description: 'Ultra-low latency multi-cam broadcast for global events.'
  },
  {
    id: '3',
    title: 'CYBERPUNK 2077',
    category: 'Commercial',
    image: 'https://picsum.photos/id/3/800/600',
    video: 'https://player.vimeo.com/external/370365110.sd.mp4?s=3465e90df331777d46924f74d9e52c6f14b2d897&profile_id=139&oauth2_token_id=57447761',
    description: 'Commercial photography for high-end tech products.'
  },
  {
    id: '4',
    title: 'AURA REEL',
    category: 'Showreel',
    image: 'https://picsum.photos/id/4/800/600',
    video: 'https://player.vimeo.com/external/370365110.sd.mp4?s=3465e90df331777d46924f74d9e52c6f14b2d897&profile_id=139&oauth2_token_id=57447761',
    description: 'Our annual showcase of creative excellence.'
  }
];

export const SERVICES = [
  'Video Production',
  'Livestreaming',
  'Commercial Photography',
  'Creative Direction',
  'Motion Graphics',
  'Post Production'
];

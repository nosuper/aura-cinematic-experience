
export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  video: string;
  description: string;
}

export interface SoundSettings {
  enabled: boolean;
  volume: number;
}

export enum ViewMode {
  GRID = 'GRID',
  DYNAMIC = 'DYNAMIC'
}

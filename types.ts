
export interface Project {
  id: string;
  title: string;
  lastModified: string;
  wordCount: number;
}

export interface StoryScene {
  id: string;
  title: string;
  content: string;
}

export interface StoryFile {
  id: string;
  projectId: string;
  scenes: StoryScene[];
}

export interface CharacterAsset {
  name: string;
  description: string;
}

export interface LocationAsset {
  name: string;
  description: string;
}

export type Asset = (CharacterAsset & { type: 'character' }) | (LocationAsset & { type: 'location' });

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  suggestion?: string;
  isApplying?: boolean;
}

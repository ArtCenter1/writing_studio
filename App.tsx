
import React, { useState } from 'react';
import type { Project, StoryFile } from './types';
import Dashboard from './components/Dashboard';
import EditorView from './components/EditorView';

// Mock Data
const MOCK_PROJECTS: Project[] = [
  { id: 'proj-1', title: 'The Crimson Cipher', lastModified: '2 hours ago', wordCount: 15230 },
  { id: 'proj-2', title: 'Echoes of Nebula', lastModified: '1 day ago', wordCount: 8945 },
  { id: 'proj-3', title: 'Project Stardust', lastModified: '3 days ago', wordCount: 4201 },
];

const MOCK_STORY_FILES: Record<string, StoryFile> = {
  'proj-1': {
    id: 'story-1',
    projectId: 'proj-1',
    scenes: [
      { id: 'scene-1a', title: 'The Discovery', content: 'Detective Miles Corbin stared at the cryptic message left on the rain-slicked cobblestones. It was a single, perfect crimson symbol, glistening under the gaslight. He had seen this mark only once before, in a case that had nearly cost him his life. "Not again," he muttered, the fog coiling around his feet like a phantom.' },
      { id: 'scene-1b', title: 'A Visit to the Archives', content: 'The library archives were a maze of forgotten knowledge. Dust motes danced in the single beam of light from a high, grated window. Miles ran his fingers along the spines of ancient tomes, searching for any reference to the crimson cipher. The air was thick with the scent of aged paper and secrets.' },
    ],
  },
  'proj-2': {
    id: 'story-2',
    projectId: 'proj-2',
    scenes: [{ id: 'scene-2a', title: 'First Contact', content: 'The ship shuddered. Alarms blared, casting the bridge in a hellish red light. On the main viewscreen, the anomaly resolved itself into a crystalline structure of impossible geometry, humming with an energy that made the crew\'s teeth ache.' }],
  },
  'proj-3': {
    id: 'story-3',
    projectId: 'proj-3',
    scenes: [{ id: 'scene-3a', title: 'The Launch', content: 'Countdown. The final checks were complete. Inside the cockpit, Major Eva Rostova took a steadying breath, her gloved hands hovering over the controls. Beyond the viewport lay the infinite black, and within it, a new home for humanity.' }],
  },
};

const App: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handleSelectProject = (project: Project) => {
    setActiveProject(project);
  };

  const handleBackToDashboard = () => {
    setActiveProject(null);
  };

  if (!activeProject) {
    return <Dashboard projects={MOCK_PROJECTS} onSelectProject={handleSelectProject} />;
  }

  const storyFile = MOCK_STORY_FILES[activeProject.id];
  return <EditorView project={activeProject} initialStoryFile={storyFile} onBackToDashboard={handleBackToDashboard} />;
};

export default App;

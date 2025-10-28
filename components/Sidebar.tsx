
import React from 'react';
import { FileText, Plus } from 'lucide-react';
import type { StoryScene } from '../types';

interface SidebarProps {
  scenes: StoryScene[];
  activeSceneId: string;
  onSelectScene: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ scenes, activeSceneId, onSelectScene }) => {
  return (
    <aside className="w-64 bg-bmad-surface border-r border-bmad-border flex flex-col p-3">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm font-semibold uppercase text-bmad-text-secondary tracking-wider">Scenes</h2>
        <button className="p-1 rounded-md hover:bg-bmad-border/50 transition-colors">
          <Plus className="w-4 h-4 text-bmad-text-secondary" />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto">
        <ul>
          {scenes.map((scene) => (
            <li key={scene.id}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectScene(scene.id);
                }}
                className={`flex items-center space-x-3 p-2 rounded-md text-sm transition-colors ${
                  activeSceneId === scene.id
                    ? 'bg-bmad-primary/20 text-bmad-primary'
                    : 'text-bmad-text-secondary hover:bg-bmad-border/50 hover:text-bmad-text-primary'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span className="truncate">{scene.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

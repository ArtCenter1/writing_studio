
import React, { forwardRef } from 'react';
import type { StoryScene } from '../types';

interface SceneEditorProps {
  scene: StoryScene | undefined;
  onContentChange: (content: string) => void;
}

const SceneEditor = forwardRef<HTMLTextAreaElement, SceneEditorProps>(({ scene, onContentChange }, ref) => {
  if (!scene) {
    return (
      <div className="flex-1 flex items-center justify-center text-bmad-text-secondary p-8">
        Select a scene to start writing.
      </div>
    );
  }

  const wordCount = scene.content.split(/\s+/).filter(Boolean).length;

  return (
    <div className="flex-1 flex flex-col bg-bmad-bg overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col">
        <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6 text-bmad-text-primary border-b border-bmad-border pb-4">{scene.title}</h2>
        <textarea
          ref={ref}
          value={scene.content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder="The story begins..."
          className="w-full flex-1 bg-transparent text-bmad-text-primary font-serif text-lg leading-relaxed resize-none focus:outline-none placeholder:text-bmad-text-secondary/50"
        />
        <div className="text-right text-sm text-bmad-text-secondary pt-4 mt-auto">
          {wordCount} words
        </div>
      </div>
    </div>
  );
});

SceneEditor.displayName = 'SceneEditor';

export default SceneEditor;

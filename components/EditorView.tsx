
import React, { useState, useEffect, useRef } from 'react';
import type { Chat } from '@google/genai';
import { startChat, sendMessage, extractAssets } from '../services/geminiService';
import type { Project, StoryFile, StoryScene, ChatMessage, Asset } from '../types';
import Header from './Header';
import Sidebar from './Sidebar';
import SceneEditor from './SceneEditor';
import WritersRoom from './WritersRoom';
import AssetPanel from './AssetPanel';

interface EditorViewProps {
  project: Project;
  initialStoryFile: StoryFile;
  onBackToDashboard: () => void;
}

const EditorView: React.FC<EditorViewProps> = ({ project, initialStoryFile, onBackToDashboard }) => {
  const [storyFile, setStoryFile] = useState<StoryFile>(initialStoryFile);
  const [activeSceneId, setActiveSceneId] = useState<string>(initialStoryFile.scenes[0]?.id || '');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [isExtractingAssets, setIsExtractingAssets] = useState(false);

  const chatRef = useRef<Chat | null>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    chatRef.current = startChat();
    setChatHistory([{
      id: 'init',
      role: 'model',
      content: "I'm your Master Writing Agent. How can I help you with your story?"
    }]);
  }, []);

  const activeScene = storyFile.scenes.find(s => s.id === activeSceneId);

  const handleSceneChange = (content: string) => {
    if (!activeScene) return;
    const updatedScenes = storyFile.scenes.map(scene =>
      scene.id === activeSceneId ? { ...scene, content } : scene
    );
    setStoryFile({ ...storyFile, scenes: updatedScenes });
  };
  
  const getSelectedText = (): string => {
    const editor = editorRef.current;
    if (editor) {
      return editor.value.substring(editor.selectionStart, editor.selectionEnd);
    }
    return '';
  };

  const handleSendMessage = async (message: string) => {
    if (!chatRef.current || isLoading) return;

    const selectedText = getSelectedText();
    let fullMessage = message;
    if (selectedText) {
      fullMessage = `${message}\n\n---\nSelected Text:\n"${selectedText}"\n---`;
    }

    const userMessage: ChatMessage = { id: Date.now().toString(), role: 'user', content: fullMessage };
    setChatHistory(prev => [...prev, userMessage]);
    setIsLoading(true);

    const responseText = await sendMessage(chatRef.current, fullMessage);
    
    // Simple check to see if the response is a suggestion for replacement
    const suggestionPattern = /```(?:markdown)?\n([\s\S]*?)\n```/;
    const match = responseText.match(suggestionPattern);
    const suggestion = match ? match[1].trim() : undefined;

    const modelMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      content: responseText,
      suggestion: suggestion,
    };
    
    setChatHistory(prev => [...prev, modelMessage]);
    setIsLoading(false);
  };
  
  const handleApplySuggestion = (messageId: string, suggestion: string) => {
    if (!activeScene) return;

    setChatHistory(prev => prev.map(msg => msg.id === messageId ? {...msg, isApplying: true} : msg));
    
    const editor = editorRef.current;
    let newContent = activeScene.content;

    if (editor && editor.selectionStart !== editor.selectionEnd) {
      // If text is selected, replace it
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      newContent = newContent.substring(0, start) + suggestion + newContent.substring(end);
    } else {
      // Otherwise, append
      newContent = `${newContent}\n\n${suggestion}`;
    }

    handleSceneChange(newContent);
    
    setTimeout(() => {
        setChatHistory(prev => prev.map(msg => msg.id === messageId ? {...msg, isApplying: false, suggestion: undefined } : msg));
    }, 1000);
  };

  const handleExtractAssets = async () => {
    setIsExtractingAssets(true);
    const fullText = storyFile.scenes.map(s => s.content).join('\n\n');
    const { characters, locations } = await extractAssets(fullText);
    const newAssets: Asset[] = [
      ...characters.map(c => ({ ...c, type: 'character' as const })),
      ...locations.map(l => ({ ...l, type: 'location' as const })),
    ];
    setAssets(newAssets);
    setIsExtractingAssets(false);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-bmad-bg font-sans">
      <Header projectTitle={project.title} onBack={onBackToDashboard} />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar scenes={storyFile.scenes} activeSceneId={activeSceneId} onSelectScene={setActiveSceneId} />
        <main className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col overflow-hidden">
            <SceneEditor
              ref={editorRef}
              scene={activeScene}
              onContentChange={handleSceneChange}
            />
          </div>
          <div className="w-[350px] lg:w-[450px] 2xl:w-[500px] flex-shrink-0 border-l border-bmad-border flex flex-col">
            <WritersRoom 
              messages={chatHistory} 
              onSendMessage={handleSendMessage} 
              isLoading={isLoading}
              onApplySuggestion={handleApplySuggestion}
            />
            <AssetPanel 
              assets={assets}
              onExtract={handleExtractAssets}
              isLoading={isExtractingAssets}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default EditorView;


import React from 'react';
import { ArrowLeft, User, Download, Share2 } from 'lucide-react';
import { Button } from './ui/Button';

interface HeaderProps {
  projectTitle: string;
  onBack: () => void;
}

const Header: React.FC<HeaderProps> = ({ projectTitle, onBack }) => {
  return (
    <header className="flex-shrink-0 h-16 bg-bmad-surface border-b border-bmad-border flex items-center justify-between px-4">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 rounded-md hover:bg-bmad-border/50 transition-colors"
          aria-label="Back to Dashboard"
        >
          <ArrowLeft className="w-5 h-5 text-bmad-text-secondary" />
        </button>
        <h1 className="text-xl font-semibold font-serif text-bmad-text-primary truncate">
          {projectTitle}
        </h1>
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon">
          <Share2 className="w-5 h-5 text-bmad-text-secondary" />
        </Button>
         <Button variant="ghost" size="icon">
          <Download className="w-5 h-5 text-bmad-text-secondary" />
        </Button>
        <Button>Export</Button>
        <div className="w-8 h-8 bg-bmad-primary rounded-full flex items-center justify-center font-bold">
          <User className="w-5 h-5 text-white" />
        </div>
      </div>
    </header>
  );
};

export default Header;

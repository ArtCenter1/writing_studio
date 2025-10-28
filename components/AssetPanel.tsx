
import React, { useState } from 'react';
import { Contact, MapPin, ChevronDown, Wand } from 'lucide-react';
import type { Asset } from '../types';
import { Button } from './ui/Button';
import { Spinner } from './ui/Spinner';

interface AssetPanelProps {
  assets: Asset[];
  onExtract: () => void;
  isLoading: boolean;
}

const AssetSection: React.FC<{ title: string; icon: React.ReactNode; items: {name: string, description: string}[] }> = ({ title, icon, items }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <button 
        className="w-full flex justify-between items-center p-2 rounded-md hover:bg-bmad-border/50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-bmad-text-secondary">
          {icon}
          {title} ({items.length})
        </div>
        <ChevronDown className={`w-4 h-4 text-bmad-text-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="mt-2 space-y-2 pl-2">
          {items.length > 0 ? items.map((item, index) => (
            <div key={index} className="text-sm p-2 rounded bg-bmad-border/50">
              <p className="font-semibold text-bmad-text-primary">{item.name}</p>
              <p className="text-bmad-text-secondary text-xs mt-1">{item.description}</p>
            </div>
          )) : <p className="text-xs text-bmad-text-secondary text-center py-2">No {title.toLowerCase()} extracted yet.</p>}
        </div>
      )}
    </div>
  );
};


const AssetPanel: React.FC<AssetPanelProps> = ({ assets, onExtract, isLoading }) => {
  const characters = assets.filter(a => a.type === 'character');
  const locations = assets.filter(a => a.type === 'location');

  return (
    <div className="h-[280px] flex-shrink-0 border-t border-bmad-border flex flex-col">
       <div className="p-4 border-b border-bmad-border flex justify-between items-center">
        <h3 className="text-lg font-semibold">Story Assets</h3>
        <Button size="sm" onClick={onExtract} disabled={isLoading}>
          {isLoading ? <Spinner /> : <Wand className="w-4 h-4" />}
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        <AssetSection title="Characters" icon={<Contact className="w-4 h-4" />} items={characters} />
        <AssetSection title="Locations" icon={<MapPin className="w-4 h-4" />} items={locations} />
      </div>
    </div>
  );
};

export default AssetPanel;

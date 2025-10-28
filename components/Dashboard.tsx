
import React from 'react';
import { Book, Plus } from 'lucide-react';
import type { Project } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';
import { Button } from './ui/Button';

interface DashboardProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ projects, onSelectProject }) => {
  return (
    <div className="min-h-screen bg-bmad-bg text-bmad-text-primary p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold font-serif">Writing Studio</h1>
            <p className="text-bmad-text-secondary mt-1">Welcome back, let's create something amazing.</p>
          </div>
          <Button className="mt-4 sm:mt-0">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </header>

        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project) => (
              <Card 
                key={project.id} 
                className="hover:border-bmad-primary transition-colors duration-200 cursor-pointer group"
                onClick={() => onSelectProject(project)}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                     <Book className="w-6 h-6 text-bmad-text-secondary group-hover:text-bmad-primary transition-colors" />
                     <CardTitle className="font-serif">{project.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    {project.wordCount.toLocaleString()} words
                  </CardDescription>
                  <CardDescription className="mt-1">
                    Updated {project.lastModified}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
             <Card className="border-dashed hover:border-bmad-primary transition-colors duration-200 cursor-pointer group flex flex-col items-center justify-center text-center">
                <CardHeader>
                  <div className="mx-auto bg-bmad-surface rounded-full p-3">
                    <Plus className="w-8 h-8 text-bmad-text-secondary group-hover:text-bmad-primary transition-colors" />
                  </div>
                </CardHeader>
                <CardContent>
                   <CardTitle className="font-serif">Create New Project</CardTitle>
                </CardContent>
              </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

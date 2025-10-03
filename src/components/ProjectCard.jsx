import React from 'react';
import { Calendar, ExternalLink, Code, Trash2 } from 'lucide-react';

export default function ProjectCard({ project, variant = 'grid', onSelect, onDelete }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (variant === 'list') {
    return (
      <div className="bg-surface rounded-lg border border-border p-4 hover:border-accent/50 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-semibold mb-1">{project.name}</h3>
            <p className="text-sm text-muted mb-2 line-clamp-2">
              {project.voiceTranscript}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(project.createdAt)}
              </div>
              <span className={`px-2 py-1 rounded-full text-xs ${
                project.status === 'deployed' 
                  ? 'bg-accent/20 text-accent' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {project.status}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 ml-4">
            {project.deployedUrl && (
              <a
                href={project.deployedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted hover:text-accent transition-colors"
                title="View live"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              onClick={() => onSelect?.(project)}
              className="p-2 text-muted hover:text-accent transition-colors"
              title="View code"
            >
              <Code className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete?.(project)}
              className="p-2 text-muted hover:text-red-400 transition-colors"
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => onSelect?.(project)}
      className="bg-surface rounded-lg border border-border p-4 hover:border-accent/50 transition-colors cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-muted rounded-md mb-3 flex items-center justify-center">
        <Code className="h-8 w-8 text-muted-foreground group-hover:text-accent transition-colors" />
      </div>
      
      {/* Content */}
      <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors">
        {project.name}
      </h3>
      <p className="text-sm text-muted mb-3 line-clamp-2">
        {project.voiceTranscript}
      </p>
      
      {/* Meta */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-1 text-muted">
          <Calendar className="h-3 w-3" />
          {formatDate(project.createdAt)}
        </div>
        <span className={`px-2 py-1 rounded-full text-xs ${
          project.status === 'deployed' 
            ? 'bg-accent/20 text-accent' 
            : 'bg-muted text-muted-foreground'
        }`}>
          {project.status}
        </span>
      </div>
    </div>
  );
}
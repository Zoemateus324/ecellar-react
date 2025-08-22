import React from 'react';
import { Star, Thermometer, Droplets, Zap, Shield } from 'lucide-react';

interface Project {
  id: number;
  name: string;
  type: string;
  capacity: number;
  rating: number;
  image: string;
  description: string;
  features: string[];
}

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className = '' }: ProjectCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Residencial':
        return 'text-blue-600 bg-blue-100';
      case 'Comercial':
        return 'text-green-600 bg-green-100';
      case 'Sob Medida':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Residencial':
        return <Thermometer className="h-4 w-4" />;
      case 'Comercial':
        return <Zap className="h-4 w-4" />;
      case 'Sob Medida':
        return <Shield className="h-4 w-4" />;
      default:
        return <Droplets className="h-4 w-4" />;
    }
  };

  return (
    <div className={`project-card bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${className}`}>
      <div className="aspect-w-3 aspect-h-4 bg-gray-200">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-64 object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={`inline-flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${getTypeColor(project.type)}`}>
            {getTypeIcon(project.type)}
            {project.type}
          </span>
          <span className="text-sm text-gray-500">{project.capacity} garrafas</span>
        </div>
        
        <h3 className="text-xl font-serif font-semibold text-wine-800 mb-2">
          {project.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {project.description}
        </p>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(project.rating)
                    ? 'text-gold-500 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            {project.rating.toFixed(1)}
          </span>
        </div>

        {/* Features */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {project.features.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="text-xs bg-wine-50 text-wine-700 px-2 py-1 rounded-full"
              >
                {feature}
              </span>
            ))}
            {project.features.length > 2 && (
              <span className="text-xs text-gray-500 px-2 py-1">
                +{project.features.length - 2} mais
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Projeto personalizado</p>
            <p className="text-xs text-gray-500">Orçamento sob consulta</p>
          </div>
          <button className="btn-primary text-sm px-4 py-2">
            Ver Projeto
          </button>
        </div>
      </div>
    </div>
  );
}

export type { Project };
export { ProjectCard };
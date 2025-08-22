import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { allProjects } from '../data/projects';
import SEO from '../components/SEO';

export function Projetos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'todos');
  const [selectedCapacity, setSelectedCapacity] = useState('todos');
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);

  // Get available capacities from projects
  const availableCapacities = useMemo(() => {
    const capacities = [...new Set(allProjects.map(project => project.capacity))].sort((a, b) => a - b);
    return capacities;
  }, []);

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let filtered = allProjects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = selectedType === 'todos' || 
                         project.type.toLowerCase() === selectedType.toLowerCase();
      
      const matchesCapacity = selectedCapacity === 'todos' || 
                         project.capacity.toString() === selectedCapacity;
      
      return matchesSearch && matchesType && matchesCapacity;
    });

    // Sort projects
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'capacity-low':
          return a.capacity - b.capacity;
        case 'capacity-high':
          return b.capacity - a.capacity;
        case 'recent':
          return b.id - a.id;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedType, selectedCapacity, sortBy]);

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    if (type === 'todos') {
      searchParams.delete('type');
    } else {
      searchParams.set('type', type);
    }
    setSearchParams(searchParams);
  };

  return (
    <>
      <SEO 
        title="Projetos de Adegas Climatizadas | Ecellar Porto Alegre"
        description="Explore nossa galeria com mais de 3.000 projetos de adegas climatizadas entregues. Adegas residenciais e comerciais personalizadas em Porto Alegre com 28 anos de experiência."
        keywords="projetos adegas climatizadas, galeria adegas, adegas residenciais Porto Alegre, adegas comerciais, climatização vinhos, projetos personalizados adegas"
        url="/projetos"
      />
      <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-wine-800">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=wine%20cellar%20with%20wooden%20barrels%20and%20bottles%20elegant%20lighting%20professional%20photography&image_size=landscape_16_9"
            alt="Adega eCellar"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
            Nossos Projetos
          </h1>
          <p className="text-xl text-wine-100 max-w-3xl mx-auto">
            Explore nossa galeria de adegas climatizadas, 
            projetos únicos desenvolvidos com mais de 28 anos de experiência.
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar projetos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <SlidersHorizontal className="h-5 w-5" />
              <span>Filtros</span>
            </button>

            {/* Filters (Desktop) */}
            <div className={`flex flex-col sm:flex-row gap-4 ${showFilters ? 'block' : 'hidden lg:flex'}`}>
              {/* Type Filter */}
              <select
                value={selectedType}
                onChange={(e) => handleTypeChange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-transparent"
              >
                <option value="todos">Todos os Tipos</option>
                <option value="residencial">Residencial</option>
                <option value="comercial">Comercial</option>
                <option value="sob-medida">Sob Medida</option>
              </select>

              {/* Capacity Filter */}
              <select
                value={selectedCapacity}
                onChange={(e) => setSelectedCapacity(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-transparent"
              >
                <option value="todos">Todas as Capacidades</option>
                {availableCapacities.map(capacity => (
                  <option key={capacity} value={capacity.toString()}>{capacity} garrafas</option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-transparent"
              >
                <option value="name">Nome A-Z</option>
                <option value="capacity-low">Menor Capacidade</option>
                <option value="capacity-high">Maior Capacidade</option>
                <option value="recent">Mais Recente</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="mb-8">
            <p className="text-gray-600">
              {filteredProjects.length === 1 
                ? '1 projeto encontrado'
                : `${filteredProjects.length} projetos encontrados`
              }
            </p>
          </div>

          {/* Project Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Filter className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Nenhum projeto encontrado
              </h3>
              <p className="text-gray-500">
                Tente ajustar os filtros ou termo de busca.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Cellar Technology Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Tecnologia em Climatização</h2>
            <p className="section-subtitle">
              Conheça os diferenciais técnicos que fazem de nossas adegas as melhores do mercado.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-wine-50 rounded-2xl p-8">
              <h3 className="font-serif text-2xl font-bold text-wine-800 mb-4">
                Adegas Residenciais
              </h3>
              <p className="text-gray-600 mb-6">
                Projetos personalizados para sua casa, com controle preciso de temperatura e umidade. 
                Ideais para colecionadores que valorizam a conservação perfeita de seus vinhos.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Capacidade: 300 a 1.500 garrafas</li>
                <li>• Temperatura: 12-16°C controlada</li>
                <li>• Umidade: 60-70% ideal</li>
                <li>• Proteção UV integrada</li>
              </ul>
            </div>
            
            <div className="bg-gold-50 rounded-2xl p-8">
              <h3 className="font-serif text-2xl font-bold text-wine-800 mb-4">
                Adegas Comerciais
              </h3>
              <p className="text-gray-600 mb-6">
                Soluções robustas para restaurantes, hotéis e estabelecimentos comerciais. 
                Sistemas de alta capacidade com monitoramento 24/7.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Capacidade: 1.000+ garrafas</li>
                <li>• Sistemas redundantes</li>
                <li>• Monitoramento remoto</li>
                <li>• Manutenção preventiva</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
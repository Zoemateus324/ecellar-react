import React, { useState } from 'react';
import { Thermometer, Settings, Users, Wrench, MapPin, Star, Shield, Zap } from 'lucide-react';
import SEO from '../components/SEO';

interface Service {
  id: number;
  title: string;
  description: string;
  duration: string;
  capacity: string;
  image: string;
  highlights: string[];
  category: 'climatizacao' | 'projeto' | 'manutencao';
}

const services: Service[] = [
  {
    id: 1,
    title: 'Climatização Residencial',
    description: 'Sistema completo de climatização para adegas residenciais, com controle preciso de temperatura e umidade para preservar seus vinhos.',
    duration: '3-5 dias',
    capacity: '300 a 2.000 garrafas',

    image: 'residential%20wine%20cellar%20climate%20control%20system%20modern%20home%20elegant%20design',
    highlights: ['Controle de temperatura', 'Controle de umidade', 'Monitoramento 24/7', 'Garantia de 2 anos'],
    category: 'climatizacao'
  },
  {
    id: 2,
    title: 'Projeto Arquitetônico',
    description: 'Desenvolvimento completo do projeto arquitetônico da sua adega, desde o conceito inicial até os detalhes de acabamento.',
    duration: '2-4 semanas',
    capacity: 'Projetos sob medida',

    image: 'wine%20cellar%20architectural%20design%20blueprints%20modern%20planning%20professional',
    highlights: ['Design personalizado', 'Plantas técnicas', 'Renderização 3D', 'Acompanhamento da obra'],
    category: 'projeto'
  },
  {
    id: 3,
    title: 'Climatização Comercial',
    description: 'Soluções robustas para restaurantes, hotéis e estabelecimentos comerciais que precisam de sistemas de grande capacidade.',
    duration: '1-2 semanas',
    capacity: '2.000 a 10.000+ garrafas',

    image: 'commercial%20wine%20cellar%20restaurant%20hotel%20large%20capacity%20professional%20storage',
    highlights: ['Alta capacidade', 'Sistema redundante', 'Controle remoto', 'Suporte técnico 24/7'],
    category: 'climatizacao'
  },
  {
    id: 4,
    title: 'Consultoria Especializada',
    description: 'Análise técnica do seu espaço e necessidades, com recomendações personalizadas para o melhor sistema de climatização.',
    duration: '1-2 dias',
    capacity: 'Qualquer projeto',

    image: 'wine%20cellar%20consultation%20expert%20analysis%20technical%20assessment%20professional',
    highlights: ['Análise técnica completa', 'Relatório detalhado', 'Recomendações personalizadas', 'Orçamento preliminar'],
    category: 'projeto'
  },
  {
    id: 5,
    title: 'Manutenção Preventiva',
    description: 'Programa completo de manutenção para garantir o funcionamento perfeito do seu sistema de climatização.',
    duration: 'Visitas trimestrais',
    capacity: 'Todos os sistemas',

    image: 'wine%20cellar%20maintenance%20technician%20service%20equipment%20check%20professional',
    highlights: ['Limpeza dos filtros', 'Verificação dos sensores', 'Calibração do sistema', 'Relatório técnico'],
    category: 'manutencao'
  },
  {
    id: 6,
    title: 'Assistência Técnica',
    description: 'Suporte técnico especializado para resolução de problemas e otimização do seu sistema de climatização.',
    duration: 'Atendimento em 24h',
    capacity: 'Emergências e reparos',

    image: 'wine%20cellar%20technical%20support%20repair%20emergency%20service%20professional',
    highlights: ['Atendimento rápido', 'Diagnóstico preciso', 'Peças originais', 'Garantia do serviço'],
    category: 'manutencao'
  }
];

export default function Servicos() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'climatizacao' | 'projeto' | 'manutencao'>('all');

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  const categoryLabels = {
    all: 'Todos',
    climatizacao: 'Climatização',
    projeto: 'Projetos',
    manutencao: 'Manutenção'
  };

  return (
    <>
      <SEO 
        title="Serviços de Climatização de Adegas - Ecellar"
        description="Serviços completos de climatização para adegas residenciais e comerciais. Projetos personalizados, manutenção e consultoria especializada em Porto Alegre."
        keywords="climatização adega, projeto adega, manutenção climatização, consultoria vinhos, Porto Alegre, refrigeração vinhos"
        url="/servicos"
      />
      <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-wine-800">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=wine%20tasting%20room%20elegant%20interior%20candlelight%20romantic%20atmosphere%20professional%20photography&image_size=landscape_16_9"
            alt="Experiências eCellar"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
            Nossos Serviços
          </h1>
          <p className="text-xl text-wine-100 max-w-3xl mx-auto">
            Soluções completas em climatização de adegas e projetos personalizados 
            para conservar seus vinhos com a máxima qualidade.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap justify-center gap-4">
            {Object.entries(categoryLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key as any)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === key
                    ? 'bg-wine-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-wine-100 hover:text-wine-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Experiências */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nossos Serviços</h2>
            <p className="section-subtitle">
              Soluções completas em climatização para adegas e ambientes especiais.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div key={service.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-64">
                  <img
                    src={`https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=${service.image}&image_size=landscape_4_3`}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      service.category === 'climatizacao' ? 'bg-wine-100 text-wine-800' :
                      service.category === 'projeto' ? 'bg-gold-100 text-gold-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {categoryLabels[service.category]}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-wine-800 mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm text-gray-500">
                      <Thermometer className="h-4 w-4 mr-2" />
                      {service.duration}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-2" />
                      {service.capacity}
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-lg font-semibold text-wine-600">
                        Orçamento sob consulta
                      </span>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Inclui:</h4>
                      <ul className="space-y-1">
                        {service.highlights.map((highlight, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-center">
                            <Star className="h-3 w-3 mr-2 text-gold-500" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button className="w-full btn-primary">
                      Solicitar Orçamento
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Informações Importantes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Informações Importantes</h2>
            <p className="section-subtitle">
              Tudo o que você precisa saber sobre nossos serviços de climatização.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-4">
                <Thermometer className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-semibold text-wine-800 mb-2">Orçamentos</h3>
              <p className="text-gray-600 text-sm">
                Oferecemos orçamentos gratuitos e detalhados com visita técnica.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-4">
                <MapPin className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-semibold text-wine-800 mb-2">Atendimento</h3>
              <p className="text-gray-600 text-sm">
                Atendemos toda região metropolitana com equipe especializada.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-4">
                <Shield className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-semibold text-wine-800 mb-2">Garantia</h3>
              <p className="text-gray-600 text-sm">
                Todos os sistemas possuem garantia de 2 anos e suporte técnico.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-4">
                <Zap className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-semibold text-wine-800 mb-2">Instalação</h3>
              <p className="text-gray-600 text-sm">
                Instalação profissional com mínimo impacto na sua rotina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 bg-wine-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">O Que Nossos Clientes Dizem</h2>
            <p className="section-subtitle">
              Depoimentos reais de quem confia na eCellar para seus projetos.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-gold-500 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">
                "Excelente trabalho! Minha adega mantém temperatura perfeita há 2 anos. Sistema de climatização impecável e atendimento excepcional."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-wine-200 rounded-full flex items-center justify-center mr-4">
                  <span className="font-semibold text-wine-800">CM</span>
                </div>
                <div>
                  <h4 className="font-semibold text-wine-800">Carlos Mendes</h4>
                  <p className="text-gray-500 text-sm">São Paulo, SP</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-gold-500 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">
                "Projeto impecável! A equipe é muito profissional e o resultado superou minhas expectativas. Recomendo sem hesitar!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-wine-200 rounded-full flex items-center justify-center mr-4">
                  <span className="font-semibold text-wine-800">RL</span>
                </div>
                <div>
                  <h4 className="font-semibold text-wine-800">Roberto Lima</h4>
                  <p className="text-gray-500 text-sm">Porto Alegre, RS</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-gold-500 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">
                "Sistema de climatização perfeito para nosso restaurante. Atendimento e suporte técnico excepcionais. Muito satisfeita!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-wine-200 rounded-full flex items-center justify-center mr-4">
                  <span className="font-semibold text-wine-800">MO</span>
                </div>
                <div>
                  <h4 className="font-semibold text-wine-800">Marina Oliveira</h4>
                  <p className="text-gray-500 text-sm">Caxias do Sul, RS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-wine-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold mb-6">
            Pronto para seu projeto de climatização?
          </h2>
          <p className="text-xl text-wine-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e solicite seu orçamento gratuito. Nossa equipe está pronta para criar a solução perfeita para conservar seus vinhos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-wine-800 px-8 py-3 rounded-lg font-semibold hover:bg-wine-50 transition-colors">
              Solicitar Orçamento
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-wine-800 transition-colors">
              Falar com Especialista
            </button>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
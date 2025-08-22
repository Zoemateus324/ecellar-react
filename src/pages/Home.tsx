import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Thermometer, Shield, HomeIcon, Building2 } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';
import SEO from '../components/SEO';

export default function Home() {
  // Get featured projects (first 3)
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <SEO 
        title="Ecellar - Climatização de Adegas em Porto Alegre | 28 Anos de Experiência"
        description="Especialistas em climatização de adegas em Porto Alegre há 28 anos. Projetos personalizados para conservação perfeita de vinhos com tecnologia avançada. Mais de 3.000 projetos entregues."
        keywords="climatização adegas Porto Alegre, adega climatizada, refrigeração vinhos, projetos personalizados adegas, conservação vinhos, climatização residencial, adegas comerciais, ecellar"
        url="/"
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20wine%20cellar%20with%20climate%20control%20system%20temperature%20controlled%20wine%20storage%20elegant%20lighting%20professional%20architecture%20luxury%20interior%20design&image_size=landscape_16_9"
            alt="Adega Climatizada eCellar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 text-center">
          <img
            src="ecellar-dourado.png"
            alt="Adega Climatizada eCellar"
            className="w-[275px] h-[75px] object-cover bg-transparent mx-auto"
          />
          <h1 className="text-xl md:text-2xl mb-8 font-light">
            Especialistas em Climatização de Adegas
          </h1>
          <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90">
            Há mais de 28 anos criando ambientes perfeitos para conservação de vinhos. 
            Projetos personalizados com tecnologia de ponta e excelência técnica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/projetos" className="btn-primary inline-flex items-center">
              Nossos Projetos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/sobre-nos" className="btn-secondary inline-flex items-center">
              Nossa História
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Projetos em Destaque</h2>
            <p className="section-subtitle">
              Conheça nossa seleção de adegas climatizadas premiadas, 
              cuidadosamente projetadas para proporcionar conservação perfeita.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/projetos" className="btn-primary inline-flex items-center">
              Ver Todos os Projetos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nossos Serviços</h2>
            <p className="section-subtitle">
              Soluções completas em climatização para adegas residenciais e comerciais, 
              com mais de 3.000 projetos entregues e tecnologia de ponta.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Residential Projects */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img
                  src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20residential%20wine%20cellar%20with%20climate%20control%20modern%20design%20wooden%20racks%20LED%20lighting%20temperature%20display%20elegant%20interior&image_size=landscape_4_3"
                  alt="Adegas Residenciais"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-serif text-3xl font-bold mb-2">Adegas Residenciais</h3>
                  <p className="text-wine-100">Projetos personalizados a partir de 300 garrafas</p>
                </div>
              </div>
              <Link to="/projetos?type=residencial" className="btn-primary w-full justify-center inline-flex items-center">
                Explorar Residenciais
                <HomeIcon className="ml-2 h-5 w-5" />
              </Link>
            </div>
            
            {/* Commercial Projects */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img
                  src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=commercial%20wine%20cellar%20restaurant%20climate%20controlled%20professional%20storage%20large%20capacity%20modern%20architecture%20business%20interior&image_size=landscape_4_3"
                  alt="Adegas Comerciais"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-serif text-3xl font-bold mb-2">Adegas Comerciais</h3>
                  <p className="text-wine-100">Soluções para restaurantes e estabelecimentos</p>
                </div>
              </div>
              <Link to="/projetos?type=comercial" className="btn-secondary w-full justify-center inline-flex items-center">
                Explorar Comerciais
                <Building2 className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-wine-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-6">Nossos Valores</h2>
            <p className="text-xl text-wine-100 max-w-3xl mx-auto">
              Excelência técnica, inovação e dedicação guiam cada projeto, 
              desde o planejamento até a entrega da adega climatizada perfeita.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-wine-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Thermometer className="h-8 w-8 text-wine-100" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Precisão Técnica</h3>
              <p className="text-wine-200">
                Mais de 28 anos de experiência em climatização, garantindo temperatura 
                e umidade ideais para a conservação perfeita dos vinhos.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wine-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-wine-100" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Qualidade</h3>
              <p className="text-wine-200">
                Compromisso com a excelência em cada projeto, utilizando tecnologia 
                de ponta e materiais de primeira qualidade.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-wine-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-wine-100" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Inovação</h3>
              <p className="text-wine-200">
                Soluções personalizadas e tecnologia avançada para criar adegas 
                únicas que atendem às necessidades específicas de cada cliente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-wine-800 to-wine-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold mb-6">
            Sua Adega dos Sonhos Começa Aqui
          </h2>
          <p className="text-xl text-wine-100 mb-8">
            Transforme seu espaço em uma adega climatizada perfeita. 
            Solicite um orçamento personalizado e descubra como preservar seus vinhos com excelência.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/servicos" className="btn-primary inline-flex items-center justify-center">
              Nossos Serviços
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link to="/contato" className="btn-secondary inline-flex items-center justify-center">
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
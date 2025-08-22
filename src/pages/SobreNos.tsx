import React from 'react';
import { MapPin, Calendar, Award, Users, Thermometer, Settings } from 'lucide-react';
import SEO from '../components/SEO';

export default function SobreNos() {
  return (
    <>
      <SEO 
        title="Sobre Nós - Ecellar Climatização"
        description="Conheça a Ecellar: 28 anos de experiência em climatização de adegas. Mais de 3000 projetos entregues com tecnologia de ponta para conservação de vinhos."
        keywords="sobre ecellar, climatização adegas, experiência vinhos, tecnologia climatização, conservação vinhos, Porto Alegre"
        url="/sobre-nos"
      />
      <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-wine-800">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20wine%20cellar%20climate%20control%20technology%20professional%20installation%20luxury%20interior%20design&image_size=landscape_16_9"
            alt="Adegas eCellar"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
            Sobre Nós
          </h1>
          <p className="text-xl text-wine-100 max-w-3xl mx-auto">
            Especialistas em climatização de adegas com mais de 28 anos de experiência, 
            criando ambientes perfeitos para conservação de vinhos.
          </p>
        </div>
      </section>

      {/* História */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title mb-8">Nossa História</h2>
              <div className="space-y-6 text-gray-600">
                <p className="text-lg leading-relaxed">
                  A eCellar foi fundada por Marco, um apaixonado por vinhos que há mais de 28 anos 
                  se dedica ao estudo e desenvolvimento de soluções para conservação de vinhos. 
                  Sua expertise em climatização e controle de ambiente nasceu da necessidade 
                  de criar condições ideais para preservar a qualidade dos vinhos.
                </p>
                <p className="text-lg leading-relaxed">
                  Em 2022, Heitor Moises, arquiteto especializado em projetos personalizados, 
                  juntou-se à equipe, trazendo uma nova dimensão ao negócio. Juntos, eles 
                  combinam conhecimento técnico em climatização com design arquitetônico 
                  inovador para criar adegas únicas.
                </p>
                <p className="text-lg leading-relaxed">
                  Hoje, a eCellar é referência em climatização de adegas, com mais de 3.000 
                  projetos entregues, oferecendo soluções personalizadas que vão desde 
                  adegas residenciais de 300 garrafas até grandes projetos comerciais.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20wine%20cellar%20installation%20team%20modern%20climate%20control%20equipment%20technical%20expertise&image_size=square_hd"
                alt="Equipe eCellar"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Números da Empresa */}
      <section className="py-20 bg-wine-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nossa Empresa em Números</h2>
            <p className="section-subtitle">
              Décadas de experiência refletidas em cada projeto de climatização.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-6">
                <Thermometer className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-wine-800 mb-2">3000+</h3>
              <p className="text-gray-600">Adegas entregues</p>
            </div>
            
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-6">
                <Calendar className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-wine-800 mb-2">28+</h3>
              <p className="text-gray-600">Anos de experiência</p>
            </div>
            
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-6">
                <Settings className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-wine-800 mb-2">300+</h3>
              <p className="text-gray-600">Capacidade mínima (garrafas)</p>
            </div>
            
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-6">
                <Users className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-wine-800 mb-2">100%</h3>
              <p className="text-gray-600">Projetos personalizados</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nosso Processo */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nosso Processo</h2>
            <p className="section-subtitle">
              Da consultoria à instalação, cada etapa é cuidadosamente executada 
              para garantir a perfeita climatização da sua adega.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Consultoria */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-wine-800 mb-4">
                1. Consultoria
              </h3>
              <p className="text-gray-600 mb-4">
                Analisamos suas necessidades específicas, o espaço disponível 
                e definimos as melhores soluções de climatização para sua adega.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Análise do ambiente</li>
                <li>• Definição de capacidade</li>
                <li>• Estudo de viabilidade</li>
                <li>• Orçamento personalizado</li>
              </ul>
            </div>
            
            {/* Projeto */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                <Settings className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-wine-800 mb-4">
                2. Projeto
              </h3>
              <p className="text-gray-600 mb-4">
                Desenvolvemos o projeto arquitetônico e técnico personalizado, 
                integrando design e funcionalidade para sua adega ideal.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Design arquitetônico</li>
                <li>• Especificações técnicas</li>
                <li>• Sistema de climatização</li>
                <li>• Aprovações necessárias</li>
              </ul>
            </div>
            
            {/* Instalação */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-wine-100 rounded-full mb-6">
                <Thermometer className="h-8 w-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-wine-800 mb-4">
                3. Instalação
              </h3>
              <p className="text-gray-600 mb-4">
                Executamos a instalação completa com equipamentos de última geração, 
                garantindo controle perfeito de temperatura e umidade.
              </p>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>• Instalação profissional</li>
                <li>• Testes de funcionamento</li>
                <li>• Calibração dos sistemas</li>
                <li>• Treinamento do usuário</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Tecnologia */}
      <section className="py-20 bg-wine-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-8">
                Nossa Tecnologia
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-wine-100 leading-relaxed">
                  Utilizamos tecnologia de ponta para garantir o controle perfeito 
                  das condições ambientais, protegendo seus vinhos contra os 
                  "Vilões do Vinho" e preservando sua qualidade por anos.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-wine-100 mb-2">Controle de Temperatura</h4>
                    <p className="text-wine-200 text-sm">
                      Sistemas precisos mantêm temperatura entre 12°C e 18°C.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-wine-100 mb-2">Controle de Umidade</h4>
                    <p className="text-wine-200 text-sm">
                      Umidade relativa controlada entre 60% e 70%.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-wine-100 mb-2">Proteção UV</h4>
                    <p className="text-wine-200 text-sm">
                      Vidros especiais com filtro UV protegem contra luz solar.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-wine-100 mb-2">Monitoramento 24/7</h4>
                    <p className="text-wine-200 text-sm">
                      Sistemas inteligentes com alertas em tempo real.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20wine%20cellar%20climate%20control%20system%20digital%20monitoring%20temperature%20humidity%20sensors%20high%20tech&image_size=square_hd"
                alt="Tecnologia eCellar"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Diferenciais */}
      <section className="py-20 bg-gradient-to-br from-wine-50 to-wine-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-wine-900 mb-6">
              Nossos Diferenciais
            </h2>
            <p className="text-xl text-wine-700 max-w-3xl mx-auto">
              O que nos torna únicos no mercado de climatização de adegas 
              e por que somos a escolha preferida dos amantes de vinho.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-wine-100 rounded-full flex items-center justify-center mb-6">
                <Calendar className="w-8 h-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-wine-900 mb-4">
                Projetos Personalizados
              </h3>
              <p className="text-wine-700 mb-6">
                Cada adega é única. Desenvolvemos soluções sob medida que 
                se adaptam perfeitamente ao seu espaço e necessidades.
              </p>
              <div className="text-sm text-wine-600">
                <p>• Design arquitetônico exclusivo</p>
                <p>• Capacidade de 300 a 10.000+ garrafas</p>
                <p>• Integração com decoração existente</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-wine-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-wine-900 mb-4">
                Experiência Comprovada
              </h3>
              <p className="text-wine-700 mb-6">
                Com mais de 28 anos no mercado e 3.000+ adegas entregues, 
                temos a expertise para garantir o sucesso do seu projeto.
              </p>
              <div className="text-sm text-wine-600">
                <p>• 28+ anos de experiência</p>
                <p>• 3.000+ projetos entregues</p>
                <p>• Equipe especializada</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-wine-100 rounded-full flex items-center justify-center mb-6">
                <Settings className="w-8 h-8 text-wine-600" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-wine-900 mb-4">
                Suporte Completo
              </h3>
              <p className="text-wine-700 mb-6">
                Oferecemos consultoria completa, desde o projeto inicial 
                até a manutenção contínua do seu sistema de climatização.
              </p>
              <div className="text-sm text-wine-600">
                <p>• Consultoria especializada</p>
                <p>• Instalação profissional</p>
                <p>• Manutenção e assistência técnica</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-wine-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-wine-700 transition-colors">
              Solicitar Orçamento
            </button>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
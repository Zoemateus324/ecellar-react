import type { Project } from '../components/ProjectCard';

export const featuredProjects: Project[] = [
  {
    id: 1,
    name: 'Adega Residencial Premium',
    type: 'Residencial',
    capacity: 480,
    rating: 4.9,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20residential%20wine%20cellar%20with%20climate%20control%20wooden%20racks%20LED%20lighting%20temperature%20display%20modern%20design&image_size=portrait_4_3',
    description: 'Adega climatizada com capacidade para 480 garrafas, sistema de controle de temperatura e umidade, design moderno integrado.',
    features: ['Controle de temperatura', 'Sistema de umidade', 'Iluminação LED', 'Monitoramento 24/7']
  },
  {
    id: 2,
    name: 'Adega Comercial Restaurante',
    type: 'Comercial',
    capacity: 1200,
    rating: 4.8,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=commercial%20wine%20cellar%20restaurant%20large%20capacity%20professional%20storage%20climate%20controlled%20glass%20walls&image_size=portrait_4_3',
    description: 'Sistema de climatização para restaurante com capacidade de 1200 garrafas, controle profissional e acesso facilitado.',
    features: ['Alta capacidade', 'Sistema redundante', 'Controle remoto', 'Acesso profissional']
  },
  {
    id: 3,
    name: 'Adega Sob Medida Cobertura',
    type: 'Sob Medida',
    capacity: 800,
    rating: 4.9,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=custom%20wine%20cellar%20penthouse%20rooftop%20modern%20architecture%20glass%20design%20city%20view%20luxury&image_size=portrait_4_3',
    description: 'Projeto arquitetônico personalizado para cobertura, integração com design existente e vista panorâmica.',
    features: ['Design exclusivo', 'Integração arquitetônica', 'Vista panorâmica', 'Projeto personalizado']
  }
];

export const allProjects: Project[] = [
  ...featuredProjects,
  {
    id: 4,
    name: 'Adega Residencial Compacta',
    type: 'Residencial',
    capacity: 300,
    rating: 4.7,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=compact%20residential%20wine%20cellar%20small%20space%20efficient%20design%20climate%20control%20modern%20home&image_size=portrait_4_3',
    description: 'Solução compacta para apartamentos, capacidade de 300 garrafas com sistema de climatização eficiente.',
    features: ['Espaço otimizado', 'Baixo consumo', 'Design compacto', 'Fácil instalação']
  },
  {
    id: 5,
    name: 'Adega Comercial Hotel',
    type: 'Comercial',
    capacity: 2000,
    rating: 4.8,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=hotel%20wine%20cellar%20large%20commercial%20storage%20professional%20climate%20control%20luxury%20hospitality&image_size=portrait_4_3',
    description: 'Sistema completo para hotel de luxo, capacidade de 2000 garrafas com controle automatizado e monitoramento.',
    features: ['Grande capacidade', 'Automação completa', 'Monitoramento remoto', 'Backup de energia']
  },
  {
    id: 6,
    name: 'Adega Residencial Integrada',
    type: 'Residencial',
    capacity: 600,
    rating: 4.9,
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=integrated%20wine%20cellar%20living%20room%20modern%20home%20seamless%20design%20climate%20controlled%20elegant&image_size=portrait_4_3',
    description: 'Adega integrada à sala de estar, design seamless com a decoração existente e controle discreto.',
    features: ['Integração perfeita', 'Design invisível', 'Controle silencioso', 'Iluminação ambiente']
  }
];

export const projectTypes = {
  residential: {
    name: 'Adegas Residenciais',
    description: 'Projetos personalizados para residências, com foco em design e funcionalidade para o lar.',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=residential%20wine%20cellar%20home%20luxury%20design%20climate%20control%20wooden%20racks%20cozy%20atmosphere&image_size=landscape_4_3',
    projects: allProjects.filter(project => project.type === 'Residencial')
  },
  commercial: {
    name: 'Adegas Comerciais',
    description: 'Soluções profissionais para restaurantes, hotéis e estabelecimentos comerciais.',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=commercial%20wine%20cellar%20restaurant%20professional%20storage%20large%20capacity%20business%20environment&image_size=landscape_4_3',
    projects: allProjects.filter(project => project.type === 'Comercial')
  },
  custom: {
    name: 'Projetos Sob Medida',
    description: 'Projetos únicos e personalizados que atendem necessidades específicas e espaços diferenciados.',
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=custom%20wine%20cellar%20unique%20design%20architectural%20integration%20personalized%20luxury%20modern&image_size=landscape_4_3',
    projects: allProjects.filter(project => project.type === 'Sob Medida')
  }
};

export const projects = allProjects;
import { Wine, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const navigation = {
  main: [
    { name: 'Início', href: '/' },
    { name: 'Projetos', href: '/projetos' },
    { name: 'Sobre Nós', href: '/sobre-nos' },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Contato', href: '/contato' },
  ],
  social: [
    {
      name: 'Facebook',
      href: '#',
      icon: Facebook,
    },
    {
      name: 'Instagram',
      href: '#',
      icon: Instagram,
    },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-wine-900" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              <Wine className="h-8 w-8 text-yellow-400" />
              <span className="text-2xl font-bold text-white font-serif">eCellar</span>
            </div>
            <p className="text-sm leading-6 text-wine-200">
              Especialistas em climatização de adegas com mais de 28 anos de experiência,
              criando ambientes perfeitos para conservação de vinhos.
            </p>
            <div className="flex space-x-6">
              {navigation.social.map((item) => (
                <a key={item.name} href={item.href} className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white font-serif">Navegação</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.main.map((item) => (
                    <li key={item.name}>
                      <Link to={item.href} className="text-sm leading-6 text-wine-200 hover:text-yellow-400 transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white font-serif">Contato</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm text-wine-200">Bento Gonçalves, RS</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm text-wine-200">(54) 3456-7890</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm text-wine-200">contato@ecellar.com.br</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-wine-700 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-wine-300 text-center">
            &copy; 2024 eCellar. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
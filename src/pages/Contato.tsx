import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import SEO from '../components/SEO';

export default function Contato() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envio do formulário
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simular cadastro na newsletter
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setNewsletterSubmitted(true);
    setNewsletterEmail('');
    
    setTimeout(() => setNewsletterSubmitted(false), 3000);
  };

  return (
    <>
      <SEO 
        title="Contato - Ecellar Climatização"
        description="Entre em contato com a Ecellar para orçamentos de climatização de adegas, consultoria técnica e suporte. Atendimento especializado em Porto Alegre."
        keywords="contato climatização, orçamento adega, consultoria vinhos, suporte técnico, Porto Alegre, refrigeração"
        url="/contato"
      />
      <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-wine-800">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=wine%20estate%20contact%20elegant%20building%20entrance%20professional%20photography%20welcoming&image_size=landscape_16_9"
            alt="Contato eCellar"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">
            Entre em Contato
          </h1>
          <p className="text-xl text-wine-100 max-w-3xl mx-auto">
            Estamos aqui para atendê-lo. Entre em contato conosco para reservas, 
            informações ou qualquer dúvida sobre nossos vinhos e experiências.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Formulário de Contato */}
          <div>
            <div className="mb-8">
              <h2 className="section-title text-left">Envie sua Mensagem</h2>
              <p className="text-gray-600">
                Preencha o formulário abaixo e entraremos em contato em até 24 horas.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-green-800 mb-2">
                  Mensagem Enviada!
                </h3>
                <p className="text-green-600">
                  Obrigado pelo seu contato. Responderemos em breve!
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-green-700 hover:text-green-800 font-medium"
                >
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500 transition-colors"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500 transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500 transition-colors"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Assunto *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500 transition-colors"
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="orcamento">Orçamento de Projeto</option>
                      <option value="consultoria">Consultoria Técnica</option>
                      <option value="manutencao">Manutenção e Suporte</option>
                      <option value="comercial">Projeto Comercial</option>
                      <option value="parceria">Parceria Comercial</option>
                      <option value="outros">Outros</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wine-500 focus:border-wine-500 transition-colors resize-none"
                    placeholder="Conte-nos como podemos ajudá-lo..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Informações de Contato */}
          <div>
            <div className="mb-8">
              <h2 className="section-title text-left">Informações de Contato</h2>
              <p className="text-gray-600">
                Visite-nos ou entre em contato através dos canais abaixo.
              </p>
            </div>

            <div className="space-y-8">
              {/* Endereço */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-wine-100 rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-wine-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-wine-800 mb-2">Endereço</h3>
                  <p className="text-gray-600">
                    Rua da Climatização, 1234<br />
                    Bento Gonçalves - RS<br />
                    CEP: 95700-000
                  </p>
                </div>
              </div>

              {/* Telefone */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-wine-100 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-wine-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-wine-800 mb-2">Telefone</h3>
                  <p className="text-gray-600">
                    (54) 3455-1234<br />
                    (54) 99999-5678
                  </p>
                </div>
              </div>

              {/* E-mail */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-wine-100 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-wine-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-wine-800 mb-2">E-mail</h3>
                  <p className="text-gray-600">
                    contato@ecellar.com.br<br />
                    projetos@ecellar.com.br
                  </p>
                </div>
              </div>

              {/* Horário */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-wine-100 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-wine-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-wine-800 mb-2">Horário de Funcionamento</h3>
                  <div className="text-gray-600 space-y-1">
                    <p>Segunda a Sexta: 9h às 18h</p>
                    <p>Sábado: 9h às 17h</p>
                    <p>Domingo: 10h às 16h</p>
                    <p className="text-sm text-wine-600 font-medium mt-2">
                      * Consultorias mediante agendamento
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mapa */}
            <div className="mt-12">
              <h3 className="font-semibold text-wine-800 mb-4">Localização</h3>
              <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Mapa Interativo</p>
                  <p className="text-sm">Serra Gaúcha - RS</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <section className="py-20 bg-wine-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold mb-6">
              Receba Nossas Novidades
            </h2>
            <p className="text-xl text-wine-100 mb-8">
              Receba dicas técnicas sobre conservação de vinhos, novidades em
              climatização e informações sobre nossos projetos exclusivos.
            </p>
            
            {newsletterSubmitted ? (
              <div className="bg-white/10 rounded-2xl p-8">
                <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-2xl font-semibold mb-2">Cadastro Realizado!</h3>
                <p className="text-wine-100">
                  Obrigado por se inscrever. Em breve você receberá nossas novidades!
                </p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Seu melhor e-mail"
                    required
                    className="flex-1 px-6 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-wine-300 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-gold-500 text-wine-900 px-8 py-3 rounded-lg font-semibold hover:bg-gold-400 transition-colors whitespace-nowrap"
                  >
                    Cadastrar
                  </button>
                </div>
                <p className="text-sm text-wine-200 mt-4">
                  Prometemos não enviar spam. Você pode cancelar a qualquer momento.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Perguntas Frequentes</h2>
            <p className="section-subtitle">
              Respostas rápidas para as dúvidas mais comuns.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-wine-50 rounded-2xl p-6">
              <h3 className="font-semibold text-wine-800 mb-3">
                Preciso agendar para uma consultoria técnica?
              </h3>
              <p className="text-gray-600">
                Sim, todas as consultorias devem ser agendadas com antecedência.
                Entre em contato conosco para verificar disponibilidade.
              </p>
            </div>
            
            <div className="bg-wine-50 rounded-2xl p-6">
              <h3 className="font-semibold text-wine-800 mb-3">
                Vocês fazem manutenção dos sistemas?
              </h3>
              <p className="text-gray-600">
                Sim, oferecemos serviços completos de manutenção e suporte
                técnico para todos os nossos sistemas de climatização.
              </p>
            </div>
            
            <div className="bg-wine-50 rounded-2xl p-6">
              <h3 className="font-semibold text-wine-800 mb-3">
                Qual o prazo para instalação?
              </h3>
              <p className="text-gray-600">
                O prazo varia conforme a complexidade do projeto, geralmente
                entre 15 a 45 dias após aprovação do projeto.
              </p>
            </div>
            
            <div className="bg-wine-50 rounded-2xl p-6">
              <h3 className="font-semibold text-wine-800 mb-3">
                Oferecem garantia nos projetos?
              </h3>
              <p className="text-gray-600">
                Sim, todos os nossos projetos incluem garantia completa
                de equipamentos e instalação por 2 anos.
              </p>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
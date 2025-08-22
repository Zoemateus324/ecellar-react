import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

export default function SEO({
  title = 'Ecellar - Climatização de Adegas em Porto Alegre',
  description = 'Especialistas em climatização de adegas em Porto Alegre. Projetos personalizados para conservação perfeita de vinhos com tecnologia avançada e design exclusivo.',
  keywords = 'climatização, adega climatizada, Porto Alegre, refrigeração, vinhos, projetos personalizados, conservação de vinhos, climatização residencial',
  image = 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20wine%20cellar%20with%20climate%20control%20system%20elegant%20design&image_size=landscape_16_9',
  url = 'https://ecellar.com.br',
  type = 'website'
}: SEOProps) {
  const fullTitle = title.includes('Ecellar') ? title : `${title} | Ecellar`;
  const fullUrl = url.startsWith('http') ? url : `https://ecellar.com.br${url}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content="Ecellar" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />
    </Helmet>
  );
}
import { Helmet } from 'react-helmet-async'

export default function SEO({
  title = 'Portfolio',
  description = 'Professional portfolio showcasing web development, design, and creative work.',
  keywords = 'portfolio, web developer, designer, react, frontend',
  image = '/og-image.png',
  url,
}) {
  const fullTitle = title === 'Portfolio' ? title : `${title} | Portfolio`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}

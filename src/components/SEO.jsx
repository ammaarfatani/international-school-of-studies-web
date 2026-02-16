import { Helmet } from 'react-helmet-async'

const SEO = ({ 
  title = 'International School of Studies', 
  description = 'Leading international school offering world-class education with global curriculum. Admissions open for Primary, Middle Years, and O/A Levels.',
  keywords = 'international school, education, O levels, A levels, Karachi school, admission',
  image = '/og-image.jpg'
}) => {
  const siteUrl = 'https://www.iss.edu.pk' // Replace with actual URL
  
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${image}`} />
      <meta property="og:url" content={siteUrl} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${image}`} />
      
      {/* Additional SEO */}
      <link rel="canonical" href={siteUrl} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content="International School of Studies" />
    </Helmet>
  )
}

export default SEO

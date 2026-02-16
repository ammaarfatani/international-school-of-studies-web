import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import HeroSection from '../sections/HeroSection'
import WelcomeSection from '../sections/WelcomeSection'
import AcademicsPreview from '../sections/AcademicsPreview'
import WhyChooseUs from '../sections/WhyChooseUs'
import StatsSection from '../sections/StatsSection'
import TestimonialsSection from '../sections/TestimonialsSection'
import NewsEventsPreview from '../sections/NewsEventsPreview'
import CTASection from '../sections/CTASection'

const Home = () => {
  return (
    <>
      <SEO 
        title="International School of Studies - Excellence in Education"
        description="Leading international school in Karachi offering world-class education with global curriculum. Admissions open for Primary, Middle Years, and O/A Levels."
      />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <WelcomeSection />
        <WhyChooseUs />
        <AcademicsPreview />
        <StatsSection />
        <TestimonialsSection />
        <NewsEventsPreview />
        <CTASection />
      </motion.div>
    </>
  )
}

export default Home

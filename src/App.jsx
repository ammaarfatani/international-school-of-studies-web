import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import LoadingSpinner from './components/LoadingSpinner'

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Academics = lazy(() => import('./pages/Academics'))
const Faculty = lazy(() => import('./pages/Faculty'))
const Achievements = lazy(() => import('./pages/Achievements'))
const MediaEvents = lazy(() => import('./pages/MediaEvents'))
const Resources = lazy(() => import('./pages/Resources'))
const Admissions = lazy(() => import('./pages/Admissions'))
const FeeStructure = lazy(() => import('./pages/FeeStructure'))
const Contact = lazy(() => import('./pages/Contact'))

function App() {
  return (
    <Layout>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/media-events" element={<MediaEvents />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/fee-structure" element={<FeeStructure />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App

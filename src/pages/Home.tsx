import {
  Navigation,
  Hero,
  Services,
  Process,
  Technologies,
  Portfolio,
  Testimonials,
  CTA,
  Footer
} from '../components/landing'

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Services />
      <Process />
      <Technologies />
      <Portfolio />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

export default Home

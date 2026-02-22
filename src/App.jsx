import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Creators from './components/Creators'
import Brands from './components/Brands'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Divider from './components/Divider'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Creators />
        <Divider />
        <Brands />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

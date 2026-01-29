import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import Quote from './components/Quote'
import Artists from './components/Artists'
import Styles from './components/Styles'
import AboutUs from './components/AboutUs'
import FAQ from './components/FAQ'
import LatestPosts from './components/LatestPosts'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-[#12100c] text-white overflow-x-hidden">
      <Hero />
      <Divider />
      <Portfolio />
      <Divider />
      <Quote />
      <Divider />
      <Artists />
      <Divider />
      <Styles />
      <AboutUs />
      <FAQ />
      <LatestPosts />
      <Footer />
    </div>
  )
}

function Divider() {
  return (
    <div className="w-full max-w-[1851px] mx-auto h-0 border-t border-[#f5c35b] ml-[1px]" />
  )
}

export default App

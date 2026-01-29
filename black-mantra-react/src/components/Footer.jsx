import { useState } from 'react'

const Footer = () => {
  const [email, setEmail] = useState('')

  const leftLinks = ['Home Page', 'PORTFOLIO', 'about us']
  const rightLinks = ['Styles', 'feedback', 'contacts']

  const handleSubscribe = (e) => {
    e.preventDefault()
    console.log('Subscribe:', email)
    setEmail('')
  }

  return (
    <footer className="relative py-8 px-6 lg:px-14">
      {/* Background Rectangle */}
      <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-[#12100c] to-[#1a1815]" />
      
      {/* Decorative Lines */}
      <object data="/assets/footer-graphic.svg" type="image/svg+xml" className="absolute left-[25%] top-0 h-full w-px" />
      <object data="/assets/footer-graphic.svg" type="image/svg+xml" className="absolute right-[25%] top-0 h-full w-px" />

      <div className="relative z-10 max-w-[1800px] mx-auto">
        {/* Newsletter Section */}
        <div className="flex flex-col items-center mb-12">
          <object data="/assets/footer-graphic3.svg" type="image/svg+xml" className="mb-4" />
          <object data="/assets/footer-a-a-a-a.svg" type="image/svg+xml" className="mb-4" />
          
          <h3 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-2xl md:text-3xl mb-6 text-center">
            Subscribe to our Newsletter
          </h3>
          
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-xl w-full">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email.."
              className="flex-1 px-6 py-4 bg-[#2a2722] border border-[#f5c35b]/30 rounded-full text-white placeholder:text-white/50 focus:outline-none focus:border-[#f5c35b] transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#f5c35b] text-[#12100c] font-bold rounded-full hover:brightness-110 transition-all"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>

        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-8">
          {/* Left Navigation */}
          <div className="flex flex-col gap-3">
            {leftLinks.map((link, index) => (
              <a
                key={index}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="text-white/80 hover:text-[#f5c35b] transition-colors uppercase tracking-wider text-sm"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Logo */}
          <div className="flex flex-col items-center gap-2">
            <img src="/assets/footer-bm.png" alt="Black Mantra Logo" className="w-20 md:w-24" />
          </div>

          {/* Right Navigation */}
          <div className="flex flex-col gap-3">
            {rightLinks.map((link, index) => (
              <a
                key={index}
                href={`#${link.toLowerCase()}`}
                className="text-white/80 hover:text-[#f5c35b] transition-colors uppercase tracking-wider text-sm"
              >
                {link}
              </a>
            ))}
          </div>
          
          {/* Social Icons */}
          <object data="/assets/footer-graphic4.svg" type="image/svg+xml" className="w-auto h-auto" />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-[#f5c35b]/20 text-sm text-white/60">
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#f5c35b] transition-colors">Terms & conditions</a>
            <a href="#" className="hover:text-[#f5c35b] transition-colors">Privacy policy</a>
          </div>
          <p>© All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

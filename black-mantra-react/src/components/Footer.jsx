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
    <footer className="relative py-6 sm:py-8 px-4 sm:px-6 lg:px-14">
      {/* Background Rectangle */}
      <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-[#12100c] to-[#1a1815]" />
      
      {/* Decorative Lines - hidden on mobile */}
      <object data="/assets/footer-graphic.svg" type="image/svg+xml" className="hidden lg:block absolute left-[25%] top-0 h-full w-px" />
      <object data="/assets/footer-graphic.svg" type="image/svg+xml" className="hidden lg:block absolute right-[25%] top-0 h-full w-px" />

      <div className="relative z-10 max-w-[1240px] mx-auto">
        {/* Newsletter Section */}
        <div className="flex flex-col items-center mb-8 sm:mb-12">
          <object data="/assets/footer-graphic3.svg" type="image/svg+xml" className="mb-2 sm:mb-4 w-32 sm:w-auto" />
          <object data="/assets/footer-a-a-a-a.svg" type="image/svg+xml" className="mb-2 sm:mb-4 w-24 sm:w-auto" />
          
          <h3 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-xl sm:text-2xl md:text-3xl mb-4 sm:mb-6 text-center px-4">
            Subscribe to our Newsletter
          </h3>
          
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-xl w-full px-4 sm:px-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email.."
              className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-[#2a2722] border border-[#f5c35b]/30 rounded-full text-white text-sm sm:text-base placeholder:text-white/50 focus:outline-none focus:border-[#f5c35b] transition-colors"
            />
            <button
              type="submit"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-[#f5c35b] text-[#12100c] font-bold text-sm sm:text-base rounded-full hover:brightness-110 transition-all whitespace-nowrap"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>

        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 py-6 sm:py-8">
          {/* Left Navigation */}
          <div className="flex flex-row lg:flex-col gap-4 sm:gap-3 flex-wrap justify-center">
            {leftLinks.map((link, index) => (
              <a
                key={index}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="text-white/80 hover:text-[#f5c35b] transition-colors uppercase tracking-wider text-xs sm:text-sm"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Logo */}
          <div className="flex flex-col items-center gap-2 order-first lg:order-none">
            <img src="/assets/footer-bm.png" alt="Black Mantra Logo" className="w-16 sm:w-20 md:w-24" />
          </div>

          {/* Right Navigation */}
          <div className="flex flex-row lg:flex-col gap-4 sm:gap-3 flex-wrap justify-center">
            {rightLinks.map((link, index) => (
              <a
                key={index}
                href={`#${link.toLowerCase()}`}
                className="text-white/80 hover:text-[#f5c35b] transition-colors uppercase tracking-wider text-xs sm:text-sm"
              >
                {link}
              </a>
            ))}
          </div>
          
          {/* Social Icons */}
          <object data="/assets/footer-graphic4.svg" type="image/svg+xml" className="w-auto h-auto scale-75 sm:scale-100" />
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-[#f5c35b]/20 text-xs sm:text-sm text-white/60">
          <div className="flex gap-4 sm:gap-6">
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

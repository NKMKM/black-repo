const Header = () => {
  const navItemsLeft = ['Home Page', 'Portfolio', 'About us']
  const navItemsRight = ['Styles', 'feedback', 'Contacts']

  return (
    <nav className="backdrop-blur-[5px] bg-[rgba(42,39,34,0.5)] rounded-[32px] px-4 sm:px-6 lg:px-24 py-[6px] flex items-center justify-center gap-2 sm:gap-4 lg:gap-[69px] flex-wrap w-full max-w-full">
      {/* Left Navigation */}
      <div className="hidden md:flex items-center gap-4 lg:gap-[52px] mt-[34px] mb-auto">
        {navItemsLeft.map((item, index) => (
          <a
            key={index}
            href={`#${item.toLowerCase().replace(' ', '-')}`}
            className="text-[rgba(255,244,235,0.8)] text-xs lg:text-lg uppercase tracking-[1.43px] hover:text-[#f5c35b] transition-colors duration-300 font-['Alfa_Slab_One'] text-left whitespace-nowrap"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Logo */}
      <img src="/assets/bm.png" alt="Black Mantra Logo" className="w-12 sm:w-16 lg:w-[94px] h-auto" />

      {/* Right Navigation */}
      <div className="hidden md:flex items-center gap-4 lg:gap-[52px] mt-[34px] mb-auto">
        {navItemsRight.map((item, index) => (
          <a
            key={index}
            href={`#${item.toLowerCase()}`}
            className="text-[rgba(255,244,235,0.8)] text-xs lg:text-lg uppercase tracking-[1.43px] hover:text-[#f5c35b] transition-colors duration-300 font-['Alfa_Slab_One'] text-left whitespace-nowrap"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Menu Icon - visible on mobile */}
      <button className="md:hidden flex flex-col gap-1 p-2">
        <span className="w-6 h-0.5 bg-[#f5c35b]"></span>
        <span className="w-6 h-0.5 bg-[#f5c35b]"></span>
        <span className="w-6 h-0.5 bg-[#f5c35b]"></span>
      </button>

      {/* Menu Icon - desktop */}
      <img src="/assets/img.png" alt="Menu" className="hidden md:block w-8 lg:w-[41px] h-auto ml-2 mt-8 mb-auto" />
    </nav>
  )
}

export default Header

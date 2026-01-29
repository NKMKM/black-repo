const Header = () => {
  const navItemsLeft = ['Home Page', 'Portfolio', 'About us']
  const navItemsRight = ['Styles', 'feedback', 'Contacts']

  return (
    <nav className="backdrop-blur-[5px] bg-[rgba(42,39,34,0.5)] rounded-[32px] px-6 lg:px-24 py-[6px] flex items-center justify-center gap-4 lg:gap-[69px] flex-wrap">
      {/* Left Navigation */}
      <div className="hidden md:flex items-center gap-8 lg:gap-[52px] mt-[34px] mb-auto">
        {navItemsLeft.map((item, index) => (
          <a
            key={index}
            href={`#${item.toLowerCase().replace(' ', '-')}`}
            className="text-[rgba(255,244,235,0.8)] text-sm lg:text-lg uppercase tracking-[1.43px] hover:text-[#f5c35b] transition-colors duration-300 font-['Alfa_Slab_One'] text-left"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Logo */}
      <img src="/assets/bm.png" alt="Black Mantra Logo" className="w-16 lg:w-[94px] h-auto" />

      {/* Right Navigation */}
      <div className="hidden md:flex items-center gap-8 lg:gap-[52px] mt-[34px] mb-auto">
        {navItemsRight.map((item, index) => (
          <a
            key={index}
            href={`#${item.toLowerCase()}`}
            className="text-[rgba(255,244,235,0.8)] text-sm lg:text-lg uppercase tracking-[1.43px] hover:text-[#f5c35b] transition-colors duration-300 font-['Alfa_Slab_One'] text-left"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Menu Icon */}
      <img src="/assets/img.png" alt="Menu" className="w-8 lg:w-[41px] h-auto ml-2 mt-8 mb-auto" />
    </nav>
  )
}

export default Header

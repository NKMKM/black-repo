const Portfolio = () => {
  const portfolioItems = Array(5).fill(null)

  return (
    <section id="portfolio" className="py-8 md:py-16">
      {/* Section Title */}
      <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-fluid-md text-center mx-6 mt-[34px]">
        Portfolio
      </h2>

      {/* Decorative Lines */}
      <div className="flex items-start gap-[337px] max-w-[1851px] mx-auto mt-[-17px] ml-[1px]">
        <div className="flex-1 h-0 border-t border-[#f5c35b] mt-[-1px]" />
        <div className="flex-1 h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Portfolio Gallery */}
      <div className="relative mt-[50px] flex items-center justify-between px-[1px] py-[249px]">
        {/* Gallery Items - Positioned absolutely to overflow */}
        <div className="absolute top-0 left-[-199px] right-[-254px] flex items-start gap-[60px]">
          {portfolioItems.map((_, index) => (
            <div
              key={index}
              className={`flex-1 max-w-[700px] h-[651px] bg-[#a6a6a6] rounded-[60px] hover:scale-105 transition-transform duration-300 cursor-pointer ${index === 1 ? 'mt-0' : 'mt-[1px]'}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <object 
          data="/assets/add-a73igur3kxgy1.svg" 
          type="image/svg+xml" 
          className="relative z-[1] w-[154px] h-[155px] flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        />
        <object 
          data="/assets/add-a73igur3kxgy2.svg" 
          type="image/svg+xml" 
          className="relative z-[2] w-[154px] h-[155px] flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        />
      </div>
    </section>
  )
}

export default Portfolio

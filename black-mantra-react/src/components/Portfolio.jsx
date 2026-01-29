const Portfolio = () => {
  const portfolioItems = Array(5).fill(null)

  return (
    <section id="portfolio" className="py-4 sm:py-8 md:py-16 overflow-hidden">
      {/* Section Title */}
      <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-3xl sm:text-5xl md:text-fluid-md text-center mx-4 sm:mx-6 mt-4 sm:mt-[34px]">
        Portfolio
      </h2>

      {/* Decorative Lines */}
      <div className="flex items-start gap-20 sm:gap-40 lg:gap-[337px] max-w-[1851px] mx-auto mt-[-17px] px-4">
        <div className="flex-1 h-0 border-t border-[#f5c35b] mt-[-1px]" />
        <div className="flex-1 h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Portfolio Gallery */}
      <div className="relative mt-8 sm:mt-[50px] flex items-center justify-between px-4 py-16 sm:py-32 lg:py-[249px]">
        {/* Gallery Items - Scrollable container */}
        <div className="absolute inset-x-0 top-0 flex items-start gap-4 sm:gap-8 lg:gap-[60px] overflow-x-auto scrollbar-hide px-4 lg:px-0 lg:left-[-199px] lg:right-[-254px]">
          {portfolioItems.map((_, index) => (
            <div
              key={index}
              className={`flex-shrink-0 w-[250px] sm:w-[400px] lg:w-[700px] h-[300px] sm:h-[450px] lg:h-[651px] bg-[#a6a6a6] rounded-[30px] sm:rounded-[60px] hover:scale-105 transition-transform duration-300 cursor-pointer ${index === 1 ? 'mt-0' : 'mt-[1px]'}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <object 
          data="/assets/add-a73igur3kxgy1.svg" 
          type="image/svg+xml" 
          className="relative z-[1] w-16 sm:w-24 lg:w-[154px] h-16 sm:h-24 lg:h-[155px] flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        />
        <object 
          data="/assets/add-a73igur3kxgy2.svg" 
          type="image/svg+xml" 
          className="relative z-[2] w-16 sm:w-24 lg:w-[154px] h-16 sm:h-24 lg:h-[155px] flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        />
      </div>
    </section>
  )
}

export default Portfolio

const Styles = () => {
  return (
    <section id="styles" className="py-4 sm:py-8">
      {/* Section Title */}
      <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-3xl sm:text-5xl lg:text-fluid-md text-center mx-4 sm:mx-6 mt-3">
        Styles
      </h2>

      {/* Decorative Lines */}
      <div className="flex items-start gap-20 sm:gap-40 lg:gap-[337px] max-w-[1851px] mx-auto px-4">
        <div className="flex-1 h-0 border-t border-[#f5c35b] mt-[-1px]" />
        <div className="flex-1 h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Styles Content */}
      <div className="relative mt-6 sm:mt-[33px] flex flex-col items-center gap-12 sm:gap-[104px] px-4 sm:px-6 pt-6 sm:pt-[37px] pb-16 sm:pb-[138px]">
        {/* Frame Image */}
        <img 
          src="/assets/frame.png" 
          alt="Frame" 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[calc(100%-16px)] sm:w-[calc(100%-32px)] max-w-[1920px]" 
        />

        {/* Style Blocks - Mobile layout */}
        <div className="relative z-[1] flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-[5px] max-w-[1639px] w-full ml-0 sm:ml-[1px]">
          {/* Left Column */}
          <div className="flex flex-col gap-4 sm:gap-[6px] flex-1 w-full">
            {/* Top Row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-end gap-4 sm:gap-[147px]">
              <div className="bg-[#a6a6a6] rounded-[29px] w-full sm:w-[491px] h-[200px] sm:h-[300px] lg:h-[772px] sm:-rotate-90 sm:-my-[140px]" />
              <div className="bg-[#a6a6a6] rounded-[29px] w-full sm:w-[343px] h-[200px] sm:h-[300px] lg:h-[491px]" />
            </div>
            {/* Bottom Row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-[51px] sm:pr-[43px]">
              <div className="bg-[#a6a6a6] rounded-[29px] w-full sm:w-[434px] h-[200px] sm:h-[350px] lg:h-[594px]" />
              <div className="bg-[#a6a6a6] rounded-[29px] w-full sm:h-[350px] lg:h-[679px] flex-1 sm:-rotate-90 sm:-my-[42px]" style={{ minHeight: '200px' }} />
            </div>
          </div>

          {/* Right Column */}
          <div className="bg-[#a6a6a6] rounded-[29px] w-full sm:w-[513px] h-[300px] sm:h-[500px] lg:h-[1091px]" />
        </div>

        {/* Bottom Line */}
        <div className="relative z-[2] w-full max-w-[1852px] h-0 border-t border-[#f5c35b] ml-0" />
      </div>
    </section>
  )
}

export default Styles

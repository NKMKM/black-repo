const Styles = () => {
  return (
    <section id="styles" className="py-8">
      {/* Section Title */}
      <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-fluid-md text-center mx-6 mt-3">
        Styles
      </h2>

      {/* Decorative Lines */}
      <div className="flex items-start gap-[337px] max-w-[1851px] mx-auto ml-[1px]">
        <div className="flex-1 h-0 border-t border-[#f5c35b] mt-[-1px]" />
        <div className="flex-1 h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Styles Content */}
      <div className="relative mt-[33px] flex flex-col items-center gap-[104px] px-6 pt-[37px] pb-[138px]">
        {/* Frame Image */}
        <img 
          src="/assets/frame.png" 
          alt="Frame" 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[1920px]" 
        />

        {/* Style Blocks */}
        <div className="relative z-[1] flex items-start gap-[5px] max-w-[1639px] w-full ml-[1px]">
          {/* Left Column */}
          <div className="flex flex-col gap-[6px] flex-1">
            {/* Top Row */}
            <div className="flex items-start justify-end gap-[147px]">
              <div className="bg-[#a6a6a6] rounded-[29px] w-[491px] h-[772px] -rotate-90 -my-[140px]" />
              <div className="bg-[#a6a6a6] rounded-[29px] w-[343px] h-[491px]" />
            </div>
            {/* Bottom Row */}
            <div className="flex items-start gap-[51px] pr-[43px]">
              <div className="bg-[#a6a6a6] rounded-[29px] w-[434px] h-[594px]" />
              <div className="bg-[#a6a6a6] rounded-[29px] h-[679px] flex-1 -rotate-90 -my-[42px]" />
            </div>
          </div>

          {/* Right Column */}
          <div className="bg-[#a6a6a6] rounded-[29px] w-[513px] h-[1091px]" />
        </div>

        {/* Bottom Line */}
        <div className="relative z-[2] w-full max-w-[1852px] h-0 border-t border-[#f5c35b] ml-0" />
      </div>
    </section>
  )
}

export default Styles

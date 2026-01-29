import Header from './Header'

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/_20260115-1201-img.png"
          alt="Background"
          className="w-full h-auto min-h-full object-cover blur-[2px]"
        />
      </div>

      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 z-[1]" 
        style={{ 
          background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.4) 42%, rgba(148, 148, 148, 0.4) 100%)',
          backgroundImage: 'url(/assets/col1.png)',
          backgroundSize: 'cover'
        }}
      />

      {/* Decorative SVG on right */}
      <div className="hidden xl:block absolute top-[212px] right-0 w-[868px] h-[887px] z-[2]">
        <object data="/assets/graphic1.svg" type="image/svg+xml" className="w-full h-full" />
      </div>

      {/* Girl Circle Placeholder */}
      <div className="hidden xl:block absolute top-[213px] right-[100px] w-[600px] h-[700px] bg-[#8b8989] rounded-[469px] z-[3]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-start px-4 sm:px-6 lg:px-[173px] py-8 sm:py-[50px] gap-8 sm:gap-16">
        {/* Header Navigation */}
        <div className="w-full flex justify-center">
          <Header />
        </div>

        {/* Hero Title */}
        <h1 className="mt-8 sm:mt-16 lg:mt-[120px] max-w-[635px] text-[#f5c35b] font-['Alfa_Slab_One'] text-2xl sm:text-4xl md:text-6xl lg:text-[96px] leading-[1.1] lg:leading-[97px] italic text-left sm:text-right">
          <span className="block">Black Mantra -</span>
          тату-дом <br />
          духовных символов
        </h1>

        {/* Book a Visit Button */}
        <div className="relative ml-0 sm:ml-[27px] mt-[15px] w-full max-w-[362px] flex items-center justify-center gap-4 sm:gap-[57px] text-[#12100c] text-lg sm:text-2xl tracking-[2.49px] py-4 sm:py-6">
          {/* Button Background */}
          <div className="absolute top-0 left-0 sm:left-[21px] right-0 sm:right-[21px] h-[60px] sm:h-[80px]">
            <object data="/assets/graphic2.svg" type="image/svg+xml" className="absolute inset-0 w-full h-full" />
          </div>
          <object data="/assets/graphic3.svg" type="image/svg+xml" className="absolute z-[1] top-0 left-1/2 sm:left-[185px] w-[100px] sm:w-[123px] h-[60px] sm:h-[80px] -translate-x-1/2 sm:translate-x-0" />
          <object data="/assets/graphic3.svg" type="image/svg+xml" className="absolute z-[2] top-0 left-1/4 sm:left-[55px] w-[100px] sm:w-[123px] h-[60px] sm:h-[80px]" />
          
          <div className="relative z-[3] flex items-center gap-4 sm:gap-[57px] ml-0 sm:ml-[5px]">
            <object data="/assets/graphic4.svg" type="image/svg+xml" className="w-3 sm:w-[15px] h-3 sm:h-[15px] mt-[9px]" />
            <span className="text-left font-['Alfa_Slab_One'] text-sm sm:text-base lg:text-xl">BOOK A VISIT</span>
            <object data="/assets/graphic4.svg" type="image/svg+xml" className="w-3 sm:w-[15px] h-3 sm:h-[15px] mt-[9px]" />
          </div>
        </div>

        {/* Working Hours */}
        <div className="ml-0 sm:ml-[27px] flex items-start gap-4 sm:gap-6">
          <div className="relative w-10 sm:w-[52px] h-10 sm:h-[52px] bg-[#f5c35b] rounded-lg flex-shrink-0">
            <object data="/assets/access-time.svg" type="image/svg+xml" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5" />
          </div>
          <div className="mt-[1px] flex flex-col gap-3 sm:gap-[21px] py-[5px]">
            <div className="flex items-start justify-start gap-2 sm:gap-[14px] text-sm sm:text-lg tracking-[-0.36px]">
              <span className="text-[#f5c35b] text-left">Mon-Fri</span>
              <span className="text-white text-left">11:00-21:00</span>
            </div>
            <div className="flex items-start justify-start gap-2 sm:gap-[17px] text-sm sm:text-lg tracking-[-0.36px]">
              <span className="text-[#f5c35b] text-left">Sat-Sun</span>
              <span className="text-white text-left">14:00-20:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

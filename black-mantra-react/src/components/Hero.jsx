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
      <div className="hidden lg:block absolute top-[212px] right-0 w-[868px] h-[887px] z-[2]">
        <object data="/assets/graphic1.svg" type="image/svg+xml" className="w-full h-full" />
      </div>

      {/* Girl Circle Placeholder */}
      <div className="hidden lg:block absolute top-[213px] right-[100px] w-[600px] h-[700px] bg-[#8b8989] rounded-[469px] z-[3]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-start px-6 lg:px-[173px] py-[50px] gap-16">
        {/* Header Navigation */}
        <div className="w-full flex justify-center">
          <Header />
        </div>

        {/* Hero Title */}
        <h1 className="mt-[120px] max-w-[635px] text-[#f5c35b] font-['Alfa_Slab_One'] text-4xl md:text-6xl lg:text-[96px] leading-[0.9] lg:leading-[97px] italic text-right">
          <span className="block">Black Mantra -</span>
          тату-дом <br />
          духовных символов
        </h1>

        {/* Book a Visit Button */}
        <div className="relative ml-[27px] mt-[15px] w-[362px] flex items-center gap-[57px] text-[#12100c] text-2xl tracking-[2.49px] py-6">
          {/* Button Background */}
          <div className="absolute top-0 left-[21px] right-[21px] h-[80px]">
            <object data="/assets/graphic2.svg" type="image/svg+xml" className="absolute inset-0 w-full h-full" />
          </div>
          <object data="/assets/graphic3.svg" type="image/svg+xml" className="absolute z-[1] top-0 left-[185px] w-[123px] h-[80px]" />
          <object data="/assets/graphic3.svg" type="image/svg+xml" className="absolute z-[2] top-0 left-[55px] w-[123px] h-[80px]" />
          
          <div className="relative z-[3] flex items-center gap-[57px] ml-[5px]">
            <object data="/assets/graphic4.svg" type="image/svg+xml" className="w-[15px] h-[15px] mt-[9px]" />
            <span className="text-left font-['Alfa_Slab_One']">BOOK A VISIT</span>
            <object data="/assets/graphic4.svg" type="image/svg+xml" className="w-[15px] h-[15px] mt-[9px]" />
          </div>
        </div>

        {/* Working Hours */}
        <div className="ml-[27px] flex items-start gap-6">
          <div className="relative w-[52px] h-[52px] bg-[#f5c35b] rounded-lg flex-shrink-0">
            <object data="/assets/access-time.svg" type="image/svg+xml" className="absolute top-4 left-1/2 -translate-x-1/2 w-5 h-5" />
          </div>
          <div className="mt-[1px] w-[203px] flex flex-col gap-[21px] py-[5px]">
            <div className="flex items-start justify-center gap-[14px] mr-[7px] text-lg tracking-[-0.36px]">
              <span className="text-[#f5c35b] text-left -mt-[5px] -mb-[6px]">Mon-Fri</span>
              <span className="text-white text-left -mt-[5px] -mb-[6px]">11:00-21:00</span>
            </div>
            <div className="flex items-start justify-center gap-[17px] text-lg tracking-[-0.36px]">
              <span className="text-[#f5c35b] text-left -mt-[5px] -mb-[6px]">Sat-Sun</span>
              <span className="text-white text-left -mt-[5px] -mb-[6px]">14:00-20:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

const ArtistCard = ({ name = "Name", lastName = "last name", experience = "15 years" }) => {
  return (
    <div className="relative w-[180px] sm:w-[250px] lg:w-[336px] min-h-[350px] sm:min-h-[450px] lg:min-h-[600px] flex-shrink-0 text-center">
      {/* Decorative Group Background */}
      <div 
        className="absolute top-[280px] sm:top-[350px] lg:top-[468px] left-1/2 -translate-x-1/2 w-[150px] sm:w-[200px] lg:w-[259px] h-[70px] sm:h-[90px] lg:h-[120px]"
        style={{ background: "url('/assets/property-1-default-group/property-1-default-group.png') center / cover no-repeat" }}
      >
        <object 
          data="/assets/property-1-default-group/property-1-default-graphic.svg" 
          type="image/svg+xml" 
          className="absolute top-[43px] sm:top-[55px] lg:top-[73px] left-1/2 -translate-x-1/2 w-4 sm:w-5 lg:w-7 h-4 sm:h-5 lg:h-7 -ml-[1px]"
        />
      </div>

      {/* Card Inner */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] sm:w-[200px] lg:w-[259px] flex flex-col gap-[2px] sm:gap-1 p-1 sm:p-[6px] pb-10 sm:pb-16 lg:pb-[83px]"
        style={{ 
          background: "url('/assets/property-1-default-group/property-1-default-group.png') center / cover no-repeat, linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))" 
        }}
      >
        {/* Experience Badge */}
        <div className="relative mx-auto w-[60px] sm:w-[75px] lg:w-[93px] min-h-[12px] sm:min-h-[15px] lg:min-h-[19px] text-[#362019] text-xs sm:text-sm lg:text-xl font-['Alfa_Slab_One'] italic leading-[1.5]">
          <object 
            data="/assets/card-row/card-graphic.svg" 
            type="image/svg+xml" 
            className="absolute top-0 left-0 w-full h-[12px] sm:h-[15px] lg:h-[19px]"
          />
          <p className="absolute top-[-3px] sm:top-[-4px] lg:top-[-5px] left-[7px] sm:left-[9px] lg:left-[11px] text-[8px] sm:text-xs lg:text-base">{experience}</p>
        </div>

        {/* Divider 1 */}
        <div className="h-0 border-t border-[#f5c35b] mt-[1px]" />

        {/* Decorative Row 1 */}
        <div className="flex items-start justify-center gap-2 sm:gap-3 lg:gap-[17px] ml-[1px] sm:ml-[2px] mt-[1px] sm:mt-[2px]">
          <img src="/assets/row/row-flower.png" alt="" className="w-5 sm:w-7 lg:w-10 -ml-1 sm:-ml-[4px] lg:-ml-[6px] -mt-[3px] sm:-mt-[4px] lg:-mt-[5px] -mb-[3px] sm:-mb-[4px] lg:-mb-[5px]" />
          <img src="/assets/row/row-om.png" alt="" className="w-6 sm:w-8 lg:w-11 -mt-1 sm:-mt-[6px] lg:-mt-[8px]" />
          <img src="/assets/row/row-flower.png" alt="" className="w-5 sm:w-7 lg:w-10 -mr-1 sm:-mr-[4px] lg:-mr-[6px] -mt-[2px] sm:-mt-[3px]" />
        </div>

        {/* Divider 2 */}
        <div className="h-0 border-t border-[#f5c35b]" />

        {/* Artist Name */}
        <h3 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-xl sm:text-3xl lg:text-[54px] leading-[0.907] mt-4 sm:mt-6 lg:mt-[34px]">
          {name}<br /> {lastName}
        </h3>

        {/* Divider 3 */}
        <div className="h-0 border-t border-[#f5c35b] mt-3 sm:mt-4 lg:mt-[26px]" />

        {/* Decorative Row 2 */}
        <div className="flex items-start justify-center gap-2 sm:gap-3 lg:gap-[17px] ml-[1px] sm:ml-[2px] mt-[1px] sm:mt-[2px]">
          <img src="/assets/row/row-flower.png" alt="" className="w-5 sm:w-7 lg:w-10 -ml-1 sm:-ml-[4px] lg:-ml-[6px] -mt-[2px] sm:-mt-[3px] lg:-mt-[4px]" />
          <img src="/assets/row/row-om.png" alt="" className="w-6 sm:w-8 lg:w-11 -mt-1 sm:-mt-[6px] lg:-mt-[8px]" />
          <img src="/assets/row/row-flower.png" alt="" className="w-5 sm:w-7 lg:w-10 -mr-1 sm:-mr-[4px] lg:-mr-[6px] -mt-[2px] sm:-mt-[3px]" />
        </div>

        {/* Divider 4 */}
        <div className="h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Artist Photo Circle */}
      <div className="absolute top-[180px] sm:top-[230px] lg:top-[310px] left-1/2 -translate-x-1/2 w-[100px] sm:w-[140px] lg:w-[192px] h-[100px] sm:h-[140px] lg:h-[192px] bg-[#d9d9d9] rounded-full" />

      {/* Frame Image */}
      <img 
        src="/assets/property-1-default/property-1-default-fwefe.png" 
        alt="" 
        className="absolute top-[155px] sm:top-[200px] lg:top-[264px] left-1/2 -translate-x-1/2 w-[180px] sm:w-[250px] lg:w-[336px]"
      />

      {/* Lotus Decorations - hidden on mobile */}
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower.png" 
        alt="" 
        className="hidden sm:block absolute top-[180px] lg:top-[302px] right-0 w-5 lg:w-[41px] -rotate-90"
      />
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower.png" 
        alt="" 
        className="hidden sm:block absolute top-[310px] lg:top-[510px] right-0 w-5 lg:w-[41px] -rotate-90"
      />
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower2.png" 
        alt="" 
        className="hidden sm:block absolute top-[180px] lg:top-[302px] left-0 w-5 lg:w-[41px] -rotate-90"
      />
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower2.png" 
        alt="" 
        className="hidden sm:block absolute top-[310px] lg:top-[510px] left-0 w-5 lg:w-[41px] -rotate-90"
      />

      {/* Bottom Gradient Bar */}
      <div className="absolute top-[320px] sm:top-[400px] lg:top-[539px] left-1/2 -translate-x-1/2 filter blur-[1px] sm:blur-[2px] w-[120px] sm:w-[170px] lg:w-[219px] h-[18px] sm:h-[25px] lg:h-[33px] bg-gradient-to-r from-[rgba(82,53,37,0.11)] via-[rgba(255,255,255,0.58)] to-[rgba(82,53,37,0.11)] border border-[#d9b779]" />
    </div>
  )
}

const Artists = () => {
  const artistsTop = Array(5).fill({ name: "Name", lastName: "last name" })
  const artistsBottom = Array(5).fill({ name: "Name", lastName: "last name" })

  return (
    <section id="artists" className="py-4 sm:py-8">
      {/* Section Title */}
      <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-3xl sm:text-5xl lg:text-[clamp(47px,5vw,96px)] leading-[1.01] text-center mx-4 sm:mx-6 mt-4 sm:mt-6">
        Artists
      </h2>

      {/* Decorative Lines */}
      <div className="flex items-start gap-20 sm:gap-40 lg:gap-[337px] max-w-[1851px] mx-auto px-4">
        <div className="flex-1 h-0 border-t border-[#f5c35b] mt-[-1px]" />
        <div className="flex-1 h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Artists Grid */}
      <div className="max-w-[1680px] mx-auto mt-6 sm:mt-12 flex flex-col gap-4 sm:gap-[17px]">
        {/* Top Row - Scrollable on mobile */}
        <div className="flex items-start gap-2 sm:gap-0 overflow-x-auto scrollbar-hide px-4 lg:px-0 lg:justify-center">
          {artistsTop.map((artist, index) => (
            <ArtistCard key={`top-${index}`} {...artist} />
          ))}
        </div>

        {/* Bottom Row - Scrollable on mobile */}
        <div className="flex items-start gap-2 sm:gap-0 overflow-x-auto scrollbar-hide px-4 lg:px-0 lg:justify-center">
          {artistsBottom.map((artist, index) => (
            <ArtistCard key={`bottom-${index}`} {...artist} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Artists

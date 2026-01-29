const ArtistCard = ({ name = "Name", lastName = "last name", experience = "15 years" }) => {
  return (
    <div className="artist-card">
      {/* Decorative Group Background */}
      <div 
        className="absolute top-[468px] left-1/2 -translate-x-1/2 w-[259px] h-[120px]"
        style={{ background: "url('/assets/property-1-default-group/property-1-default-group.png') center / cover no-repeat" }}
      >
        <object 
          data="/assets/property-1-default-group/property-1-default-graphic.svg" 
          type="image/svg+xml" 
          className="absolute top-[73px] left-1/2 -translate-x-1/2 w-7 h-7 -ml-[1px]"
        />
      </div>

      {/* Card Inner */}
      <div className="artist-card-inner">
        {/* Experience Badge */}
        <div className="relative mx-auto w-[93px] min-h-[19px] text-[#362019] text-xl font-['Alfa_Slab_One'] italic leading-[1.5]">
          <object 
            data="/assets/card-row/card-graphic.svg" 
            type="image/svg+xml" 
            className="absolute top-0 left-0 w-[93px] h-[19px]"
          />
          <p className="absolute top-[-5px] left-[11px]">{experience}</p>
        </div>

        {/* Divider 1 */}
        <div className="h-0 border-t border-[#f5c35b] mt-[1px]" />

        {/* Decorative Row 1 */}
        <div className="flex items-start justify-center gap-[17px] ml-[2px] mt-[2px]">
          <img src="/assets/row/row-flower.png" alt="" className="w-10 -ml-[6px] -mt-[5px] -mb-[5px]" />
          <img src="/assets/row/row-om.png" alt="" className="w-11 -mt-[8px]" />
          <img src="/assets/row/row-flower.png" alt="" className="w-10 -mr-[6px] -mt-[3px]" />
        </div>

        {/* Divider 2 */}
        <div className="h-0 border-t border-[#f5c35b]" />

        {/* Artist Name */}
        <h3 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-[54px] leading-[0.907] mt-[34px]">
          {name}<br /> {lastName}
        </h3>

        {/* Divider 3 */}
        <div className="h-0 border-t border-[#f5c35b] mt-[26px]" />

        {/* Decorative Row 2 */}
        <div className="flex items-start justify-center gap-[17px] ml-[2px] mt-[2px]">
          <img src="/assets/row/row-flower.png" alt="" className="w-10 -ml-[6px] -mt-[4px]" />
          <img src="/assets/row/row-om.png" alt="" className="w-11 -mt-[8px]" />
          <img src="/assets/row/row-flower.png" alt="" className="w-10 -mr-[6px] -mt-[3px]" />
        </div>

        {/* Divider 4 */}
        <div className="h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Artist Photo Circle */}
      <div className="artist-circle" />

      {/* Frame Image */}
      <img 
        src="/assets/property-1-default/property-1-default-fwefe.png" 
        alt="" 
        className="artist-frame"
      />

      {/* Lotus Decorations */}
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower.png" 
        alt="" 
        className="artist-lotus-right-top"
      />
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower.png" 
        alt="" 
        className="artist-lotus-right-bottom"
      />
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower2.png" 
        alt="" 
        className="artist-lotus-left-top"
      />
      <img 
        src="/assets/property-1-default/property-1-default-lotus-flower2.png" 
        alt="" 
        className="artist-lotus-left-bottom"
      />

      {/* Bottom Gradient Bar */}
      <div className="artist-bottom-bar" />
    </div>
  )
}

const Artists = () => {
  const artistsTop = Array(5).fill({ name: "Name", lastName: "last name" })
  const artistsBottom = Array(5).fill({ name: "Name", lastName: "last name" })

  return (
    <section id="artists" className="py-8">
      {/* Section Title */}
      <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-[clamp(47px,5vw,96px)] leading-[1.01] text-center mx-6 mt-6">
        Artists
      </h2>

      {/* Decorative Lines */}
      <div className="flex items-start gap-[337px] max-w-[1851px] mx-auto ml-[1px]">
        <div className="flex-1 h-0 border-t border-[#f5c35b] mt-[-1px]" />
        <div className="flex-1 h-0 border-t border-[#f5c35b]" />
      </div>

      {/* Artists Grid */}
      <div className="max-w-[1680px] mx-auto mt-12 flex flex-col gap-[17px]">
        {/* Top Row */}
        <div className="flex items-start gap-0 overflow-x-auto scrollbar-hide">
          {artistsTop.map((artist, index) => (
            <ArtistCard key={`top-${index}`} {...artist} />
          ))}
        </div>

        {/* Bottom Row */}
        <div className="flex items-start gap-0 overflow-x-auto scrollbar-hide">
          {artistsBottom.map((artist, index) => (
            <ArtistCard key={`bottom-${index}`} {...artist} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Artists

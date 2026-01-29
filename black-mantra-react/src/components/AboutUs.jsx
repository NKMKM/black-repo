const AboutUs = () => {
  return (
    <section 
      id="about-us" 
      className="relative"
      style={{ background: "url('/assets/col2.png') center / cover no-repeat" }}
    >
      <div className="max-w-[1900px] mx-auto px-[14px] pt-8 pb-[441px]">
        <div className="flex flex-col lg:flex-row gap-[45px] ml-[97px] mr-[40px] pl-[1px]">
          {/* Left Content */}
          <div className="flex-1 -mt-[22px] flex flex-col items-start gap-5 text-left">
            <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-[96px] leading-normal">
              About us
            </h2>
            <p className="text-[#b8860b] text-lg leading-relaxed self-stretch">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ligula purus, 
              congue sit amet sollicitudin eu, mattis in massa. Duis sapien dui, viverra laoreet 
              efficitur et, elementum sed mauris. Cras eu ullamcorper neque. Proin eu libero rhoncus, 
              malesuada massa sodales, ornare quam. Nam aliquet, turpis at sagittis porttitor, 
              magna arcu interdum risus, et porta diam purus eu libero. Curabitur ac laoreet libero. 
              Mauris sollicitudin, justo eget tincidunt lobortis, purus libero egestas est, eget 
              sagittis leo risus et ante. Maecenas vestibulum facilisis mollis. Proin laoreet tortor 
              vitae ipsum congue, id dignissim ipsum ornare. Praesent tristique nisl tellus, ornare 
              interdum velit laoreet id. Sed elementum faucibus congue. Aenean laoreet id magna a 
              tincidunt. Integer sed sollicitudin ipsum. Praesent eu sapien in sapien scelerisque 
              aliquam at id ligula. Pellentesque vel neque fringilla, sagittis lacus nec, cursus risus.
            </p>
          </div>

          {/* Right Content - Image Gallery */}
          <div className="flex-1 relative py-[244px] px-[266px]">
            <div className="absolute top-0 left-0 right-0 py-[60px]">
              {/* Image 1 - Right */}
              <div className="ml-auto max-w-[346px] w-full h-[415px] bg-[#d9d9d9]" />
              {/* Image 2 - Middle */}
              <div className="absolute z-[1] top-[25px] right-[171px] max-w-[405px] w-[calc(100%-171px)] h-[486px] bg-[#b5b0b0]" />
              {/* Image 3 - Left */}
              <div className="absolute z-[2] top-0 right-[381px] max-w-[445px] w-[calc(100%-381px)] h-[536px] bg-[#aeaeae]" />
            </div>
            {/* Play Button */}
            <div className="relative z-[3] ml-auto w-12 h-12 bg-[rgba(245,195,91,0.58)] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <object data="/assets/icon-ionicons.svg" type="image/svg+xml" className="absolute top-3 left-1/2 -translate-x-1/2 ml-[2px] w-4 h-6" />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="ml-5 mt-[173px] h-0 border-t border-[#f5c35b]" />

        {/* Feedback Section */}
        <div className="mt-[55px] text-center">
          <h2 className="text-[#c9a227] font-['Alfa_Slab_One'] text-[clamp(47px,5vw,96px)] leading-[1.01]">
            feeedback
          </h2>
          <div className="flex items-start gap-[318px] ml-10 mt-4">
            <div className="flex-1 h-0 border-t border-[#f5c35b]" />
            <div className="flex-1 h-0 border-t border-[#f5c35b]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs

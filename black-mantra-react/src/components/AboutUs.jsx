const AboutUs = () => {
  return (
    <section 
      id="about-us" 
      className="relative"
      style={{ background: "url('/assets/col2.png') center / cover no-repeat" }}
    >
      <div className="max-w-[1900px] mx-auto px-4 sm:px-[14px] pt-8 pb-16 sm:pb-[100px]">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-[45px] ml-0 sm:ml-[97px] mr-0 sm:mr-[40px] pl-0 sm:pl-[1px]">
          {/* Left Content */}
          <div className="flex-1 mt-0 sm:-mt-[22px] flex flex-col items-start gap-4 sm:gap-5 text-left">
            <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-4xl sm:text-6xl lg:text-[96px] leading-normal">
              About us
            </h2>
            <p className="text-[#b8860b] text-sm sm:text-base lg:text-lg leading-relaxed self-stretch">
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
          <div className="flex-1 relative py-8 sm:py-16 lg:py-[60px]">
            <div className="relative flex justify-end gap-4 sm:gap-0">
              {/* Image 1 - Right */}
              <div className="w-[100px] sm:w-[200px] lg:w-[346px] h-[150px] sm:h-[300px] lg:h-[415px] bg-[#d9d9d9]" />
              {/* Image 2 - Middle */}
              <div className="absolute z-[1] top-[25px] right-[80px] sm:right-[120px] lg:right-[171px] w-[100px] sm:w-[250px] lg:w-[405px] h-[170px] sm:h-[350px] lg:h-[486px] bg-[#b5b0b0]" />
              {/* Image 3 - Left */}
              <div className="absolute z-[2] top-0 right-[140px] sm:right-[250px] lg:right-[381px] w-[100px] sm:w-[280px] lg:w-[445px] h-[190px] sm:h-[400px] lg:h-[536px] bg-[#aeaeae]" />
            </div>
            {/* Play Button */}
            <div className="absolute z-[3] bottom-8 right-0 sm:bottom-16 lg:bottom-0 lg:right-0 ml-auto w-10 sm:w-12 h-10 sm:h-12 bg-[rgba(245,195,91,0.58)] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <object data="/assets/icon-ionicons.svg" type="image/svg+xml" className="w-3 sm:w-4 h-4 sm:h-6" />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="ml-0 sm:ml-5 mt-12 sm:mt-[173px] h-0 border-t border-[#f5c35b]" />

        {/* Feedback Section */}
        <div className="mt-8 sm:mt-[55px] text-center">
          <h2 className="text-[#c9a227] font-['Alfa_Slab_One'] text-4xl sm:text-6xl lg:text-[clamp(47px,5vw,96px)] leading-[1.01]">
            feeedback
          </h2>
          <div className="flex items-start gap-20 sm:gap-40 lg:gap-[318px] ml-4 sm:ml-10 mt-4">
            <div className="flex-1 h-0 border-t border-[#f5c35b]" />
            <div className="flex-1 h-0 border-t border-[#f5c35b]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs

import { useState } from 'react'

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border border-[#f5c35b] rounded p-4 sm:p-[23px]">
      <button 
        className="w-full flex items-center justify-between text-left group"
        onClick={onClick}
      >
        <p className="text-[#f5c35b] text-sm sm:text-lg lg:text-2xl font-['Alfa_Slab_One'] leading-[1.167] tracking-[-0.48px] pr-2 sm:pr-4">
          {question}
        </p>
        <svg 
          className={`w-4 sm:w-[17px] h-2 sm:h-[9px] flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 17 9"
          fill="none"
        >
          <path d="M1 1L8.5 8L16 1" stroke="#f5c35b" strokeWidth="2"/>
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
        <p className="text-[#b8860b] text-sm sm:text-base lg:text-xl font-['Alfa_Slab_One'] italic leading-[1.6]">
          {answer}
        </p>
      </div>
    </div>
  )
}

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea"
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat."
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat."
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat."
    }
  ]

  return (
    <section 
      id="faq" 
      className="relative z-[9] flex flex-col lg:flex-row items-start gap-6 sm:gap-8 px-4 sm:px-8 lg:px-[328px] py-12 sm:py-24 lg:py-[100px]"
      style={{ background: "url('/assets/frame.png') center / cover no-repeat" }}
    >
      {/* Left Content */}
      <div className="w-full lg:w-[521px] flex flex-col items-start gap-3 sm:gap-[14px] text-left flex-shrink-0">
        <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-2xl sm:text-4xl lg:text-[48px] leading-normal">
          Frequently Asked Questions
        </h2>
        <p className="text-[#b8860b] text-sm sm:text-base lg:text-lg leading-relaxed self-stretch">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet.
        </p>
      </div>

      {/* Right Content - FAQ Accordion */}
      <div className="w-full lg:w-[711px] flex flex-col gap-4 sm:gap-5 flex-shrink-0 text-left">
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
          />
        ))}
      </div>
    </section>
  )
}

export default FAQ

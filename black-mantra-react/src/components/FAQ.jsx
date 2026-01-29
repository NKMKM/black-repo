import { useState } from 'react'

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-[#f5c35b]/30">
      <button 
        className="w-full py-5 flex items-center justify-between text-left group"
        onClick={onClick}
      >
        <p className="text-[#f5c35b] text-2xl font-['Alfa_Slab_One'] leading-[1.167] tracking-[-0.48px] pr-4">
          {question}
        </p>
        <object 
          data="/assets/card-top-graphic.svg" 
          type="image/svg+xml" 
          className={`w-6 h-6 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-[#b8860b] text-lg leading-relaxed">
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
      className="relative z-[9] flex items-start gap-8 px-[328px] py-[426px]"
      style={{ background: "url('/assets/frame.png') center / cover no-repeat" }}
    >
      {/* Left Content */}
      <div className="w-[521px] flex flex-col items-start gap-[14px] text-left flex-shrink-0">
        <h2 className="text-[#f5c35b] font-['Alfa_Slab_One'] text-[48px] leading-normal">
          Frequently Asked Questions
        </h2>
        <p className="text-[#b8860b] text-lg leading-relaxed self-stretch">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet.
        </p>
      </div>

      {/* Right Content - FAQ Accordion */}
      <div className="w-[711px] flex flex-col gap-5 flex-shrink-0 text-left">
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

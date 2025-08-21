import React, { useState } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Mike Torello",
      role: "Executive Engineer",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Rick Wright",
      role: "Executive Engineer",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Devon Miles",
      role: "Executive Engineer",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Sarah Johnson",
      role: "Product Manager",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Alex Chen",
      role: "Marketing Director",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "Maria Garcia",
      role: "UX Designer",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + 3;
      return nextIndex >= testimonials.length ? 0 : nextIndex;
    });
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => {
      const prevIndexNew = prevIndex - 3;
      return prevIndexNew < 0 ? Math.max(0, testimonials.length - 3) : prevIndexNew;
    });
  };

  return (
    <div className="min-h-screen bg-[#181818] flex items-center justify-center p-6 font-sans">
      <div className="bg-[#FFFFFD] rounded-3xl p-8 md:p-12 max-w-6xl w-full shadow-2xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#FFFFFD] text-[#181818] text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full mb-4">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#181818] mb-4">What Our Customers Say</h2>
          <p className="text-[#B5B6B6] text-base max-w-xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
          </p>
        </div>

        {/* Carousel */}
        <div className="flex justify-center gap-6 mb-12 flex-wrap">
          {testimonials.slice(currentIndex, currentIndex + 3).map((t) => (
            <div key={t.id} className="bg-[#FFFFFD] rounded-2xl p-6 text-center shadow-lg transition-all duration-500 flex-1 min-w-[280px] max-w-[340px] hover:-translate-y-1 hover:shadow-xl">
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 border-4 border-[#B5B6B6]">
                <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-[#181818] text-base leading-relaxed mb-4 text-left">{t.text}</p>
              <h4 className="text-[#181818] text-lg font-bold">{t.name}</h4>
              <p className="text-[#B5B6B6] text-sm">{t.role}</p>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-6">
          <button
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full bg-[#FFFFFD] flex items-center justify-center shadow-lg hover:bg-[#B5B6B6] transition-transform hover:scale-105"
          >
            <svg width="24" height="24" fill="none" stroke="#181818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18L9 12L15 6"/>
            </svg>
          </button>

          {/* Indicator Dots */}
          <div className="flex gap-2">
            {Array.from({ length: Math.ceil(testimonials.length / 3) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i * 3)}
                className={`w-3 h-3 rounded-full transition-transform ${Math.floor(currentIndex / 3) === i ? "bg-[#FFFFFD] scale-125" : "bg-[#B5B6B6] hover:bg-[#FFFFFD]"}`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full bg-[#FFFFFD] flex items-center justify-center shadow-lg hover:bg-[#B5B6B6] transition-transform hover:scale-105"
          >
            <svg width="24" height="24" fill="none" stroke="#181818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18L15 12L9 6"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

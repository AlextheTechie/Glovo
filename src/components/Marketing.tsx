import React from 'react';
import { motion } from 'motion/react';
import { Star, Smartphone, Apple, PlayCircle } from 'lucide-react';

export function AppPreview() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-[0.9] tracking-tighter uppercase">
              The city in your pocket. <br />
              <span className="text-primary">Download Glovo.</span>
            </h2>
            <p className="text-xl text-dark/60 mb-10 font-medium leading-relaxed">
              Order from your favorite local spots, track deliveries in real-time, and get exclusive discounts only on our mobile app.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 text-white">
              <button className="bg-dark px-8 py-4 rounded-[16px] flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                <Apple className="w-8 h-8" fill="white" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold leading-none mb-1 opacity-70">Download on the</p>
                  <p className="text-xl font-bold leading-none">App Store</p>
                </div>
              </button>
              <button className="bg-dark px-8 py-4 rounded-[16px] flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                <PlayCircle className="w-8 h-8" fill="white" />
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold leading-none mb-1 opacity-70">Get it on</p>
                  <p className="text-xl font-bold leading-none">Google Play</p>
                </div>
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]" />
            <div className="relative z-10 w-[240px] h-[480px] bg-dark rounded-[40px] border-[8px] border-[#333] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)]">
              <div className="bg-white h-full w-full p-4 relative">
                <div className="absolute inset-0 bg-blue-50 opacity-10" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="h-5 bg-gray/50 rounded-[4px] mb-8" />
                  <div className="flex-1 flex flex-col items-center justify-center">
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }} 
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-16 h-16 bg-primary rounded-full flex items-center justify-center border-4 border-white shadow-xl mb-4"
                    >
                      <Smartphone className="w-8 h-8 text-white" />
                    </motion.div>
                    <p className="text-xs font-black uppercase text-dark/40 mb-1">Coming to you</p>
                    <p className="text-2xl font-black text-dark">8 Minutes</p>
                  </div>
                  <div className="h-2 w-full bg-gray/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '70%' }}
                      className="h-full bg-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const reviews = [
    {
      name: "Tunde Balogun",
      role: "Digital Entrepreneur",
      text: "Lagos traffic is no joke, but these guys always find a way. My lunch is always piping hot when it arrives!",
      rating: 5
    },
    {
      name: "Eseosa Odia",
      role: "Healthcare Professional",
      text: "I used the pharmacy delivery at 11pm and it was a lifesaver. Fast, professional, and reliable. Highly recommend.",
      rating: 5
    },
    {
      name: "Chidi Okafor",
      role: "Tech Lead",
      text: "The tracking is actually accurate. I can see exactly where my rider is in Surulere. 10/10 UX.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray">
      <div className="max-w-[1440px] mx-auto px-10">
        <h2 className="text-4xl md:text-5xl font-black mb-16 text-center uppercase tracking-tighter italic">What users say about <span className="text-primary italic">Glovo.</span></h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div 
              key={i}
              className="bg-white p-10 rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
            >
              <div className="flex text-primary mb-6 gap-1">
                {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary" />)}
              </div>
              <p className="text-lg font-medium text-dark/80 mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img src={`https://picsum.photos/seed/${review.name}/64/64`} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-dark">{review.name}</h4>
                  <p className="text-[10px] text-dark/40 font-black uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="bg-primary rounded-[32px] p-16 md:p-24 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-block px-3 py-1 bg-dark/5 rounded-full text-[10px] font-[800] uppercase tracking-widest mb-6">
              Ready to Glovo?
            </div>
            <h2 className="text-4xl md:text-7xl font-[900] mb-10 leading-[0.95] tracking-[-3px] uppercase">
              DELIVERED<br />IN MINUTES.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-black !text-[16px] !px-12 !py-5 shadow-2xl">
                Start Ordering
              </button>
              <button className="bg-white text-dark px-12 py-5 rounded-full font-black text-[16px] uppercase tracking-[0.5px] transition-all hover:bg-dark hover:text-white shadow-xl">
                Download App
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

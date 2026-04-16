import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Smartphone, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-160px)] flex items-center pt-32 pb-20 overflow-hidden bg-primary">
      <div className="max-w-[1440px] mx-auto px-10 relative z-10 w-full">
        <div className="grid lg:grid-cols-[550px_1fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-3 py-1 bg-black/5 rounded-full text-[12px] font-[700] uppercase tracking-widest mb-6">
              #1 Delivery in Nigeria
            </div>
            
            <h1 className="mb-6">
              Anything you need,<br />Delivered fast.
            </h1>
            
            <p className="text-[18px] font-[500] leading-[1.5] text-dark/90 mb-8 max-w-[440px]">
              Order food, groceries, and pharmacy essentials. We deliver across Lagos in under 30 minutes, 24/7.
            </p>

            <div className="input-group-polish mb-6">
              <input 
                type="text" 
                placeholder="Enter your delivery address..." 
                className="flex-1 bg-transparent border-none outline-none px-4 font-medium text-[16px]"
              />
              <button className="btn-black">
                Find Food
              </button>
            </div>
            
            <div className="flex gap-4 items-center opacity-80 text-[13px] font-[600]">
              <span>✓ Pay with Flutterwave</span>
              <span>✓ Real-time Tracking</span>
            </div>
          </motion.div>

          {/* Hero Image Group */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative z-10 w-[240px] h-[480px] bg-dark rounded-[40px] border-[8px] border-[#333] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)]">
              <div className="bg-white h-full w-full p-4">
                <div className="h-5 bg-gray/50 rounded-[4px] mb-3" />
                <div className="font-[800] text-[14px] mb-3 uppercase">Top Restaurants</div>
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-20 bg-gray/30 rounded-[12px] mb-2 p-2 flex gap-2">
                    <div className="w-14 bg-gray/40 rounded-[8px]" />
                    <div className="flex-1 flex flex-col gap-1">
                      <div className="h-2 bg-gray/40 rounded-[2px] w-full" />
                      <div className="h-2 bg-gray/40 rounded-[2px] w-[60%]" />
                    </div>
                  </div>
                ))}
                <div className="font-[800] text-[14px] my-3 uppercase">Groceries</div>
                <div className="flex gap-2">
                  <div className="flex-1 h-24 bg-gray/30 rounded-[8px]" />
                  <div className="flex-1 h-24 bg-gray/30 rounded-[8px]" />
                </div>
              </div>
            </div>

            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-[60px] right-0 bg-white px-5 py-4 rounded-[20px] shadow-[0_15px_30px_rgba(0,0,0,0.15)] flex items-center gap-3 z-20"
            >
              <div className="w-10 h-10 bg-[#E8F5E9] rounded-full flex items-center justify-center text-[#2E7D32]">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="text-[10px] font-[500] text-gray uppercase tracking-widest leading-none mb-1">Status</p>
                <p className="font-bold text-dark leading-none">Rider nearby</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[80px] -left-5 bg-white px-5 py-4 rounded-[20px] shadow-[0_15px_30px_rgba(0,0,0,0.15)] flex items-center gap-3 z-20"
            >
              <div className="text-primary text-[20px]">★</div>
              <div>
                <div className="text-[14px] font-bold">4.8 Rating</div>
                <div className="text-[10px] text-gray font-[500]">by 10k+ users</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

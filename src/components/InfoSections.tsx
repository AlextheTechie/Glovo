import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, ShoppingCart, CreditCard, Clock, Star, MapPin } from 'lucide-react';

export function TrustBar() {
  const stats = [
    { label: "Deliveries Made", value: "10,000+" },
    { label: "Avg. Delivery Time", value: "25 MINS" },
    { label: "Local Partners", value: "2,400+" },
    { label: "Always Available", value: "24 / 7" },
  ];

  return (
    <div className="bg-dark text-white min-h-[160px] flex items-center">
      <div className="max-w-[1440px] mx-auto px-10 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div 
              key={i}
              className={`text-center flex flex-col items-center justify-center border-white/10 ${i < 3 ? 'md:border-r' : ''}`}
            >
              <span className="text-[28px] font-[800] text-primary block leading-none">{stat.value}</span>
              <span className="text-[12px] uppercase tracking-[1px] opacity-60 mt-1 block font-bold">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Features() {
  const features = [
    {
      title: "Fast Delivery",
      description: "Everything you order arrives at your door within minutes, not hours.",
      icon: Truck,
      color: "bg-blue-500",
    },
    {
      title: "Everything in One App",
      description: "From jollof rice and cold drinks to groceries and pharmacy essentials.",
      icon: ShoppingCart,
      color: "bg-orange-500",
    },
    {
      title: "Real-time Tracking",
      description: "Watch your delivery in real-time as it moves across the city map.",
      icon: MapPin,
      color: "bg-green-500",
    },
    {
      title: "Secure Payments",
      description: "Seamless transactions via Paystack or Flutterwave. Fast and reliable.",
      icon: CreditCard,
      color: "bg-purple-500",
    },
  ];

  return (
    <section id="features" className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="max-w-3xl mb-16">
          <div className="inline-block px-3 py-1 bg-dark/5 rounded-full text-[10px] font-[800] uppercase tracking-widest mb-4">
            Our Features
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight uppercase">
            Get it delivered <span className="text-primary">instantly.</span>
          </h2>
          <p className="text-xl text-dark/60 font-medium">
            Glovo is designed for the hustle of Lagos. We handle the traffic, you stay comfy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="p-8 rounded-[24px] bg-gray border border-gray transition-all"
            >
              <div className={`w-14 h-14 rounded-[16px] ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-black/5`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black mb-3 uppercase tracking-tighter">{feature.title}</h3>
              <p className="text-dark/60 leading-relaxed font-medium">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      title: "Choose what you need",
      description: "Browse thousands of items from top restaurants and stores in your area.",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Place your order",
      description: "Confirm your delivery address and pay securely with just a few clicks.",
      img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Get it delivered fast",
      description: "Track your rider in real-time and receive your order in under 30 minutes.",
      img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-dark/5 rounded-full text-[10px] font-[800] uppercase tracking-widest mb-4">
            Simplified Process
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight uppercase">How Glovo works</h2>
          <p className="text-lg text-dark/60 font-medium">Getting anything you need is as simple as 1, 2, 3.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="relative text-center group">
              <div className="relative z-10 mb-8 overflow-hidden rounded-[24px] bg-white p-3 shadow-xl transition-all">
                <img src={step.img} alt={step.title} className="w-full h-56 object-cover rounded-[16px]" referrerPolicy="no-referrer" />
                <div className="absolute top-6 left-6 w-10 h-10 bg-primary text-dark rounded-full flex items-center justify-center font-black text-xl shadow-lg border-2 border-white">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-xl font-black mb-3 uppercase tracking-tighter">{step.title}</h3>
              <p className="text-dark/60 font-medium max-w-xs mx-auto text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

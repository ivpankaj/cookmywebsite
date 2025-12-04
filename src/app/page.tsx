"use client"

import React, { useState } from 'react';
import { Sparkles, Zap, Clock, IndianRupee, Rocket, Check, Menu, X, Star } from 'lucide-react';

export default function CookMyWebsiteLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-yellow-300 relative overflow-hidden">
      {/* 90s Background Pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, #000 10px, #000 20px),
                          repeating-linear-gradient(-45deg, transparent, transparent 10px, #000 10px, #000 20px)`
      }}></div>

      {/* Floating Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-16 h-16 bg-pink-500 rounded-full animate-bounce" style={{animationDelay: '0s', animationDuration: '3s'}}></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-cyan-400 rotate-45 animate-bounce" style={{animationDelay: '1s', animationDuration: '4s'}}></div>
        <div className="absolute bottom-40 left-32 w-20 h-20 bg-lime-400 animate-spin" style={{animationDuration: '8s'}}></div>
        <div className="absolute bottom-60 right-40 w-14 h-14 bg-purple-500 rounded-full animate-pulse"></div>
      </div>

      {/* Navigation */}
      <nav className="relative bg-orange-500 border-b-8 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] m-4 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-pink-500 border-4 border-black rounded-full flex items-center justify-center transform rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Sparkles className="w-8 h-8 text-yellow-300" strokeWidth={3} />
              </div>
              <span className="text-3xl font-black text-white" style={{textShadow: '4px 4px 0px rgba(0,0,0,1)'}}>
                CookMyWebsite
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-2xl font-black text-white hover:text-yellow-300 transition transform hover:scale-110" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>Features</a>
              <a href="#pricing" className="text-2xl font-black text-white hover:text-yellow-300 transition transform hover:scale-110" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>Pricing</a>
              <a href="#how" className="text-2xl font-black text-white hover:text-yellow-300 transition transform hover:scale-110" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>How</a>
              <button className="bg-lime-400 border-4 border-black text-black px-8 py-3 font-black text-xl transform hover:scale-110 hover:rotate-3 transition shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                START!
              </button>
            </div>

            <button 
              className="md:hidden bg-pink-500 border-4 border-black p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" strokeWidth={4} /> : <Menu className="w-6 h-6" strokeWidth={4} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3 border-t-4 border-black pt-4">
              <a href="#features" className="block text-2xl font-black text-white" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>Features</a>
              <a href="#pricing" className="block text-2xl font-black text-white" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>Pricing</a>
              <a href="#how" className="block text-2xl font-black text-white" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>How</a>
              <button className="w-full bg-lime-400 border-4 border-black text-black px-6 py-3 font-black text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                START!
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-12 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block bg-cyan-400 border-4 border-black text-black px-6 py-3 font-black text-xl transform -rotate-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                🎉 SUPER SPECIAL! 🎉
              </div>
              
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-black leading-none" style={{textShadow: '6px 6px 0px #ff00ff, -3px -3px 0px #00ffff'}}>
                BUILD YOUR
                <span className="block text-pink-500" style={{textShadow: '6px 6px 0px #000'}}>
                  TOTALLY RAD
                </span>
                <span className="block text-red-900" style={{textShadow: '6px 6px 0px #000'}}>
                  WEBSITE!
                </span>
              </h1>
              
              <p className="text-3xl font-black text-black" style={{textShadow: '3px 3px 0px #fff'}}>
                NO CODE! 30 MINS! ONLY ₹9! 🚀✨
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="bg-pink-500 border-6 border-black text-white px-10 py-6 font-black text-2xl transform hover:scale-110 hover:-rotate-3 transition shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]" style={{textShadow: '3px 3px 0px rgba(0,0,0,1)'}}>
                  🚀 COOK IT NOW!
                </button>
                <button className="bg-cyan-400 border-6 border-black text-black px-10 py-6 font-black text-2xl transform hover:scale-110 hover:rotate-3 transition shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
                  📺 WATCH DEMO
                </button>
              </div>

              <div className="flex flex-wrap gap-4 pt-6">
                <div className="bg-white border-4 border-black px-6 py-3 font-black text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
                  ⏰ 30 MINS
                </div>
                <div className="bg-white border-4 border-black px-6 py-3 font-black text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-2">
                  💰 ₹9 ONLY
                </div>
                <div className="bg-white border-4 border-black px-6 py-3 font-black text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-2">
                  ⚡ INSTANT
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-white border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-8 transform rotate-3 hover:rotate-0 transition-transform">
                <div className="space-y-6">
                  <div className="h-8 bg-pink-500 border-4 border-black w-3/4"></div>
                  <div className="h-8 bg-cyan-400 border-4 border-black w-1/2"></div>
                  <div className="h-40 bg-lime-400 border-4 border-black"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-orange-400 border-4 border-black"></div>
                    <div className="h-24 bg-purple-500 border-4 border-black"></div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 bg-yellow-400 border-6 border-black w-32 h-32 flex items-center justify-center transform rotate-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-4xl font-black" style={{textShadow: '2px 2px 0px #000'}}>₹9</span>
              </div>
              <Star className="absolute -top-6 -left-6 w-16 h-16 text-yellow-400 fill-yellow-400 animate-spin" style={{animationDuration: '4s'}} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-6xl sm:text-7xl font-black text-black mb-6" style={{textShadow: '6px 6px 0px #ff00ff'}}>
              AWESOME FEATURES! 🎨
            </h2>
            <p className="text-3xl font-black text-black" style={{textShadow: '2px 2px 0px #fff'}}>CHECK OUT THESE COOL POWERS!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "⚡", title: "SUPER FAST", desc: "30 minutes and BOOM! You're live!", bg: "bg-pink-500" },
              { icon: "🎨", title: "MEGA COOL", desc: "Templates that make you say WOW!", bg: "bg-cyan-400" },
              { icon: "📱", title: "FITS ALL", desc: "Works on ALL devices! Phone, tablet, computer!", bg: "bg-lime-400" },
              { icon: "🚀", title: "SEO POWER", desc: "Google will LOVE your site!", bg: "bg-purple-500" },
              { icon: "💰", title: "CHEAP!", desc: "₹9! That's like... NOTHING!", bg: "bg-orange-400" },
              { icon: "🛠️", title: "EASY PEASY", desc: "Change stuff without code!", bg: "bg-yellow-400" }
            ].map((feature, i) => (
              <div key={i} className={`${feature.bg} border-6 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transform hover:-translate-y-2 hover:rotate-2 transition-all`}>
                <div className="text-7xl mb-4">{feature.icon}</div>
                <h3 className="text-3xl font-black text-black mb-3" style={{textShadow: '2px 2px 0px #fff'}}>{feature.title}</h3>
                <p className="text-xl font-bold text-black">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-6xl sm:text-7xl font-black text-black mb-6" style={{textShadow: '6px 6px 0px #00ffff'}}>
              CRAZY DEAL! 💸
            </h2>
            <p className="text-3xl font-black text-black" style={{textShadow: '2px 2px 0px #fff'}}>THE PRICE WILL BLOW YOUR MIND!</p>
          </div>

          <div className="bg-orange-500 border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-12 transform hover:scale-105 hover:rotate-1 transition-all">
            <div className="text-center">
              <div className="inline-block bg-pink-500 border-4 border-black text-white px-8 py-4 font-black text-2xl mb-8 transform -rotate-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]" style={{textShadow: '3px 3px 0px #000'}}>
                🔥 LIMITED TIME! 🔥
              </div>
              
              <div className="mb-8">
                <div className="text-8xl sm:text-9xl font-black text-white mb-4" style={{textShadow: '8px 8px 0px #000'}}>₹9</div>
                <div className="text-4xl font-black text-black line-through mb-2">₹999</div>
                <div className="inline-block bg-lime-400 border-4 border-black text-black px-6 py-3 font-black text-3xl transform rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  99% OFF!!!
                </div>
              </div>

              <p className="text-3xl font-black text-pink-800 mb-8" style={{textShadow: '3px 3px 0px #000'}}>PAY ONCE! KEEP FOREVER!</p>

              <div className="space-y-4 mb-10 max-w-md mx-auto">
                {[
                  "✓ PROFESSIONAL TEMPLATE",
                  "✓ 30 MIN SETUP HELP",
                  "✓ MOBILE READY",
                  "✓ FREE DOMAIN LINK",
                  "✓ SSL SECURITY",
                  "✓ LIFETIME UPDATES"
                ].map((item, i) => (
                  <div key={i} className="bg-white text-black border-4 border-black px-6 py-4 font-black text-xl text-left shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform hover:translate-x-2 transition-transform">
                    {item}
                  </div>
                ))}
              </div>

              <button className="w-full bg-pink-500 border-6 border-black text-white px-8 py-6 font-black text-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transform hover:scale-105 transition-all" style={{textShadow: '3px 3px 0px #000'}}>
                GET IT NOW! 🎉
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-6xl sm:text-7xl font-black text-black mb-6" style={{textShadow: '6px 6px 0px #lime'}}>
              HOW IT WORKS! 🛠️
            </h2>
            <p className="text-3xl font-black text-black" style={{textShadow: '2px 2px 0px #fff'}}>SO EASY A KID CAN DO IT!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: "1", title: "PICK!", desc: "Choose a COOL template you like!", emoji: "🎨", bg: "bg-cyan-400" },
              { step: "2", title: "EDIT!", desc: "Add YOUR stuff and make it awesome!", emoji: "✏️", bg: "bg-pink-500" },
              { step: "3", title: "BLAST OFF!", desc: "Go LIVE in 30 minutes! KAPOW!", emoji: "🚀", bg: "bg-lime-400" }
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className={`${step.bg} border-6 border-black p-10 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform hover:rotate-3 transition-all`}>
                  <div className="text-8xl mb-6">{step.emoji}</div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-yellow-400 border-4 border-black flex items-center justify-center font-black text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    {step.step}
                  </div>
                  <h3 className="text-4xl font-black text-black mb-4" style={{textShadow: '2px 2px 0px #fff'}}>{step.title}</h3>
                  <p className="text-xl font-bold text-black">{step.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 text-6xl font-black z-10">
                    ➜
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-5xl mx-auto bg-purple-500 border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-12 text-center">
          <h2 className="text-6xl sm:text-7xl font-black text-white mb-6" style={{textShadow: '6px 6px 0px #000'}}>
            READY TO ROCK?! 🎸
          </h2>
          <p className="text-3xl font-black text-black mb-10" style={{textShadow: '2px 2px 0px #fff'}}>
            THOUSANDS OF HAPPY PEOPLE ALREADY DID IT!
          </p>
          <button className="bg-yellow-400 border-6 border-black text-black px-16 py-8 font-black text-4xl shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] transform hover:scale-110 hover:-rotate-2 transition-all">
            START FOR ₹9! 🚀
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8 border-t-8 border-white relative">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-pink-500 border-4 border-white flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-yellow-300" strokeWidth={3} />
            </div>
            <span className="text-4xl font-black" style={{textShadow: '3px 3px 0px #ff00ff'}}>CookMyWebsite</span>
          </div>
          <p className="text-2xl font-black text-cyan-400 mb-3" style={{textShadow: '2px 2px 0px #000'}}>BY COOKMYTECH</p>
          <p className="text-xl font-bold text-white">© 2024 - ALL RIGHTS RESERVED! ✨</p>
        </div>
      </footer>
    </div>
  );
}
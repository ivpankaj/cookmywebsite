"use client"
import React, { useState } from 'react';
import { Sparkles, Zap, Clock, Palette, Smartphone, Code, Shield, Rocket, Globe, Heart, Mail, User, CheckCircle, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e:any) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e:any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              <a href="#" className="text-2xl font-black text-white hover:text-yellow-300 transition transform hover:scale-110" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>Home</a>
              <a href="#features" className="text-2xl font-black text-white hover:text-yellow-300 transition transform hover:scale-110" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>Features</a>
              <a href="#join" className="text-2xl font-black text-white hover:text-yellow-300 transition transform hover:scale-110" style={{textShadow: '2px 2px 0px rgba(0,0,0,1)'}}>Join</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-12 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black text-black leading-none mb-8" style={{textShadow: '8px 8px 0px #ff00ff, -4px -4px 0px #00ffff'}}>
            HOW IT WORKS! 🚀
          </h1>
          <p className="text-3xl sm:text-4xl font-black text-black mb-4" style={{textShadow: '3px 3px 0px #fff'}}>
            DISCOVER ALL THE AMAZING FEATURES!
          </p>
          <div className="inline-block bg-lime-400 border-4 border-black px-8 py-4 font-black text-2xl transform -rotate-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            ⚡ IT'S SUPER EASY! ⚡
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl font-black text-black mb-6" style={{textShadow: '6px 6px 0px #ff00ff'}}>
              ALL THE COOL FEATURES! 🎨
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-16 h-16" strokeWidth={4} />,
                title: "LIGHTNING FAST!",
                desc: "Build your website in just 30 minutes! No waiting around! We've made it super speedy so you can go live TODAY!",
                bg: "bg-pink-500"
              },
              {
                icon: <Palette className="w-16 h-16" strokeWidth={4} />,
                title: "AWESOME TEMPLATES!",
                desc: "Choose from tons of professionally designed templates! Every design is mobile-ready and looks AMAZING!",
                bg: "bg-cyan-400"
              },
              {
                icon: <Smartphone className="w-16 h-16" strokeWidth={4} />,
                title: "MOBILE PERFECT!",
                desc: "Works on ALL devices! Phone, tablet, laptop, desktop - your site looks GREAT everywhere!",
                bg: "bg-lime-400"
              },
              {
                icon: <Code className="w-16 h-16" strokeWidth={4} />,
                title: "NO CODING NEEDED!",
                desc: "Zero coding skills required! Just point, click, and customize! Even your grandma can do it!",
                bg: "bg-purple-500"
              },
              {
                icon: <Rocket className="w-16 h-16" strokeWidth={4} />,
                title: "SEO SUPERCHARGED!",
                desc: "Built-in SEO optimization! Google will LOVE your website! Get found by customers easily!",
                bg: "bg-orange-400"
              },
              {
                icon: <Globe className="w-16 h-16" strokeWidth={4} />,
                title: "FREE DOMAIN CONNECT!",
                desc: "Connect your own domain for FREE! Or use our subdomain! Your choice, your website!",
                bg: "bg-yellow-400"
              },
              {
                icon: <Shield className="w-16 h-16" strokeWidth={4} />,
                title: "SSL SECURITY!",
                desc: "Free SSL certificate included! Your site is SECURE and protected! Visitors trust secure sites!",
                bg: "bg-pink-500"
              },
              {
                icon: <Clock className="w-16 h-16" strokeWidth={4} />,
                title: "24/7 SUPPORT!",
                desc: "Get help anytime you need it! Our team is here to make sure you succeed!",
                bg: "bg-cyan-400"
              },
              {
                icon: <Heart className="w-16 h-16" strokeWidth={4} />,
                title: "LIFETIME UPDATES!",
                desc: "Get ALL future updates FREE! New features, new templates - everything included FOREVER!",
                bg: "bg-lime-400"
              }
            ].map((feature, i) => (
              <div key={i} className={`${feature.bg} border-6 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transform hover:-translate-y-2 hover:rotate-2 transition-all`}>
                <div className="text-black mb-6 flex justify-center">{feature.icon}</div>
                <h3 className="text-3xl font-black text-black mb-4 text-center" style={{textShadow: '2px 2px 0px #fff'}}>{feature.title}</h3>
                <p className="text-lg font-bold text-black text-center leading-tight">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step by Step Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl font-black text-black mb-6" style={{textShadow: '6px 6px 0px #00ffff'}}>
              THE MAGIC PROCESS! ✨
            </h2>
            <p className="text-2xl font-black text-black" style={{textShadow: '2px 2px 0px #fff'}}>
              FOLLOW THESE SIMPLE STEPS!
            </p>
          </div>

          <div className="space-y-8">
            {[
              { step: "1", title: "JOIN THE FAMILY!", desc: "Become a FREE member of the CookMyTech family! Fill out the form below and get instant access!", color: "bg-pink-500" },
              { step: "2", title: "CHOOSE YOUR TEMPLATE!", desc: "Browse our collection of AWESOME templates! Pick the one that makes your heart sing!", color: "bg-cyan-400" },
              { step: "3", title: "CUSTOMIZE IT!", desc: "Add your text, images, colors, and personality! Drag, drop, and make it YOURS!", color: "bg-lime-400" },
              { step: "4", title: "PREVIEW & TEST!", desc: "Check how it looks on different devices! Make sure everything is PERFECT!", color: "bg-purple-500" },
              { step: "5", title: "BLAST OFF!", desc: "Hit publish and GO LIVE! Your website is now on the internet for the world to see!", color: "bg-orange-400" }
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-6">
                <div className={`${step.color} border-6 border-black w-20 h-20 flex-shrink-0 flex items-center justify-center font-black text-4xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transform -rotate-6`}>
                  {step.step}
                </div>
                <div className={`${step.color} border-6 border-black p-6 flex-grow shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform hover:translate-x-2 transition-all`}>
                  <h3 className="text-3xl font-black text-black mb-3" style={{textShadow: '2px 2px 0px #fff'}}>{step.title}</h3>
                  <p className="text-xl font-bold text-black">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] p-12">
            <div className="text-center mb-12">
              <h2 className="text-5xl sm:text-6xl font-black text-white mb-6" style={{textShadow: '6px 6px 0px #000'}}>
                JOIN THE FAMILY! 🎉
              </h2>
              <p className="text-3xl font-black text-black mb-4" style={{textShadow: '2px 2px 0px #fff'}}>
                BECOME A COOKMYTECH MEMBER!
              </p>
              <div className="inline-block bg-yellow-400 border-4 border-black px-8 py-4 font-black text-2xl transform rotate-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                ✨ IT'S 100% FREE! ✨
              </div>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
                <div>
                  <label className="block text-2xl font-black text-white mb-3" style={{textShadow: '2px 2px 0px #000'}}>
                    YOUR NAME! 👤
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6" strokeWidth={3} />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your awesome name!"
                      className="w-full border-6 border-black px-14 py-6 text-2xl font-bold shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] focus:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-2xl font-black text-white mb-3" style={{textShadow: '2px 2px 0px #000'}}>
                    YOUR EMAIL! 📧
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6" strokeWidth={3} />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full border-6 border-black px-14 py-6 text-2xl font-bold shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] focus:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] outline-none transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-lime-400 border-6 border-black text-black px-8 py-6 font-black text-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transform hover:scale-105 hover:-rotate-1 transition-all flex items-center justify-center gap-4"
                >
                  <span>JOIN NOW!</span>
                  <ArrowRight className="w-8 h-8" strokeWidth={4} />
                </button>

                <p className="text-center text-xl font-bold text-white" style={{textShadow: '2px 2px 0px #000'}}>
                  🔒 YOUR INFO IS SAFE WITH US! 🔒
                </p>
              </form>
            ) : (
              <div className="bg-yellow-400 border-6 border-black p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center transform scale-105 animate-pulse">
                <CheckCircle className="w-24 h-24 mx-auto mb-6 text-black" strokeWidth={3} />
                <h3 className="text-5xl font-black text-black mb-6" style={{textShadow: '3px 3px 0px #fff'}}>
                  AWESOME! 🎉
                </h3>
                <p className="text-3xl font-black text-black mb-6" style={{textShadow: '2px 2px 0px #fff'}}>
                  CHECK YOUR EMAIL! 📧
                </p>
                <p className="text-2xl font-bold text-black mb-8">
                  We've sent you the dashboard access link!<br />
                  Welcome to the CookMyTech family! 💜
                </p>
                <div className="inline-block bg-pink-500 border-4 border-black px-8 py-4 font-black text-xl transform -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  ✨ LET'S BUILD SOMETHING AMAZING! ✨
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl font-black text-black mb-6" style={{textShadow: '6px 6px 0px #ff00ff'}}>
              WHY JOIN US? 💜
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "BE PART OF SOMETHING BIG!", desc: "Join thousands of creators building awesome websites!", icon: "🌟" },
              { title: "GET EXCLUSIVE UPDATES!", desc: "First to know about new features and templates!", icon: "🎁" },
              { title: "ACCESS FREE RESOURCES!", desc: "Tutorials, guides, and tips to grow your business!", icon: "📚" },
              { title: "AMAZING COMMUNITY!", desc: "Connect with other creators and share ideas!", icon: "🤝" }
            ].map((item, i) => (
              <div key={i} className="bg-white border-6 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transform hover:-translate-y-2 transition-all">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-3xl font-black text-black mb-3" style={{textShadow: '2px 2px 0px #ccc'}}>{item.title}</h3>
                <p className="text-xl font-bold text-black">{item.desc}</p>
              </div>
            ))}
          </div>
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
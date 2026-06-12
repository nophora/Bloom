import React, { useState, useEffect } from 'react'
import {
  Sparkles,
  Download,
  Wand2,
  BookOpen,
  ArrowRight,
  Menu,
  X
} from 'lucide-react'
import heroFlowers from './assets/hero-flowers.png'

// Custom SVGs for brand icons removed in latest lucide versions
const Twitter = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const Linkedin = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const Instagram = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

function App() {
  const [activePill, setActivePill] = useState("AI Generation")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [sculptsCount, setSculptsCount] = useState(0)
  
  // Interactive "Processing" Card State
  const [isProcessing, setIsProcessing] = useState(false)
  const [processStatus, setProcessStatus] = useState("Real-time neural synthesis")

  const handleProcessClick = () => {
    if (isProcessing) return
    setIsProcessing(true)
    setProcessStatus("Synthesizing plant DNA...")
    
    setTimeout(() => {
      setProcessStatus("Optimizing 3D mesh...")
      
      setTimeout(() => {
        setIsProcessing(false)
        setProcessStatus("Neural model ready!")
        
        setTimeout(() => {
          setProcessStatus("Real-time neural synthesis")
        }, 3000)
      }, 1500)
    }, 1500)
  }

  return (
    <div className="relative min-h-screen text-white font-sans antialiased overflow-x-hidden select-none">
      
      {/* Background Autoplay Loop Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4"
      />

      {/* Main Content Layout Wrapper */}
      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen w-full">
        
        {/* Left Panel */}
        <div className="relative w-full lg:w-[52%] min-h-screen lg:min-h-screen p-4 lg:p-6 flex flex-col justify-between">
          
          {/* Liquid Glass Strong Overlay Panel */}
          <div className="liquid-glass-strong absolute inset-4 lg:inset-6 rounded-3xl -z-10" />
          
          {/* Left Panel Content Container */}
          <div className="flex flex-col justify-between h-full min-h-[calc(100vh-4rem)] p-4 lg:p-8 z-20">
            
            {/* Header Navigation */}
            <header className="flex justify-between items-center w-full">
              <div className="flex items-center gap-3 hover:scale-102 transition-transform duration-300">
                <img 
                  src="/logo.png" 
                  alt="Bloom Logo" 
                  className="w-8 h-8 object-contain hover:rotate-12 transition-transform duration-500" 
                />
                <span className="font-semibold text-2xl tracking-tighter text-white">bloom</span>
              </div>
              
              <button
                onClick={() => setIsMenuOpen(true)}
                className="liquid-glass rounded-full px-4 py-2 text-xs text-white/80 font-medium flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                <span>Menu</span>
                <Menu className="w-3.5 h-3.5 text-white/90" />
              </button>
            </header>

            {/* Hero Main Area */}
            <main className="flex-1 flex flex-col items-center justify-center text-center gap-6 lg:gap-8 max-w-xl mx-auto py-12">
              <img 
                src="/logo.png" 
                alt="Bloom Emblem" 
                className="w-20 h-20 object-contain hover:scale-110 hover:rotate-[360deg] transition-all duration-1000 ease-out" 
              />
              <h1 className="text-5xl lg:text-7xl font-medium tracking-[-0.05em] text-white leading-[1.05] text-shadow-sm">
                Innovating the <br />
                <span className="font-serif text-white/85 italic">spirit of bloom</span> AI
              </h1>
              
              {/* CTA Button */}
              <button className="liquid-glass-strong rounded-full pl-6 pr-2 py-2 flex items-center gap-4 hover:scale-105 active:scale-95 transition-transform cursor-pointer text-white text-sm font-medium">
                <span>Explore Now</span>
                <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-white">
                  <Download className="w-3.5 h-3.5" />
                </div>
              </button>
              
              {/* Interactive Pills */}
              <div className="flex flex-wrap gap-2.5 justify-center mt-2">
                {["Artistic Gallery", "AI Generation", "3D Structures"].map((pill) => (
                  <button 
                    key={pill} 
                    onClick={() => setActivePill(pill)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 hover:scale-105 cursor-pointer ${
                      activePill === pill 
                        ? 'bg-white/20 text-white shadow-sm' 
                        : 'liquid-glass text-white/80'
                    }`}
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </main>

            {/* Bottom Quote section */}
            <footer className="flex flex-col gap-3 w-full text-left mt-auto">
              <span className="text-[10px] tracking-widest uppercase text-white/50 font-medium">Visionary Design</span>
              <p className="text-base lg:text-lg text-white/95 leading-snug">
                <span className="font-sans">We </span>
                <span className="font-serif italic text-white/90">imagined a realm</span>
                <span className="font-sans"> with no ending.</span>
              </p>
              
              <div className="flex items-center gap-3 w-full mt-1">
                <div className="h-[1px] bg-white/10 flex-1 max-w-[24px]"></div>
                <span className="text-[9px] tracking-widest uppercase text-white/40 font-semibold">Marcus Aurelio</span>
                <div className="h-[1px] bg-white/10 flex-1 max-w-[24px]"></div>
              </div>
            </footer>

          </div>
        </div>

        {/* Right Panel (Desktop Only) */}
        <div className="hidden lg:flex lg:w-[48%] flex-col justify-between p-6 relative min-h-screen">
          
          {/* Top Bar Widget Container */}
          <div className="flex justify-between items-center w-full mt-4">
            
            {/* Social Links Pill */}
            <div className="liquid-glass rounded-full p-1.5 pl-4 pr-1.5 flex items-center gap-3.5">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-white hover:text-white/80 transition-colors hover:scale-110"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-white hover:text-white/80 transition-colors hover:scale-110"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-white hover:text-white/80 transition-colors hover:scale-110"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white">
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
            
            {/* Account Button */}
            <button className="liquid-glass rounded-full px-4 py-2 flex items-center gap-2 text-xs font-medium hover:scale-105 active:scale-95 transition-transform text-white cursor-pointer">
              <span>Account</span>
              <Sparkles className="w-3.5 h-3.5 text-white/80" />
            </button>
          </div>

          {/* Center Community Card (floating layout) */}
          <div className="self-end my-auto mr-4 pr-2">
            <div className="liquid-glass rounded-3xl p-5 w-56 flex flex-col gap-2 hover:scale-105 transition-all duration-300">
              <h3 className="text-sm font-semibold text-white">Enter our ecosystem</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                Join a global community of digital florists and AI designers shaping the future of organic structures.
              </p>
            </div>
          </div>

          {/* Bottom Feature Section */}
          <div className="mt-auto mb-4 w-full flex flex-col gap-4">
            
            {/* Outer Container */}
            <div className="liquid-glass rounded-[2.5rem] p-5 flex flex-col gap-4 w-full">
              
              {/* Double Card Grid */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Processing Card (Interactive) */}
                <button
                  onClick={handleProcessClick}
                  className="liquid-glass rounded-3xl p-5 flex flex-col gap-3 text-left hover:scale-105 transition-transform duration-300 cursor-pointer w-full group"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <Wand2 className={`w-4 h-4 transition-transform duration-500 ${isProcessing ? 'animate-spin' : 'group-hover:rotate-12'}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Processing</h4>
                    <p className="text-xs text-white/50 mt-1 h-8 overflow-hidden transition-all duration-300">
                      {processStatus}
                    </p>
                  </div>
                </button>
                
                {/* Growth Archive Card */}
                <div className="liquid-glass rounded-3xl p-5 flex flex-col gap-3 hover:scale-105 transition-transform duration-300">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Growth Archive</h4>
                    <p className="text-xs text-white/50 mt-1 h-8 overflow-hidden">
                      Explore 10k+ plant species and structures.
                    </p>
                  </div>
                </div>

              </div>

              {/* Advanced Plant Sculpting Card (Interactive) */}
              <div className="liquid-glass rounded-3xl p-4 flex items-center gap-4 hover:scale-105 transition-transform duration-300">
                <img 
                  src={heroFlowers} 
                  className="w-24 h-16 object-cover rounded-2xl bg-white/5" 
                  alt="Flower sculpture thumbnail" 
                />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-white">
                    Advanced Plant Sculpting {sculptsCount > 0 && `(${sculptsCount})`}
                  </h4>
                  <p className="text-xs text-white/50 mt-0.5">
                    Generate high-fidelity mesh models of custom floral configurations.
                  </p>
                </div>
                <button
                  onClick={() => setSculptsCount(prev => prev + 1)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 transition-all flex items-center justify-center text-white text-lg font-medium cursor-pointer"
                >
                  +
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Full Screen Menu Dropdown Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay background blur */}
          <div 
            onClick={() => setIsMenuOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md transition-all duration-300"
          />
          
          {/* Menu Card */}
          <div className="liquid-glass-strong rounded-3xl w-full max-w-md p-6 relative z-10 hover:scale-102 transition-transform duration-300">
            <header className="flex justify-between items-center mb-6">
              <span className="font-semibold text-lg tracking-tight text-white/70">Navigation</span>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </header>
            
            <nav className="flex flex-col gap-3">
              {[
                { name: "Digital Ecosystem", desc: "Browse floral community models" },
                { name: "Neural Synthesis Engine", desc: "Generate custom hybrid plants" },
                { name: "DNA Archive Index", desc: "Access 10,000+ plant configurations" },
                { name: "Interactive Sandbox", desc: "Sculpt 3D meshes in real-time" }
              ].map((item, idx) => (
                <button 
                  key={idx}
                  onClick={() => setIsMenuOpen(false)}
                  className="liquid-glass rounded-2xl p-4 text-left hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 cursor-pointer group"
                >
                  <h4 className="text-sm font-semibold text-white group-hover:text-white/90">{item.name}</h4>
                  <p className="text-xs text-white/50 mt-1">{item.desc}</p>
                </button>
              ))}
            </nav>
            
            <footer className="mt-8 pt-4 flex justify-between items-center text-white/40 text-[10px] tracking-wider uppercase font-semibold">
              <span>Bloom AI Platform</span>
              <span>v1.0.0</span>
            </footer>
          </div>
        </div>
      )}

    </div>
  )
}

export default App

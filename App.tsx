import React, { useState, useCallback, useRef } from 'react';
import FloatingHearts from './components/FloatingHearts';
import { Position } from './types';

const HelloKittyBow = ({ className = "w-12 h-12" }) => (
  <svg className={`${className} text-red-500 inline-block drop-shadow-md`} viewBox="0 0 100 100" fill="currentColor">
    <path d="M50 40c-10-15-35-15-40 0s10 30 25 20c0 5 10 10 15 10s15-5 15-10c15 10 30-5 25-20s-30-15-40 0z" />
    <circle cx="50" cy="45" r="8" fill="white" />
  </svg>
);

const PawPrint = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="8" cy="7" r="2.5" />
    <circle cx="12" cy="5" r="2.5" />
    <circle cx="16" cy="7" r="2.5" />
    <circle cx="12" cy="14" r="5" />
  </svg>
);

const App: React.FC = () => {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState<Position>({ x: 0, y: 0 });

  const lovelyLines = [
    "You're the purr-fect one for me! 🐾",
    "I love you more than Hello Kitty loves her bow! 🎀",
    "You're the whiskers to my kitten face. 🐱",
    "Meow and forever, you're mine. ❤️",
    "You make my heart do a happy paw-dance! ✨"
  ];

  const moveNoButton = useCallback(() => {
    if (accepted) return;
    const range = 200;
    const x = (Math.random() - 0.5) * range * 2.5;
    const y = (Math.random() - 0.5) * range * 2.5;
    setNoButtonPos({ x, y });
  }, [accepted]);

  const handleYes = () => {
    setAccepted(true);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-all duration-1000 ${accepted ? 'bg-[#ffebee]' : 'bg-[#fff5f7]'}`}>
      <FloatingHearts active={accepted} />
      
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <PawPrint className="absolute top-10 left-10 rotate-12 w-32 h-32 text-pink-300" />
        <PawPrint className="absolute bottom-20 right-10 -rotate-12 w-40 h-40 text-red-200" />
        <div className="absolute top-1/3 left-10 scale-150"><HelloKittyBow /></div>
        <div className="absolute bottom-1/3 right-10 scale-150 rotate-45"><HelloKittyBow /></div>
      </div>

      <div 
        className={`relative z-10 w-full max-w-lg p-8 md:p-12 bg-white rounded-[3.5rem] shadow-[0_25px_60px_rgba(255,182,193,0.4)] border-4 border-pink-50 transition-all-custom transform ${accepted ? 'scale-105 border-pink-200' : 'scale-100'}`}
      >
        {/* Header Ribbon */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white px-8 py-2 rounded-full border-4 border-pink-100 shadow-md">
          <HelloKittyBow className="w-8 h-8" />
          <span className="text-pink-400 font-bold tracking-widest text-xs uppercase">Official Kitty Love</span>
          <div className="scale-x-[-1]"><HelloKittyBow className="w-8 h-8" /></div>
        </div>

        {!accepted ? (
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-4">
              <h2 className="text-pink-400 font-cursive text-3xl">My Sweetest Kitty... 🎀</h2>
              <h1 className="text-gray-800 text-4xl md:text-5xl font-bold leading-tight">
                Will you be my <br />
                <span className="text-red-500 underline decoration-pink-200 underline-offset-8">Valentine?</span>
              </h1>
            </div>

            <div className="flex justify-center items-center gap-4">
              <div className="w-28 h-28 rounded-2xl overflow-hidden border-4 border-pink-100 shadow-sm rotate-[-6deg] hover:rotate-0 transition-transform">
                <img src="https://cataas.com/cat/cute?width=200" alt="cat1" className="w-full h-full object-cover" />
              </div>
              <div className="w-40 h-40 rounded-[2.5rem] overflow-hidden border-4 border-red-100 shadow-xl z-10 scale-110 animate-bounce [animation-duration:3s]">
                <img src="https://cataas.com/cat/cute/says/Love?fontColor=pink" alt="cat2" className="w-full h-full object-cover" />
              </div>
              <div className="w-28 h-28 rounded-2xl overflow-hidden border-4 border-pink-100 shadow-sm rotate-[6deg] hover:rotate-0 transition-transform">
                <img src="https://cataas.com/cat/kitten?width=201" alt="cat3" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-2">
              {lovelyLines.slice(0, 3).map((line, i) => (
                <p key={i} className="text-pink-400 font-medium italic text-lg">
                  "{line}"
                </p>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 min-h-[140px] relative">
              <button
                onClick={handleYes}
                className="px-14 py-5 bg-gradient-to-r from-pink-400 via-red-400 to-pink-500 text-white text-2xl font-bold rounded-full shadow-lg hover:shadow-pink-300 hover:scale-110 active:scale-95 transition-all duration-300 z-30"
              >
                YES! 💖✨
              </button>

              <button
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                style={{ transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)` }}
                className="px-10 py-4 bg-gray-50 text-gray-400 font-bold rounded-full border-2 border-gray-100 hover:text-gray-600 transition-all duration-300 z-20 whitespace-nowrap"
              >
                No way! 😼
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-8 animate-in zoom-in fade-in duration-1000 py-4">
            <div className="relative inline-block">
              <div className="w-56 h-56 rounded-[3.5rem] overflow-hidden border-8 border-pink-200 shadow-2xl transition-transform hover:scale-105">
                <img src="https://cataas.com/cat/cute?happy" alt="Happy Cat" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-8 -right-8 scale-150 rotate-12">
                <HelloKittyBow className="w-16 h-16" />
              </div>
              <div className="absolute -bottom-6 -left-6 text-6xl animate-bounce">😻</div>
            </div>

            <div className="space-y-4">
              <h1 className="text-pink-600 font-cursive text-6xl animate-pulse">
                YAY! 🎀✨
              </h1>
              <p className="text-gray-700 text-2xl font-semibold leading-relaxed">
                You just made me the <br />
                <span className="text-pink-500 font-bold text-4xl border-b-4 border-pink-100">happiest kitty</span> <br />
                in the whole world! 🐾💖
              </p>
            </div>

            <div className="bg-pink-50/50 p-8 rounded-[2.5rem] border-2 border-dashed border-pink-200 relative overflow-hidden">
              <p className="text-pink-600 font-medium text-xl leading-relaxed italic">
                "I promise to love you with all nine lives, <br />
                share all my treats, and give you <br />
                unlimited cuddles forever!"
              </p>
            </div>

            <button 
              onClick={() => { setAccepted(false); setNoButtonPos({x:0,y:0}); }}
              className="text-pink-300 hover:text-pink-500 text-sm font-bold transition-colors uppercase tracking-widest"
            >
              ← Back to the Cats
            </button>
          </div>
        )}
      </div>

      <footer className="fixed bottom-6 w-full text-center pointer-events-none">
        <div className="flex items-center justify-center gap-3">
          <HelloKittyBow className="w-6 h-6" />
          <p className="text-pink-400/80 font-bold text-sm tracking-[0.2em] uppercase">
            Meow & Forever
          </p>
          <div className="scale-x-[-1]"><HelloKittyBow className="w-6 h-6" /></div>
        </div>
      </footer>
    </div>
  );
};

export default App;
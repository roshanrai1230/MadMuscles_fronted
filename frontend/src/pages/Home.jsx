import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  Play, Globe, Menu, ShieldCheck, Flame, Dumbbell, Star, 
  HelpCircle, ChevronRight, ChevronLeft, ArrowRight, Award, Smile, X, Check
} from 'lucide-react';
import mealPlan1 from '../main-img/mealPlan-1.webp';
import habitSystem from '../main-img/habitSystem.webp';
import appTeaserImg from '../main-img/appTeaserImg.webp';
import workoutVideo from '../main-img/vidssave.com MadMuscles workouts app 720P.mp4';


export default function Home() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  // Dynamic Hero Settings from CMS
  const [heroConfig, setHeroConfig] = useState({
    description: "MadMuscles\nis an app that makes regular workouts accessible, effective and joyful",
    buttonText: "Choose a Program",
    buttonLink: "/quiz",
    imageUrl: appTeaserImg
  });

  React.useEffect(() => {
    const saved = localStorage.getItem('heroSettings');
    if (saved) {
      const parsed = JSON.parse(saved);
      setHeroConfig({
        description: parsed.description || "MadMuscles\nis an app that makes regular workouts accessible, effective and joyful",
        buttonText: parsed.buttonText || "Choose a Program",
        buttonLink: parsed.buttonLink || "/quiz",
        imageUrl: parsed.imageUrl || appTeaserImg
      });
    }
  }, []);

  const handlePlayVideo = () => {
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleStartQuiz = () => {
    navigate(heroConfig.buttonLink || '/quiz');
  };

  const reviews = [
    {
      name: "Edgar",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80",
      text: "I'm continously using taichi exercise, it's great awesome maintain my shape and got additional energy everyday. I want to try the chair taichi also."
    },
    {
      name: "Abdullah Saeb Al Dandashi",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80",
      text: "After three days Training I found this Training better than GYM Training."
    },
    {
      name: "El Hefe",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop&q=80",
      text: "I started MadMuscles a few months ago and I am enjoying the program. I especially like the guided workouts and daily itinerary, which keeps me focused and moving. Keep up the great work! 💪"
    },
    {
      name: "Bryan",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&auto=format&fit=crop&q=80",
      text: "What a great app using it daily and definitely seeing and feeling the results! Absolutely recommend it."
    },
    {
      name: "steve simmonds",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&auto=format&fit=crop&q=80",
      text: "This is just what I needed, easy to follow instructions, not too long and not too short really enjoying this work out every morning before work"
    },
    {
      name: "Kunde",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&auto=format&fit=crop&q=80",
      text: "This app does exactly what I expected. I'm getting clear instructions and during my sessions I don't have to think about what's coming next or what to pay attention to. And it remembers me to continue with my sessions. So thank you for making me do this healthy, brutal stuff!!!"
    }
  ];

  const handleNextPage = () => {
    setActivePage((prev) => (prev + 1) % 2);
  };

  const handlePrevPage = () => {
    setActivePage((prev) => (prev - 1 + 2) % 2);
  };

  return (
    <div className="relative bg-[#0A0A0C] text-white min-h-screen overflow-x-hidden font-outfit">
      
      {/* Background gradients matching the user's screenshot exactly */}
      <div 
        className="absolute top-0 left-0 w-full h-[850px] pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(7, 119, 216, 0.45) 0%, transparent 65%),
            radial-gradient(ellipse at 80% 30%, rgba(255, 90, 37, 0.18) 0%, transparent 45%),
            #0A0A0C
          `
        }}
      ></div>
      
      {/* SECTION 1: HERO CONTAINER (Screenshot 1) */}
      <section className="max-w-4xl mx-auto px-6 pt-28 pb-24 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Left Info Column */}
        <div className="w-full lg:w-[55%] space-y-6 text-left">
          
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none text-white" style={{fontFamily: 'Inter, sans-serif'}}>
            MadMuscles
          </h1>
          
          <p className="text-neutral-400 text-sm md:text-base font-semibold max-w-sm leading-relaxed whitespace-pre-line" style={{fontFamily: 'Inter, sans-serif'}}>
            {heroConfig.description}
          </p>

          <div className="space-y-3.5">
            <button 
              onClick={handleStartQuiz}
              className="w-full max-w-[260px] flex justify-between items-center py-3.5 px-5 bg-[#FF5A25] hover:bg-[#FF703F] text-white font-black rounded-none text-sm transition-all duration-300 transform active:scale-95 cursor-pointer shadow-lg shadow-[#FF5A25]/20 group"
              style={{fontFamily: 'Inter, sans-serif'}}
            >
              <span>{heroConfig.buttonText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="text-[10px] text-neutral-500 max-w-[340px] leading-normal" style={{fontFamily: 'Inter, sans-serif'}}>
              By continuing you agree to our <a href="#" className="underline text-[#FF5A25] hover:text-[#FF703F]">Terms of Service</a>, <a href="#" className="underline text-[#FF5A25] hover:text-[#FF703F]">Privacy Policy</a>, <a href="#" className="underline text-[#FF5A25] hover:text-[#FF703F]">Cookie Policy</a> (including the use of tracking technologies, e.g. Meta Pixel)
            </p>
          </div>

          {/* App Download Badges */}
          <div className="flex gap-3 pt-2">
            <a href="https://apps.apple.com/us/app/madmuscles-workouts-diet/id1526814298" target="_blank" rel="noopener noreferrer" className="block hover:opacity-85 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8 w-auto" />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.amomedia.madmuscles" target="_blank" rel="noopener noreferrer" className="block hover:opacity-85 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8 w-auto" />
            </a>
          </div>
        </div>

        {/* Right Phone Mockup Column */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-end relative">
          {/* Orange glow behind the image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[520px] bg-[#FF5A25]/10 rounded-full blur-[90px] pointer-events-none"></div>
          <img
            src={heroConfig.imageUrl}
            alt="MadMuscles App Preview"
            className="relative z-10 w-full max-w-[320px] h-auto object-contain select-none drop-shadow-2xl"
          />
        </div>
      </section>

      {/* SECTION 2: WORKOUT PLAN (Screenshot 2) */}

      <section class="max-w-6xl mx-auto px-6 py-20 border-t border-[#111] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left: Weight Semi-Circle Graphic */}
        <div class="flex flex-col items-center justify-center relative">
          <div class="relative w-64 h-32 overflow-hidden flex items-end justify-center">
            
            {/* The semi-circle arc background */}
            <div class="absolute top-0 left-0 w-64 h-64 rounded-full border-[12px] border-neutral-900"></div>
            
            {/* The active arc highlight */}
            <div class="absolute top-0 left-0 w-64 h-64 rounded-full border-[12px] border-[#FF5A25] border-b-transparent border-r-transparent rotate-[30deg]"></div>
            
            {/* Text details in middle */}
            <div class="text-center z-10 pb-4">
              <span class="text-[9px] font-black text-neutral-500 uppercase tracking-widest block mb-0.5">CURRENT</span>
              <span class="text-4xl font-black text-white font-outfit">88kg</span>
            </div>
          </div>
          <div class="w-64 flex justify-between text-xs font-bold text-neutral-500 px-3 mt-3">
            <span>100</span>
            <span>70</span>
          </div>
        </div>

        {/* Right: Plan Info */}
        <div class="space-y-6 text-left">
          <h2 class="text-4xl font-extrabold tracking-tight">{t('workoutPlan')}</h2>
          <p class="text-[#9EADC0] text-sm md:text-base leading-relaxed">
            In our database, there are more than 200 exercises for different parts of the body
          </p>

          <div class="space-y-4 pt-4">
            <div class="flex items-start gap-4">
              <div class="p-3 bg-[#FF5A25]/10 text-[#FF5A25] rounded-xl font-bold">
                <Flame class="w-5 h-5" />
              </div>
              <p class="text-neutral-300 text-sm font-semibold leading-relaxed">
                We combine static and dynamic exercises to get the best result.
              </p>
            </div>

            <div class="flex items-start gap-4">
              <div class="p-3 bg-[#FF5A25]/10 text-[#FF5A25] rounded-xl font-bold">
                <Dumbbell class="w-5 h-5" />
              </div>
              <p class="text-neutral-300 text-sm font-semibold leading-relaxed">
                A structured program to support your fitness journey
              </p>
            </div>
          </div>

          <p class="text-[10px] text-neutral-600 italic mt-6">*Weight-loss results are not guaranteed</p>
        </div>
      </section>

      {/* SECTION 3: MEAL PLAN (Screenshot 2 Bottom) */}
      <section className="max-w-4xl mx-auto px-6 py-20 border-t border-[#111] flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Left Text */}
        <div className="w-full lg:w-[50%] space-y-4 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight font-outfit">{t('mealPlan')}</h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            Mealplan is adjusted by your preferences and restrictions. Flexible meal plans built around your fitness goals and BMR — no foods totally off-limits.
          </p>
        </div>

        {/* Right Images Collage */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-end">
          <img src={mealPlan1} alt="Meal Plan Collage" className="w-full max-w-[360px] object-contain" />
        </div>
      </section>

      {/* SECTION 4: HABIT BUILDING (Screenshot 3) */}
      <section class="max-w-6xl mx-auto px-6 py-20 border-t border-[#111] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Image */}
        <div className="max-w-md mx-auto">
          <img 
            src={habitSystem} 
            alt="Habit System" 
            className="w-full h-64 object-cover shadow-2xl" 
          />
        </div>

        {/* Right Text */}
        <div class="space-y-6 text-left">
          <h2 class="text-4xl font-extrabold tracking-tight">{t('habitSystem')}</h2>
          <p class="text-[#9EADC0] text-sm md:text-base leading-relaxed">
            Improve not only physique but also develop healthy habits and fortitude. With MadMuscles, you can build healthy routines, stay motivated, and take on new personal challenges.
          </p>
        </div>
      </section>

      {/* SECTION 5: STATS BANNER (Screenshot 3 Bottom) */}
      <section className="py-16 text-center bg-transparent">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-12 text-white font-outfit tracking-tight">{t('statsTitle')}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
            <div className="space-y-1">
              <div className="flex text-white text-2xl md:text-3xl font-black font-outfit gap-2 items-center">
                <span>🎯</span>
                <span>115 000</span>
              </div>
              <p className="text-neutral-400 text-xs font-semibold leading-relaxed">
                workouts completed which equals over <br />
                <span className="text-[#FF5A25] font-black">7 years of training</span>
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex text-white text-2xl md:text-3xl font-black font-outfit gap-2 items-center">
                <span>💪</span>
                <span>60 000</span>
              </div>
              <p className="text-neutral-400 text-xs font-semibold leading-relaxed">
                pumped biceps
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex text-white text-2xl md:text-3xl font-black font-outfit gap-2 items-center">
                <span>😎</span>
                <span>4+ Million</span>
              </div>
              <p className="text-neutral-400 text-xs font-semibold leading-relaxed">
                started their fitness journey with us
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: ANY QUESTIONS? CARD (Screenshot 4) */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <div 
          className="relative text-center overflow-hidden py-16 px-8 max-w-2xl mx-auto"
          style={{
            background: "radial-gradient(circle at center, rgba(30, 58, 95, 0.28) 0%, transparent 60%)"
          }}
        >
          {/* Top-left corner bracket */}
          <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#FF5A25]"></div>
          {/* Top-right corner bracket */}
          <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#FF5A25]"></div>
          {/* Bottom-left corner bracket */}
          <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-[#FF5A25]"></div>
          {/* Bottom-right corner bracket */}
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-[#FF5A25]"></div>

          <h3 className="text-3xl font-black mb-3 font-outfit text-white relative z-10">{t('anyQuestions')}</h3>
          <p className="text-neutral-300 text-sm mb-7 relative z-10">Our support agents will help you quickly!</p>
          
          <button 
            onClick={handleStartQuiz}
            className="w-full max-w-[200px] flex justify-between items-center py-3.5 px-5 bg-[#FF5A25] hover:bg-[#FF703F] text-white font-black text-sm mx-auto relative z-10 transition-all duration-300 transform active:scale-95 cursor-pointer shadow-lg shadow-[#FF5A25]/15 group"
          >
            <span>{t('support')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS (Screenshot 4 Bottom) */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-[#111] text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-6 text-white font-outfit tracking-tight">{t('evenMore')}</h2>
        
        {/* Rating Header Box */}
        <div className="max-w-[400px] mx-auto bg-[#121214] border border-neutral-800/80 py-4 px-6 rounded-lg mb-6 text-center space-y-1">
          <div className="flex justify-center text-[#FF5A25] gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#FF5A25] stroke-none" />
            ))}
          </div>
          <div className="text-xs font-bold text-neutral-400">
            <span className="text-[#FF5A25] font-black">4.4</span> out of 5
          </div>
        </div>

        <p className="text-neutral-400 text-xs font-semibold max-w-xl mx-auto leading-relaxed mb-10">
          Over 200 000 5-star ratings from happy users (App Store <br className="hidden sm:inline" /> & Play Market, June 2026)
        </p>

        {/* Testimonials Slider showing 3 cards side-by-side */}
        <div className="relative max-w-6xl mx-auto flex items-center justify-between gap-4">
          <button 
            onClick={handlePrevPage}
            className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards Group Wrapper */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 flex-grow text-left items-stretch">
            {reviews.slice(activePage * 3, (activePage + 1) * 3).map((review, idx) => (
              <div 
                key={idx} 
                className="flex flex-col h-full bg-[#28282b] border border-neutral-800/80 shadow-lg text-left"
              >
                {/* Header row: dark background */}
                <div className="bg-[#121214] px-4 py-3 flex justify-between items-center border-b border-neutral-800/40">
                  <div className="flex items-center gap-2.5">
                    <img 
                      src={review.avatar} 
                      alt={review.name} 
                      className="w-7 h-7 rounded-full object-cover border border-neutral-800/50" 
                    />
                    <span className="font-bold text-xs text-white max-w-[130px] truncate block">{review.name}</span>
                  </div>
                  <div className="flex text-[#FF5A25] gap-0.5">
                    {[...Array(review.stars)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-[#FF5A25] stroke-none" />
                    ))}
                  </div>
                </div>

                {/* Body Text: lighter background */}
                <div className="p-4 flex-grow flex flex-col justify-start">
                  <p className="text-neutral-300 text-xs leading-relaxed">
                    {review.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={handleNextPage}
            className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2.5 mt-8">
          <button 
            onClick={() => setActivePage(0)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${activePage === 0 ? 'bg-white' : 'bg-neutral-600'}`}
          ></button>
          <button 
            onClick={() => setActivePage(1)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${activePage === 1 ? 'bg-white' : 'bg-neutral-600'}`}
          ></button>
        </div>

        <p className="text-[10px] text-neutral-600 max-w-xl mx-auto leading-relaxed mt-10">
          Featured comments/feedback from our clients. Reviews do not represent the typical user experience. You can read how we gather reviews in our <a href="#" className="underline">Review Policy</a>.
        </p>
      </section>

      {/* SECTION 8: VIDEO & JOIN NOW (Screenshot 5) */}
      <section class="max-w-6xl mx-auto px-6 py-20 border-t border-[#111] text-center">
        
        {/* Youtube style embedded video block */}
        <div className="w-full lg:w-[80%] max-w-5xl mx-auto bg-neutral-900 border border-[#222] overflow-hidden aspect-video relative shadow-2xl mb-16 group cursor-pointer" onClick={handlePlayVideo}>
          <video 
            ref={videoRef}
            src={workoutVideo} 
            className="w-full h-full object-cover" 
            controls={isPlaying}
            preload="metadata"
            playsInline
          />

          {/* Preview Overlays - Hidden when playing */}
          {!isPlaying && (
            <div className="absolute inset-0 bg-black/45 p-4 z-10 transition-opacity duration-300">
              {/* Top bar */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2 text-left">
                  <div className="w-8 h-8 rounded-full bg-[#FF5A25] flex items-center justify-center text-[10px] font-black text-white">MAD</div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">MadMuscles workouts app</h4>
                    <span className="text-[10px] text-neutral-400 block">56.5k subscribers</span>
                  </div>
                </div>
                {/* Share button */}
                <button className="w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors">
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92z"/>
                  </svg>
                </button>
              </div>

              {/* Left Big Text */}
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-left select-none max-w-[280px]">
                <h3 className="text-3xl font-black text-white leading-none font-outfit uppercase tracking-tight">
                  CHOOSE ANY <br /> EQUIPMENT <br /> THAT YOU HAVE
                </h3>
              </div>

              {/* Centered Red YouTube-style Play Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-20">
                <div className="w-[68px] h-[48px] bg-red-600 group-hover:bg-red-700 transition-colors rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/30">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent translate-x-0.5"></div>
                </div>
              </div>

              {/* Bottom Bar: Watch on YouTube link */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[10px] font-bold text-neutral-400">
                <div className="bg-black/60 px-2.5 py-1 rounded flex items-center gap-1.5 text-white">
                  <span>Watch on</span>
                  <span className="text-red-500 font-extrabold flex items-center gap-0.5">
                    <span className="bg-red-500 text-white text-[8px] px-1 rounded-sm py-0.2">YT</span> YouTube
                  </span>
                </div>
                <div className="text-[9px] font-black text-neutral-500 tracking-wider">
                  MAD MUSCLES
                </div>
              </div>
            </div>
          )}
        </div>

        <div class="space-y-6 relative py-12 px-6" style={{ background: 'radial-gradient(ellipse at center, rgba(224, 60, 0, 0.40) 0%, transparent 70%)' }}>
          <h2 class="text-3xl font-extrabold uppercase tracking-wide" style={{fontFamily: 'Inter, sans-serif'}}>{t('joinNow')}</h2>
          
          <button 
            onClick={handleStartQuiz}
            class="px-8 py-4 bg-[#FF5A25] hover:bg-[#FF703F] text-white font-black rounded-none text-lg flex items-center gap-4 mx-auto transition-all cursor-pointer shadow-lg shadow-[#FF5A25]/20 group"
            style={{fontFamily: 'Inter, sans-serif'}}
          >
            <span>{t('chooseProgram')}</span>
            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
}

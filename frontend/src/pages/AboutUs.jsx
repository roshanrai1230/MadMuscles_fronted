import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ShieldCheck, Heart, Shield, Award, Users, ChevronLeft, Dumbbell, Smartphone, UserCheck, BookOpen } from 'lucide-react';
import deviceMacbookPro from '../main-img/deviceMacbookPro.webp';
import devices from '../main-img/devices.webp';

export default function AboutUs() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleStartQuiz = () => {
    navigate('/quiz');
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 pt-6 pb-20 relative z-10">
        {/* Back Link */}
        <div className="text-left mb-3">
          <Link 
            to="/" 
            className="inline-flex items-center gap-1 text-neutral-400 hover:text-white transition-colors font-bold text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center mb-4 space-y-3">
          <h1 className="text-4xl md:text-5xl font-black font-outfit text-white leading-tight">
            Say hi to MadMuscles!
          </h1>
          <p className="text-sm md:text-base text-neutral-400 font-semibold max-w-2xl mx-auto leading-relaxed">
            MadMuscles' programs help you crush your fitness goals with workout and meal plans.
          </p>
        </div>

        {/* MacBook Pro Image mockup with background orange glow */}
        <div className="flex justify-center mb-12 relative">
          {/* Brand Orange Glow behind the MacBook */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] bg-[#FF5A25]/30 rounded-full blur-[120px] pointer-events-none -z-10"></div>
          
          <img 
            src={deviceMacbookPro} 
            alt="MadMuscles App on MacBook Pro" 
            className="w-full max-w-4xl h-auto object-contain select-none relative z-10"
          />
        </div>

        {/* Our Mission Section */}
        <section className="py-16">
          <div className="max-w-2xl mx-auto space-y-6 text-left mb-12">
            <h2 className="text-3xl font-black font-outfit uppercase tracking-tight text-white text-center mb-8">
              Our mission
            </h2>
            
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
              Our mission is to empower you to build inner strength — physical and mental — to live a happier, more fulfilled life.
            </p>
            
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
              Our goal isn't just to help you work out. It's to help you reconnect with the person you know you can be.
            </p>
            
            <h3 className="text-xl md:text-2xl font-bold text-white leading-snug pt-2">
              We strive to make regular workouts accessible, effective, and joyful.
            </h3>
          </div>

          {/* Centered Devices Image collage */}
          <div className="flex justify-center mb-6">
            <img 
              src={devices} 
              alt="MadMuscles devices ecosystem mockup" 
              className="w-full max-w-xl h-auto object-contain select-none"
            />
          </div>
        </section>

        {/* Results we are proud of section */}
        <section className="py-16 text-center">
          <h2 className="text-3xl font-black font-outfit uppercase tracking-tight text-white mb-12">
            Results we are proud of
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto px-4">
            {/* Stat 1 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">😎</span>
                <span className="text-3xl font-black text-white font-outfit">4+</span>
              </div>
              <h3 className="text-3xl font-black text-white font-outfit leading-none mb-1">Million</h3>
              <p className="text-neutral-400 text-xs md:text-sm leading-snug">
                users started their fitness journey with us
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <span className="text-3xl font-black text-white font-outfit">115 000</span>
              </div>
              <p className="text-neutral-400 text-xs md:text-sm leading-snug">
                workouts completed which equals over <span className="text-[#FF5A25] font-bold">7 years of training</span>
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💪</span>
                <span className="text-3xl font-black text-white font-outfit">60 000</span>
              </div>
              <p className="text-neutral-400 text-xs md:text-sm leading-snug">
                pumped biceps
              </p>
            </div>
          </div>
        </section>

        {/* Key Principles Section */}
        {/* Principles Section */}
        <section className="py-16 text-center">
          <h2 className="text-3xl font-black font-outfit uppercase tracking-tight text-white mb-10">
            Principles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto">
            {/* Principle 1 */}
            <div className="bg-[#1c1c1f] border border-neutral-800/40 p-6 flex flex-col justify-between min-h-[160px] shadow-lg rounded-none">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-xl text-white font-outfit">Remove barriers</h3>
                  <Smartphone className="w-5 h-5 text-[#FF5A25]" />
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Just grab your phone and start when you are ready – we’ll build up the rest from there.
                </p>
              </div>
            </div>

            {/* Principle 2 */}
            <div className="bg-[#1c1c1f] border border-neutral-800/40 p-6 flex flex-col justify-between min-h-[160px] shadow-lg rounded-none">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-xl text-white font-outfit">Act as a coach</h3>
                  <UserCheck className="w-5 h-5 text-[#FF5A25]" />
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  We build workout and meal plans, track your progress, give you advice and push you when you need it the most to ensure that you reach your goals.
                </p>
              </div>
            </div>

            {/* Principle 3 */}
            <div className="bg-[#1c1c1f] border border-neutral-800/40 p-6 flex flex-col justify-between min-h-[160px] shadow-lg rounded-none">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-xl text-white font-outfit">Spread the knowledge</h3>
                  <BookOpen className="w-5 h-5 text-[#FF5A25]" />
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Helpful insights and tips are integrated into the program for you to learn about your body and the workout process.
                </p>
              </div>
            </div>

            {/* Principle 4 */}
            <div className="bg-[#1c1c1f] border border-neutral-800/40 p-6 flex flex-col justify-between min-h-[160px] shadow-lg rounded-none">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-xl text-white font-outfit">Foster the habit</h3>
                  <Dumbbell className="w-5 h-5 text-[#FF5A25]" />
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Besides getting you the body you want, we aim to make you embrace a healthy lifestyle and make choices that will benefit you in the long run.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Join Now CTA Section */}
        <section className="relative py-20 flex flex-col items-center justify-center overflow-hidden">
          {/* Orange radial glow */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div style={{
              background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,90,37,0.35) 0%, rgba(255,90,37,0.08) 55%, transparent 100%)',
              width: '100%',
              height: '100%',
              position: 'absolute'
            }} />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-6">
            {/* Join now blue highlight */}
            <h2 className="text-3xl md:text-4xl font-black font-outfit text-white">
              Join now
            </h2>

            {/* Choose a program button */}
            <button
              onClick={handleStartQuiz}
              className="flex items-center gap-6 px-10 py-4 bg-[#FF5A25] hover:bg-[#FF703F] text-white font-bold text-base transition-all cursor-pointer shadow-lg"
            >
              <span>Choose a program</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

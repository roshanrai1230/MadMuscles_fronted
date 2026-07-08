import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Check, ShieldCheck, CreditCard, Lock, Sparkles, Activity, Flame, Utensils } from 'lucide-react';

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user, register, completePayment } = useAuth();
  
  const [analyzing, setAnalyzing] = useState(true);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const quizResponses = state?.quizResponses || {
    goal: 'lose_weight',
    body_type: 'ectomorph',
    target_areas: ['abs_core'],
    weight: '70',
    height: '175'
  };

  const steps = [
    'Analyzing body metrics...',
    'Estimating caloric deficit...',
    'Curating local meal variations...',
    'Generating metabolic blueprint...',
    'Ready!'
  ];

  useEffect(() => {
    if (!analyzing) return;
    
    const interval = setInterval(() => {
      setAnalysisStep((prev) => {
        if (prev < steps.length - 2) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => setAnalyzing(false), 800);
          return prev + 1;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [analyzing]);

  const weight = parseFloat(quizResponses.weight) || 70;
  const height = parseFloat(quizResponses.height) || 175;
  const heightInM = height / 100;
  const bmi = parseFloat((weight / (heightInM * heightInM)).toFixed(1)) || 22.5;

  let bmiClass = 'Normal';
  let bmiColor = 'text-brand-orange';
  if (bmi < 18.5) {
    bmiClass = 'Underweight';
    bmiColor = 'text-yellow-400';
  } else if (bmi >= 25 && bmi < 30) {
    bmiClass = 'Overweight';
    bmiColor = 'text-orange-400';
  } else if (bmi >= 30) {
    bmiClass = 'Obese';
    bmiColor = 'text-red-400';
  }

  let targetCalories = 2000;
  const goal = quizResponses.goal || 'lose_weight';
  if (goal === 'lose_weight') {
    targetCalories = Math.round(weight * 24 - 500);
  } else if (goal === 'gain_muscle') {
    targetCalories = Math.round(weight * 30 + 400);
  } else {
    targetCalories = Math.round(weight * 26);
  }

  const handleRegisterChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCardChange = (e) => {
    setCardData({ ...cardData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setProcessing(true);

    try {
      if (!user) {
        // Step 1: Register Account
        if (!formData.name || !formData.email || !formData.password) {
          setError('Please fill in all registration fields');
          setProcessing(false);
          return;
        }
        const regRes = await register(formData.name, formData.email, formData.password, quizResponses);
        if (!regRes.success) {
          setError(regRes.message);
          setProcessing(false);
          return;
        }
      }

      // Step 2: Simulated Checkout
      const payRes = await completePayment();
      if (payRes.success) {
        navigate('/dashboard');
      } else {
        setError(payRes.message);
      }
    } catch (err) {
      setError('Something went wrong during checkout.');
    } finally {
      setProcessing(false);
    }
  };

  if (analyzing) {
    return (
      <div class="bg-neutral-950 text-white min-h-screen flex items-center justify-center p-6">
        <div class="max-w-md w-full text-center">
          <div class="relative w-32 h-32 mx-auto mb-8">
            {/* Pulsing ring outer */}
            <div class="absolute inset-0 border-4 border-brand-orange/20 rounded-full animate-ping"></div>
            {/* Spinning loader inner */}
            <div class="absolute inset-0 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
            <div class="absolute inset-2 bg-neutral-900 rounded-full flex items-center justify-center">
              <Sparkles class="w-10 h-10 text-brand-orange animate-pulse" />
            </div>
          </div>
          
          <h2 class="font-outfit text-2xl font-black mb-2 uppercase tracking-wide">
            Creating Your Plan
          </h2>
          <p class="text-brand-orange font-bold text-sm tracking-widest uppercase mb-4">
            {Math.round(((analysisStep + 1) / steps.length) * 100)}% Complete
          </p>
          
          <div class="h-8 overflow-hidden relative">
            <p class="text-neutral-400 text-base transition-all duration-300 font-medium">
              {steps[analysisStep]}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div class="bg-neutral-950 text-white min-h-screen py-12 px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h1 class="font-outfit text-4xl md:text-5xl font-black mb-2 uppercase">
            YOUR CUSTOM PROGRAM IS READY!
          </h1>
          <p class="text-neutral-400">Join over 150,000 active members crushing their fitness goals.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Personalized Profile Analytics */}
          <div class="lg:col-span-7 space-y-6">
            <div class="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
              <h3 class="font-outfit font-extrabold text-xl mb-6 flex items-center gap-2">
                <Activity class="w-5 h-5 text-brand-orange" /> YOUR METRIC BLUEPRINT
              </h3>
              
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div class="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80">
                  <span class="text-xs text-neutral-500 font-bold block mb-1">YOUR BMI</span>
                  <div class="flex items-baseline gap-2">
                    <span class="text-2xl font-black font-outfit">{bmi}</span>
                    <span class={`text-xs font-bold ${bmiColor}`}>{bmiClass}</span>
                  </div>
                </div>
                <div class="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80">
                  <span class="text-xs text-neutral-500 font-bold block mb-1">TARGET CALORIES</span>
                  <span class="text-2xl font-black font-outfit">{targetCalories} kcal</span>
                </div>
                <div class="bg-neutral-950 p-4 rounded-xl border border-neutral-800/80 col-span-2 md:col-span-1">
                  <span class="text-xs text-neutral-500 font-bold block mb-1">GOAL TARGET</span>
                  <span class="text-xl font-bold font-outfit uppercase text-brand-orange">
                    {goal.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Timeline Forecast Graph simulation */}
              <div class="mt-6 p-4 bg-neutral-950 rounded-xl border border-neutral-800/80">
                <span class="text-xs text-neutral-500 font-bold block mb-3">28-DAY WEIGHT PROJECTION FORECAST</span>
                <div class="h-32 flex items-end justify-between gap-1 pt-4 px-2">
                  <div class="w-full flex flex-col items-center gap-2">
                    <div class="w-full bg-brand-orange/20 h-28 rounded-t-sm flex items-end"><div class="w-full bg-brand-orange h-full rounded-t-sm"></div></div>
                    <span class="text-[10px] font-bold text-neutral-600">Day 1</span>
                  </div>
                  <div class="w-full flex flex-col items-center gap-2">
                    <div class="w-full bg-brand-orange/20 h-24 rounded-t-sm flex items-end"><div class="w-full bg-brand-orange h-[85%] rounded-t-sm"></div></div>
                    <span class="text-[10px] font-bold text-neutral-600">Day 7</span>
                  </div>
                  <div class="w-full flex flex-col items-center gap-2">
                    <div class="w-full bg-brand-orange/20 h-20 rounded-t-sm flex items-end"><div class="w-full bg-brand-orange h-[70%] rounded-t-sm"></div></div>
                    <span class="text-[10px] font-bold text-neutral-600">Day 14</span>
                  </div>
                  <div class="w-full flex flex-col items-center gap-2">
                    <div class="w-full bg-brand-orange/20 h-16 rounded-t-sm flex items-end"><div class="w-full bg-brand-orange h-[55%] rounded-t-sm"></div></div>
                    <span class="text-[10px] font-bold text-neutral-600">Day 21</span>
                  </div>
                  <div class="w-full flex flex-col items-center gap-2">
                    <div class="w-full bg-brand-orange/20 h-12 rounded-t-sm flex items-end"><div class="w-full bg-brand-orange h-[40%] rounded-t-sm"></div></div>
                    <span class="text-[10px] font-bold text-neutral-600">Day 28</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-4">
              <h3 class="font-outfit font-extrabold text-xl mb-2">WHAT YOU GET IN YOUR PLAN:</h3>
              
              <div class="flex gap-4 items-start">
                <div class="p-2 bg-brand-orange/15 text-brand-orange rounded-lg shrink-0 mt-0.5">
                  <Flame class="w-5 h-5" />
                </div>
                <div>
                  <h4 class="font-bold text-base">Custom Workouts Schedule</h4>
                  <p class="text-sm text-neutral-400">Step-by-step gym/home workouts with set counts, rep target, difficulty tiers, and calorie metrics.</p>
                </div>
              </div>

              <div class="flex gap-4 items-start">
                <div class="p-2 bg-brand-orange/15 text-brand-orange rounded-lg shrink-0 mt-0.5">
                  <Utensils class="w-5 h-5" />
                </div>
                <div>
                  <h4 class="font-bold text-base">High-Protein Custom Diets</h4>
                  <p class="text-sm text-neutral-400">Meal cards listing macro breakdown (Protein, Carbs, Fats), detailed ingredients, and preparation steps.</p>
                </div>
              </div>

              <div class="flex gap-4 items-start">
                <div class="p-2 bg-brand-orange/15 text-brand-orange rounded-lg shrink-0 mt-0.5">
                  <ShieldCheck class="w-5 h-5" />
                </div>
                <div>
                  <h4 class="font-bold text-base">Interactive User Tracker</h4>
                  <p class="text-sm text-neutral-400">Check off finished exercises, keep tabs on water intakes, and update weight values to sync with database.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Checkout Form / Register */}
          <div class="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl">
            <div class="bg-gradient-to-r from-[#FF5A25] to-[#E04006] p-6 text-white font-outfit">
              <div class="flex justify-between items-center">
                <div>
                  <span class="text-xs font-black uppercase tracking-wider opacity-85">Elite Access Membership</span>
                  <h3 class="text-2xl font-black leading-none">28-DAY CHALLENGE</h3>
                </div>
                <div class="text-right">
                  <span class="text-xs line-through block opacity-70">$59.99</span>
                  <span class="text-3xl font-black">$19.99</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} class="p-6 space-y-6">
              {error && (
                <div class="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl font-medium">
                  {error}
                </div>
              )}

              {/* Step 1: Create Account if guest */}
              {!user ? (
                <div class="space-y-4">
                  <h4 class="font-outfit font-extrabold text-sm text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-2">
                    1. Create Your Account
                  </h4>
                  <div class="space-y-3">
                    <div>
                      <label class="text-xs text-neutral-400 font-bold block mb-1">Full Name</label>
                      <input 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleRegisterChange}
                        placeholder="John Doe"
                        required
                        class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand-orange outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label class="text-xs text-neutral-400 font-bold block mb-1">Email Address</label>
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleRegisterChange}
                        placeholder="john@example.com"
                        required
                        class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand-orange outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label class="text-xs text-neutral-400 font-bold block mb-1">Choose Password</label>
                      <input 
                        type="password" 
                        name="password" 
                        value={formData.password} 
                        onChange={handleRegisterChange}
                        placeholder="••••••••"
                        required
                        class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand-orange outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div class="p-3 bg-brand-orange/5 border border-brand-orange/20 rounded-xl text-neutral-300 text-xs flex items-center justify-between">
                  <span>Logged in as <strong>{user.name}</strong></span>
                  <Link to="/login" class="text-brand-orange underline font-bold">Switch Account</Link>
                </div>
              )}

              {/* Step 2: Payment Details */}
              <div class="space-y-4">
                <h4 class="font-outfit font-extrabold text-sm text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-2 flex items-center justify-between">
                  <span>{user ? '1' : '2'}. Payment Details</span>
                  <CreditCard class="w-4 h-4 text-neutral-500" />
                </h4>
                
                <div class="space-y-3">
                  <div>
                    <label class="text-xs text-neutral-400 font-bold block mb-1">Cardholder Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={cardData.name} 
                      onChange={handleCardChange}
                      placeholder="John Doe"
                      required
                      class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand-orange outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label class="text-xs text-neutral-400 font-bold block mb-1">Card Number</label>
                    <input 
                      type="text" 
                      name="number" 
                      value={cardData.number} 
                      onChange={handleCardChange}
                      placeholder="4111 2222 3333 4444"
                      required
                      class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand-orange outline-none transition-colors"
                    />
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="text-xs text-neutral-400 font-bold block mb-1">Expiry Date</label>
                      <input 
                        type="text" 
                        name="expiry" 
                        value={cardData.expiry} 
                        onChange={handleCardChange}
                        placeholder="MM/YY"
                        required
                        class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand-orange outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label class="text-xs text-neutral-400 font-bold block mb-1">CVV</label>
                      <input 
                        type="text" 
                        name="cvv" 
                        value={cardData.cvv} 
                        onChange={handleCardChange}
                        placeholder="123"
                        required
                        class="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-brand-orange outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={processing}
                class="w-full py-4 bg-brand-orange text-white font-black font-outfit rounded-xl text-lg flex items-center justify-center gap-2 hover:bg-brand-orange-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-brand-orange/10 cursor-pointer"
              >
                {processing ? (
                  <div class="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Lock class="w-4 h-4 fill-white text-white" />
                    UNLOCK MY PLAN NOW
                  </>
                )}
              </button>
              
              <p class="text-[10px] text-neutral-500 text-center leading-relaxed">
                By purchasing, you agree to our Terms of Use and Privacy Policy. Payments are processed securely with SSL encryption.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

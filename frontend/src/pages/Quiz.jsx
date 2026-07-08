import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

import { 
  Flame, Dumbbell, Zap, Activity, Sparkles, Shield, 
  Target, Footprints, Compass, ChevronLeft, ArrowRight 
} from 'lucide-react';

import ageSelectionImg from '../main-img/d65fdbf7-013b-4bc9-8536-87b7a69e3636.webp';
import imgSlim from '../main-img/SLIM_BODY.webp';
import imgAverage from '../main-img/Average.webp';
import imgBig from '../main-img/Big.webp';
import imgHeavy from '../main-img/Heavy.webp';
import imgGSlim from '../main-img/G-slim.webp';
import imgGAverage from '../main-img/G-Average.webp';
import imgGBig from '../main-img/G-Big.webp';
import imgGHeavy from '../main-img/G-Heavy.webp';

const IconHelper = ({ name, className }) => {
  const icons = {
    Flame: Flame,
    Dumbbell: Dumbbell,
    Zap: Zap,
    Activity: Activity,
    Sparkles: Sparkles,
    Shield: Shield,
    Target: Target,
    Footprints: Footprints,
    Compass: Compass
  };
  
  const IconComponent = icons[name] || Dumbbell;
  return <IconComponent className={className} />;
};

const defaultQuizQuestions = [
  {
    step: 0,
    questionText: 'BUILD YOUR\nPERFECT BODY',
    subText: 'SELECT YOUR AGE',
    type: 'custom_age',
    category: 'age',
    options: [
      { value: '40-49', label: '40-49' },
      { value: '50-59', label: '50-59' },
      { value: '60-69', label: '60-69' },
      { value: '70+', label: '70+' }
    ]
  },
  {
    step: 1,
    questionText: 'Choose your gender',
    type: 'custom_gender',
    category: 'gender',
    options: [
      { value: 'male', label: 'Male', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&auto=format&fit=crop&q=80' },
      { value: 'female', label: 'Female', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&auto=format&fit=crop&q=80' }
    ]
  },
  {
    step: 2,
    questionText: 'Choose your body type',
    type: 'custom_body_type_male',
    category: 'body_type',
    options: [
      { value: 'slim', label: 'Slim', image: imgSlim },
      { value: 'average', label: 'Average', image: imgAverage },
      { value: 'big', label: 'Big', image: imgBig },
      { value: 'heavy', label: 'Heavy', image: imgHeavy }
    ]
  },
  {
    step: 2,
    questionText: 'Choose your body type',
    type: 'custom_body_type_female',
    category: 'body_type',
    options: [
      { value: 'slim', label: 'Slim', image: imgGSlim },
      { value: 'average', label: 'Average', image: imgGAverage },
      { value: 'big', label: 'Big', image: imgGBig },
      { value: 'heavy', label: 'Heavy', image: imgGHeavy }
    ]
  },
  {
    step: 3,
    questionText: 'Choose your goal',
    type: 'custom_goal',
    category: 'goal',
    options: [
      { value: 'lose_weight', label: 'Lose Weight' },
      { value: 'gain_muscle', label: 'Gain Muscle Mass' },
      { value: 'get_shredded', label: 'Get Shredded' }
    ]
  },
  {
    step: 4,
    questionText: 'Choose the body you want',
    type: 'custom_target_body',
    category: 'target_body',
    options: [] // dynamically populated based on previous answer
  },
  {
    step: 2,
    questionText: 'Choose your body type:',
    type: 'single',
    category: 'body_type',
    options: [
      { value: 'ectomorph', label: 'Ectomorph (Lean & Slim)', icon: 'Activity' },
      { value: 'mesomorph', label: 'Mesomorph (Athletic & Broad)', icon: 'Sparkles' },
      { value: 'endomorph', label: 'Endomorph (Solid & Stocky)', icon: 'Shield' }
    ]
  },
  {
    step: 3,
    questionText: 'Select your target areas:',
    type: 'multiple',
    category: 'target_areas',
    options: [
      { value: 'chest_arms', label: 'Chest & Arms', icon: 'Dumbbell' },
      { value: 'abs_core', label: 'Core & Abs', icon: 'Target' },
      { value: 'legs_glutes', label: 'Legs & Glutes', icon: 'Footprints' },
      { value: 'back_shoulders', label: 'Back & Shoulders', icon: 'Compass' }
    ]
  },
  {
    step: 4,
    questionText: 'Enter your weight (kg):',
    type: 'input',
    category: 'weight',
    placeholder: 'e.g., 75',
    options: []
  },
  {
    step: 5,
    questionText: 'Enter your height (cm):',
    type: 'input',
    category: 'height',
    placeholder: 'e.g., 180',
    options: []
  }
];

export default function Quiz() {
  const navigate = useNavigate();
  const location = useLocation();
  const [questions, setQuestions] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(() => {
    const initialGender = location.state?.initialGender || '';
    return initialGender ? { gender: initialGender } : {};
  });
  const [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState('');


  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data } = await axios.get('/api/quiz');
        if (data && data.length > 0) {
          setQuestions(data);
        } else {
          setQuestions(defaultQuizQuestions);
        }
      } catch (error) {
        console.error('Error fetching quiz from server, using fallbacks', error);
        setQuestions(defaultQuizQuestions);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const activeQuestion = questions[currentStep];

  // Sync text input with state if current question is input type
  useEffect(() => {
    if (activeQuestion && activeQuestion.type === 'input') {
      setInputValue(answers[activeQuestion.category] || '');
    }
  }, [currentStep, activeQuestion]);

  // Branching Navigation Logic
  const getNextStepIndex = (currentIndex, currentAnswers) => {
    let nextIndex = currentIndex + 1;
    while (nextIndex < questions.length) {
      const q = questions[nextIndex];
      if (q.type === 'custom_body_type_male' && currentAnswers.gender !== 'male') {
        nextIndex++;
        continue;
      }
      if (q.type === 'custom_body_type_female' && currentAnswers.gender !== 'female') {
        nextIndex++;
        continue;
      }
      if (q.category === 'body_type' && q.type !== 'custom_body_type_male' && q.type !== 'custom_body_type_female') {
        nextIndex++;
        continue;
      }
      break;
    }
    return nextIndex;
  };

  const getPrevStepIndex = (currentIndex, currentAnswers) => {
    let prevIndex = currentIndex - 1;
    while (prevIndex >= 0) {
      const q = questions[prevIndex];
      if (q.type === 'custom_body_type_male' && currentAnswers.gender !== 'male') {
        prevIndex--;
        continue;
      }
      if (q.type === 'custom_body_type_female' && currentAnswers.gender !== 'female') {
        prevIndex--;
        continue;
      }
      if (q.category === 'body_type' && q.type !== 'custom_body_type_male' && q.type !== 'custom_body_type_female') {
        prevIndex--;
        continue;
      }
      break;
    }
    return prevIndex;
  };

  const handleNext = () => {
    const nextStep = getNextStepIndex(currentStep, answers);
    if (nextStep < questions.length) {
      setCurrentStep(nextStep);
    } else {
      // Completed, redirect to checkout with answers
      navigate('/checkout', { state: { quizResponses: answers } });
    }
  };

  const handleBack = () => {
    const prevStep = getPrevStepIndex(currentStep, answers);
    if (prevStep >= 0) {
      setCurrentStep(prevStep);
    }
  };

  const selectSingleOption = (val) => {
    const updatedAnswers = { ...answers, [activeQuestion.category]: val };
    setAnswers(updatedAnswers);
    
    // Auto-advance for single type after a brief delay
    setTimeout(() => {
      const nextStep = getNextStepIndex(currentStep, updatedAnswers);
      if (nextStep < questions.length) {
        setCurrentStep(nextStep);
      } else {
        navigate('/checkout', { state: { quizResponses: updatedAnswers } });
      }
    }, 200);
  };

  const selectMultipleOption = (val) => {
    const currentList = answers[activeQuestion.category] || [];
    let updatedList;
    if (currentList.includes(val)) {
      updatedList = currentList.filter(item => item !== val);
    } else {
      updatedList = [...currentList, val];
    }
    setAnswers({ ...answers, [activeQuestion.category]: updatedList });
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setAnswers({ ...answers, [activeQuestion.category]: inputValue });
    handleNext();
  };

  if (loading) {
    return (
      <div class="bg-neutral-950 text-white min-h-screen flex items-center justify-center">
        <div class="text-center">
          <div class="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p class="text-neutral-400 font-medium">Preparing your body profile quiz...</p>
        </div>
      </div>
    );
  }

  const progressPercentage = ((currentStep + 1) / questions.length) * 100;

  if (activeQuestion.type === 'custom_age') {
    return (
      <div className="min-h-screen w-full bg-[#151515] overflow-hidden flex flex-col items-center pt-16 md:pt-24 px-6 relative">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5A25]/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF5A25]/5 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Title Centered Top */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight mb-10 font-outfit uppercase leading-[1.1] text-center whitespace-pre-line z-20 relative">
          {activeQuestion.questionText}
        </h1>
        
        {/* Main Content Area */}
        <div className="max-w-3xl w-full flex flex-col md:flex-row items-center justify-center gap-4 md:gap-4 relative z-10 flex-grow">
          
          {/* Left Image - Fitness Model */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end items-end h-[350px] md:h-[550px] relative md:pr-4">
             <img 
               src={ageSelectionImg} 
               alt="Fitness Body" 
               className="w-full h-full object-contain object-bottom"
             />
             {/* Subtle gradient at bottom to blend feet smoothly */}
             <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#151515] to-transparent"></div>
          </div>
          
          {/* Right Content */}
          <div className="w-full md:w-1/2 max-w-sm pb-16">
            <h3 className="text-[#FF5A25] font-black text-base md:text-lg tracking-widest uppercase mb-6 text-center md:text-left">
              {activeQuestion.subText}
            </h3>
            
            <div className="space-y-4 mb-10">
              {activeQuestion.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => selectSingleOption(opt.value)}
                  className="w-full bg-[#2A2A2C] hover:bg-[#3A3A3C] transition-colors py-4 px-6 rounded-xl text-white font-bold text-lg text-left cursor-pointer shadow-lg"
                >
                  {opt.label}
                </button>
              ))}
            </div>
            
            <div className="text-xs text-neutral-400 leading-relaxed font-medium">
              <p className="mb-4">
                By continuing, you agree to our <a href="#" className="text-[#FF5A25] hover:underline font-bold">Terms of service</a> and acknowledge our <a href="#" className="text-[#FF5A25] hover:underline font-bold">Privacy policy</a> and <a href="#" className="text-[#FF5A25] hover:underline font-bold">Cookie policy</a>
              </p>
              <p className="text-[10px]">
                This site does not provide medical advice. Always consult a healthcare professional with any health concerns
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeQuestion.type === 'custom_gender') {
    return (
      <div className="min-h-screen w-full bg-[#111111] overflow-hidden flex flex-col items-center pt-16 md:pt-24 px-6 relative">
        {/* Title Centered Top */}
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-16 font-outfit text-center z-20 relative">
          {activeQuestion.questionText}
        </h1>
        
        {/* Main Content Area */}
        <div className="max-w-xl w-full flex flex-col gap-6 md:gap-8 relative z-10 flex-grow">
          {activeQuestion.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => selectSingleOption(opt.value)}
              className="w-full bg-[#1C1C1C] hover:bg-[#252525] transition-all rounded-3xl h-40 md:h-48 relative overflow-hidden flex items-center justify-between text-left cursor-pointer group border border-transparent hover:border-neutral-700 shadow-xl"
            >
              <span className="text-2xl md:text-3xl font-extrabold text-white ml-8 md:ml-12 z-20">{opt.label}</span>
              
              <div className="h-full w-1/2 absolute right-0 bottom-0 flex justify-end items-end">
                {/* Gradient to blend image left edge into the card */}
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#1C1C1C] group-hover:from-[#252525] to-transparent z-10 transition-colors"></div>
                {/* Gradient for bottom fade if needed */}
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1C1C1C] group-hover:from-[#252525] to-transparent z-10 transition-colors"></div>
                <img 
                  src={opt.image} 
                  alt={opt.label} 
                  className="h-[120%] w-full object-cover object-top -mt-8"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (activeQuestion.type === 'custom_body_type_male' || activeQuestion.type === 'custom_body_type_female') {
    return (
      <div className="min-h-screen w-full bg-[#111111] overflow-hidden flex flex-col items-center pt-16 md:pt-24 px-6 relative">
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-12 font-outfit text-center z-20 relative">
          {activeQuestion.questionText}
        </h1>
        
        <div className="max-w-2xl w-full grid grid-cols-2 gap-4 md:gap-6 relative z-10 flex-grow content-start">
          {activeQuestion.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => selectSingleOption(opt.value)}
              className="w-full bg-[#1C1C1C] hover:bg-[#252525] transition-all rounded-3xl overflow-hidden flex flex-col items-center justify-between text-center cursor-pointer group border border-transparent hover:border-neutral-700 shadow-xl"
            >
              <div className="w-full pt-8 px-4 flex-grow flex justify-center items-end relative h-44 md:h-56">
                 <img src={opt.image} alt={opt.label} className="h-[110%] w-full object-contain object-bottom transition-transform group-hover:scale-105" />
              </div>
              <div className="w-full bg-[#141414] py-4 mt-auto">
                <span className="text-xl md:text-2xl font-extrabold text-white">{opt.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (activeQuestion.type === 'custom_goal') {
    const getGoalImage = (val) => {
      const isFemale = answers.gender === 'female';
      if (val === 'lose_weight') return isFemale ? imgGAverage : imgAverage;
      if (val === 'gain_muscle') return isFemale ? imgGBig : imgBig;
      if (val === 'get_shredded') return isFemale ? imgGSlim : imgSlim;
      return imgAverage;
    };

    return (
      <div className="min-h-screen w-full bg-[#111111] overflow-hidden flex flex-col items-center pt-16 md:pt-24 px-6 relative">
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-16 font-outfit text-center z-20 relative">
          {activeQuestion.questionText}
        </h1>
        
        <div className="max-w-xl w-full flex flex-col gap-5 md:gap-6 relative z-10 flex-grow">
          {activeQuestion.options.map((opt) => {
            const isSelected = answers[activeQuestion.category] === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => selectSingleOption(opt.value)}
                className={`w-full transition-all rounded-3xl h-32 md:h-40 relative overflow-hidden flex items-center justify-between text-left cursor-pointer group shadow-xl ${
                  isSelected 
                    ? 'bg-[#252525] border-2 border-[#FF5A25]' 
                    : 'bg-[#1C1C1C] hover:bg-[#252525] border-2 border-transparent hover:border-neutral-700'
                }`}
              >
                <span className="text-xl md:text-3xl font-extrabold text-white ml-6 md:ml-10 z-20">{opt.label}</span>
                
                <div className="h-full w-1/2 absolute right-0 bottom-0 flex justify-end items-end">
                  <div className={`absolute inset-y-0 left-0 w-24 bg-gradient-to-r z-10 transition-colors ${isSelected ? 'from-[#252525]' : 'from-[#1C1C1C] group-hover:from-[#252525]'} to-transparent`}></div>
                  <div className={`absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t z-10 transition-colors ${isSelected ? 'from-[#252525]' : 'from-[#1C1C1C] group-hover:from-[#252525]'} to-transparent`}></div>
                  <img 
                    src={getGoalImage(opt.value)} 
                    alt={opt.label} 
                    className="h-full w-[90%] object-contain object-bottom"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (activeQuestion.type === 'custom_target_body') {
    let dynamicOptions = [];
    if (answers.goal === 'lose_weight') {
      dynamicOptions = [
        { value: 'slim_body', label: 'Slim body' },
        { value: 'slim_shredded', label: 'Slim, shredded body' }
      ];
    } else if (answers.goal === 'gain_muscle') {
      dynamicOptions = [
        { value: 'athlete', label: 'Athlete' },
        { value: 'hero', label: 'Hero' },
        { value: 'bodybuilder', label: 'Bodybuilder' }
      ];
    } else {
      dynamicOptions = [
        { value: 'beach_body', label: 'Beach body' },
        { value: 'workout_body', label: 'Workout body' },
        { value: 'cross_fit', label: 'Cross-fit body' }
      ];
    }

    const getTargetImage = (val) => {
      const isFemale = answers.gender === 'female';
      if (['slim_body', 'beach_body', 'workout_body'].includes(val)) return isFemale ? imgGSlim : imgSlim;
      if (['slim_shredded', 'cross_fit', 'athlete'].includes(val)) return isFemale ? imgGAverage : imgAverage;
      if (['hero'].includes(val)) return isFemale ? imgGBig : imgBig;
      if (['bodybuilder'].includes(val)) return isFemale ? imgGHeavy : imgHeavy;
      return isFemale ? imgGSlim : imgSlim;
    };

    return (
      <div className="min-h-screen w-full bg-[#111111] overflow-hidden flex flex-col items-center pt-16 md:pt-24 px-6 relative">
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-16 font-outfit text-center z-20 relative">
          {activeQuestion.questionText}
        </h1>
        
        <div className="max-w-xl w-full flex flex-col gap-5 md:gap-6 relative z-10 flex-grow">
          {dynamicOptions.map((opt) => {
            const isSelected = answers[activeQuestion.category] === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => selectSingleOption(opt.value)}
                className={`w-full transition-all rounded-3xl h-32 md:h-40 relative overflow-hidden flex items-center justify-between text-left cursor-pointer group shadow-xl ${
                  isSelected 
                    ? 'bg-[#252525] border-2 border-[#FF5A25]' 
                    : 'bg-[#1C1C1C] hover:bg-[#252525] border-2 border-transparent hover:border-neutral-700'
                }`}
              >
                <span className="text-xl md:text-3xl font-extrabold text-white ml-6 md:ml-10 z-20">{opt.label}</span>
                
                <div className="h-full w-1/2 absolute right-0 bottom-0 flex justify-end items-end">
                  <div className={`absolute inset-y-0 left-0 w-24 bg-gradient-to-r z-10 transition-colors ${isSelected ? 'from-[#252525]' : 'from-[#1C1C1C] group-hover:from-[#252525]'} to-transparent`}></div>
                  <div className={`absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t z-10 transition-colors ${isSelected ? 'from-[#252525]' : 'from-[#1C1C1C] group-hover:from-[#252525]'} to-transparent`}></div>
                  <img 
                    src={getTargetImage(opt.value)} 
                    alt={opt.label} 
                    className="h-full w-[90%] object-contain object-bottom"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div class="bg-neutral-950 text-white min-h-screen flex flex-col justify-between py-8 px-6 relative overflow-hidden">
      {/* Background glow elements */}
      <div class="absolute -top-40 -right-40 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header with back button & progress */}
      <div class="max-w-xl w-full mx-auto">
        <div class="flex items-center justify-between mb-6">
          <button 
            onClick={handleBack} 
            disabled={currentStep === 0}
            class={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${currentStep === 0 ? 'text-neutral-700 cursor-not-allowed' : 'text-neutral-400 hover:text-white'}`}
          >
            <ChevronLeft class="w-4 h-4" />
            BACK
          </button>
          <span class="text-xs font-bold text-brand-orange tracking-wider font-outfit uppercase">
            Step {currentStep + 1} of {questions.length}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div class="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden mb-12">
          <div 
            class="h-full bg-brand-orange rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Main Question Area */}
      <div class="max-w-xl w-full mx-auto flex-grow flex flex-col justify-center">
        <h2 class="font-outfit text-3xl md:text-4xl font-extrabold tracking-tight mb-8 text-left leading-tight">
          {activeQuestion.questionText}
        </h2>

        {/* Question Type: Single Choice */}
        {activeQuestion.type === 'single' && (
          <div class="space-y-4">
            {activeQuestion.options.map((opt) => {
              const isSelected = answers[activeQuestion.category] === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => selectSingleOption(opt.value)}
                  class={`w-full p-5 rounded-2xl border text-left flex items-center justify-between transition-all group ${
                    isSelected 
                      ? 'border-brand-orange bg-brand-orange/10 text-white' 
                      : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900'
                  }`}
                >
                  <div class="flex items-center gap-4">
                    {opt.icon && (
                      <div class={`p-2.5 rounded-xl transition-colors ${isSelected ? 'bg-brand-orange text-neutral-950' : 'bg-neutral-800 text-brand-orange group-hover:bg-neutral-700'}`}>
                        <IconHelper name={opt.icon} className="w-5 h-5" />
                      </div>
                    )}
                    <span class="font-bold text-base md:text-lg">{opt.label}</span>
                  </div>
                  <div class={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${isSelected ? 'border-brand-orange bg-brand-orange' : 'border-neutral-700 bg-transparent'}`}>
                    {isSelected && <div class="w-2 h-2 bg-neutral-950 rounded-full"></div>}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Question Type: Multiple Choice */}
        {activeQuestion.type === 'multiple' && (
          <div class="space-y-4">
            <div class="space-y-3">
              {activeQuestion.options.map((opt) => {
                const selectedList = answers[activeQuestion.category] || [];
                const isSelected = selectedList.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    onClick={() => selectMultipleOption(opt.value)}
                    class={`w-full p-5 rounded-2xl border text-left flex items-center justify-between transition-all group ${
                      isSelected 
                        ? 'border-brand-orange bg-brand-orange/10 text-white' 
                        : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900'
                    }`}
                  >
                    <div class="flex items-center gap-4">
                      {opt.icon && (
                        <div class={`p-2.5 rounded-xl transition-colors ${isSelected ? 'bg-brand-orange text-neutral-950' : 'bg-neutral-800 text-brand-orange group-hover:bg-neutral-700'}`}>
                          <IconHelper name={opt.icon} className="w-5 h-5" />
                        </div>
                      )}
                      <span class="font-bold text-base md:text-lg">{opt.label}</span>
                    </div>
                    <div class={`w-5 h-5 rounded border flex items-center justify-center transition-all ${isSelected ? 'border-brand-orange bg-brand-orange' : 'border-neutral-700 bg-transparent'}`}>
                      {isSelected && (
                        <svg class="w-3.5 h-3.5 text-neutral-950 stroke-[3.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            <button
              onClick={handleNext}
              disabled={!(answers[activeQuestion.category] && answers[activeQuestion.category].length > 0)}
              class="w-full py-4 mt-6 bg-brand-orange text-white font-black font-outfit rounded-2xl text-lg flex items-center justify-center gap-2 hover:bg-brand-orange-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              CONTINUE
              <ArrowRight class="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Question Type: Input Field */}
        {activeQuestion.type === 'input' && (
          <form onSubmit={handleInputSubmit} class="space-y-6">
            <div class="relative">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={activeQuestion.placeholder}
                required
                class="w-full bg-neutral-900/60 border border-neutral-800 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange rounded-2xl p-6 text-2xl font-bold font-outfit text-white placeholder-neutral-700 outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={!inputValue.trim()}
              class="w-full py-4 bg-brand-orange text-white font-black font-outfit rounded-2xl text-lg flex items-center justify-center gap-2 hover:bg-brand-orange-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              CONTINUE
              <ArrowRight class="w-5 h-5" />
            </button>
          </form>
        )}
      </div>

      {/* Footer Branding */}
      <div class="max-w-xl w-full mx-auto mt-8 text-center">
        <p class="text-xs text-neutral-500 font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5">
          <Shield class="w-3.5 h-3.5 text-brand-orange" /> 100% Private & HIPAA Compliant
        </p>
      </div>
    </div>

  );
}

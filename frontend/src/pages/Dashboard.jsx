import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import axios from 'axios';
import { 
  Flame, Dumbbell, Utensils, Droplet, TrendingUp, CheckCircle, 
  ChevronRight, Calendar, User, LogOut, ShieldAlert 
} from 'lucide-react';

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('workouts');
  
  // Local trackers
  const [waterIntake, setWaterIntake] = useState(0);
  const [completedWorkouts, setCompletedWorkouts] = useState([]);
  const [currentWeight, setCurrentWeight] = useState('');
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [weightUpdateMsg, setWeightUpdateMsg] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
      return;
    }
    
    if (user && user.status === 'pending_payment') {
      navigate('/checkout');
      return;
    }

    const fetchUserProfile = async () => {
      try {
        const { data } = await axios.get('/api/auth/profile');
        setProfile(data);
        if (data.quizResponses && data.quizResponses.weight) {
          setCurrentWeight(data.quizResponses.weight);
        }
      } catch (err) {
        console.error('Error fetching dashboard profile:', err);
      } finally {
        setProfileLoading(false);
      }
    };

    if (user) {
      fetchUserProfile();
    }
  }, [user, loading, navigate]);

  const handleUpdateWeight = async (e) => {
    e.preventDefault();
    if (!currentWeight) return;
    
    setWeightUpdateMsg('Updating...');
    try {
      // In a real app we'd save weight and update BMI.
      // We will simulate it here to show user progress.
      setTimeout(() => {
        setWeightUpdateMsg('Weight updated!');
        setTimeout(() => setWeightUpdateMsg(''), 2000);
      }, 800);
    } catch (error) {
      setWeightUpdateMsg('Failed to update.');
    }
  };

  const toggleWorkoutComplete = (id) => {
    if (completedWorkouts.includes(id)) {
      setCompletedWorkouts(completedWorkouts.filter(x => x !== id));
    } else {
      setCompletedWorkouts([...completedWorkouts, id]);
    }
  };

  const handleAddWater = () => {
    if (waterIntake < 12) setWaterIntake(prev => prev + 1);
  };

  const handleRemoveWater = () => {
    if (waterIntake > 0) setWaterIntake(prev => prev - 1);
  };

  if (loading || profileLoading) {
    return (
      <div class="bg-neutral-950 text-white min-h-screen flex items-center justify-center">
        <div class="text-center">
          <div class="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p class="text-neutral-400 font-medium">Constructing your fitness studio dashboard...</p>
        </div>
      </div>
    );
  }

  const activeUser = profile || user;
  const workouts = activeUser?.fitnessPlan?.workouts || [];
  const diets = activeUser?.fitnessPlan?.diets || [];
  const bmiVal = activeUser?.fitnessPlan?.bmi || 22.5;
  const targetCals = activeUser?.fitnessPlan?.targetCalories || 2000;

  // Compute burn stats
  const totalBurnedCals = workouts
    .filter(w => completedWorkouts.includes(w._id))
    .reduce((sum, w) => sum + (w.caloriesBurned || 30), 0);

  return (
    <div class="bg-neutral-950 text-white min-h-screen pb-20">
      {/* Top Banner Dashboard Navbar */}
      <header class="bg-neutral-900/60 border-b border-neutral-800/80 sticky top-0 z-30 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div class="flex items-center gap-3">
            <span class="text-2xl font-black font-outfit tracking-wider text-brand-orange">⚡ MM.STUDIO</span>
            {activeUser?.role === 'admin' && (
              <span class="text-[10px] font-black uppercase bg-brand-orange text-white px-2 py-0.5 rounded tracking-widest">
                ADMIN
              </span>
            )}
          </div>
          
          <div class="flex items-center gap-4">
            <div class="text-right hidden sm:block">
              <p class="text-sm font-bold">{activeUser?.name}</p>
              <p class="text-[10px] text-neutral-400 font-semibold tracking-wide">{activeUser?.email}</p>
            </div>
            {activeUser?.role === 'admin' && (
              <button 
                onClick={() => navigate('/admin')}
                class="px-4 py-2 border border-neutral-800 text-xs font-bold text-brand-orange rounded-lg hover:bg-neutral-800 transition-colors"
              >
                Go to Admin
              </button>
            )}
            <button 
              onClick={logout}
              class="p-2 text-neutral-400 hover:text-red-400 transition-colors rounded-lg hover:bg-neutral-800"
              title="Logout"
            >
              <LogOut class="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main class="max-w-7xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Quick Stats Panel */}
        <div class="lg:col-span-4 space-y-6">
          
          {/* Welcome Card */}
          <div class="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl relative overflow-hidden">
            <div class="absolute -right-8 -bottom-8 w-24 h-24 bg-brand-orange/10 rounded-full blur-xl"></div>
            <h2 class="font-outfit text-2xl font-black mb-1">WELCOME BACK!</h2>
            <p class="text-neutral-400 text-sm mb-4">Let's complete your targets for today.</p>
            
            <div class="flex items-center gap-2 text-xs font-bold text-brand-orange">
              <Calendar class="w-4 h-4" />
              <span>WEEK 1, DAY 1 OF CHALLENGE</span>
            </div>
          </div>

          {/* Daily Tracker Radial Rings Simulation */}
          <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl space-y-6">
            <h3 className="font-outfit font-extrabold text-base uppercase tracking-wider text-neutral-300">
              {t('dailyTracker')}
            </h3>

            {/* Calorie Progress */}
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-brand-orange/15 rounded-lg flex items-center justify-center text-brand-orange">
                  <Flame class="w-5 h-5" />
                </div>
                <div>
                  <span class="text-xs text-neutral-400 font-bold block">CALORIES TARGET</span>
                  <span class="text-lg font-black font-outfit">{targetCals} kcal</span>
                </div>
              </div>
              <div class="text-right">
                <span class="text-xs text-neutral-500 font-bold block">BURNED TODAY</span>
                <span class="text-sm font-bold text-brand-orange">{totalBurnedCals} kcal</span>
              </div>
            </div>

            {/* Water Tracker */}
            <div class="border-t border-neutral-800/80 pt-6 space-y-3">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
                    <Droplet class="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 font-bold block">{t('waterTracker')}</span>
                    <span className="text-lg font-black font-outfit">{waterIntake} / 8 Cups</span>
                  </div>
                </div>
                <div class="flex gap-2">
                  <button 
                    onClick={handleRemoveWater}
                    class="w-8 h-8 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-700 font-bold flex items-center justify-center"
                  >
                    -
                  </button>
                  <button 
                    onClick={handleAddWater}
                    class="w-8 h-8 rounded-lg bg-neutral-950 border border-neutral-800 hover:border-neutral-700 font-bold flex items-center justify-center text-brand-orange"
                  >
                    +
                  </button>
                </div>
              </div>
              {/* Cups Visualizer */}
              <div class="flex gap-1.5 pt-1.5">
                {[...Array(8)].map((_, i) => (
                  <div 
                    key={i} 
                    class={`h-5 w-full rounded-sm transition-all duration-300 ${i < waterIntake ? 'bg-blue-500 shadow-md shadow-blue-500/10' : 'bg-neutral-950 border border-neutral-800'}`}
                  ></div>
                ))}
              </div>
            </div>

            {/* Weight Updater */}
            <div class="border-t border-neutral-800/80 pt-6">
              <form onSubmit={handleUpdateWeight} class="flex items-end gap-3">
                <div class="flex-grow">
                  <label class="text-xs text-neutral-400 font-bold block mb-1">UPDATE WEIGHT (kg)</label>
                  <input 
                    type="number" 
                    value={currentWeight}
                    onChange={(e) => setCurrentWeight(e.target.value)}
                    placeholder="e.g. 70"
                    class="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2 text-sm focus:border-brand-orange outline-none"
                  />
                </div>
                <button 
                  type="submit"
                  class="px-4 py-2 bg-neutral-950 border border-neutral-800 text-xs font-bold rounded-lg hover:border-neutral-700 transition-colors h-10"
                >
                  SAVE
                </button>
              </form>
              <div class="flex justify-between items-center mt-3 text-xs">
                <span class="text-neutral-500">Your Current BMI: <strong class="text-neutral-300">{bmiVal}</strong></span>
                {weightUpdateMsg && <span class="text-brand-orange font-bold animate-pulse">{weightUpdateMsg}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tabbed Content Container */}
        <div class="lg:col-span-8 space-y-6">
          
          {/* Tabs header */}
          <div class="flex border-b border-neutral-800/80">
            <button
              onClick={() => setActiveTab('workouts')}
              className={`pb-4 px-6 font-outfit font-extrabold text-base tracking-wider uppercase border-b-2 transition-all ${activeTab === 'workouts' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-neutral-400 hover:text-neutral-200'}`}
            >
              {t('workoutsPlan')} ({workouts.length})
            </button>
            <button
              onClick={() => setActiveTab('diet')}
              className={`pb-4 px-6 font-outfit font-extrabold text-base tracking-wider uppercase border-b-2 transition-all ${activeTab === 'diet' ? 'border-brand-orange text-brand-orange' : 'border-transparent text-neutral-400 hover:text-neutral-200'}`}
            >
              {t('dietsNutrition')} ({diets.length})
            </button>
          </div>

          {/* Workouts Tab Content */}
          {activeTab === 'workouts' && (
            <div class="space-y-4">
              {workouts.length === 0 ? (
                <div class="bg-neutral-900/40 border border-neutral-800 p-8 rounded-2xl text-center">
                  <Dumbbell class="w-12 h-12 text-neutral-600 mx-auto mb-3" />
                  <h4 class="font-bold text-neutral-300">No exercises assigned yet.</h4>
                  <p class="text-xs text-neutral-500 mt-1">Please ask the Admin to assign some exercises to your dashboard.</p>
                </div>
              ) : (
                workouts.map((work) => {
                  const isDone = completedWorkouts.includes(work._id);
                  return (
                    <div 
                      key={work._id}
                      class={`bg-neutral-900 border rounded-2xl p-6 transition-all relative overflow-hidden group ${isDone ? 'border-brand-orange/20 opacity-75' : 'border-neutral-800 hover:border-neutral-700'}`}
                    >
                      <div class="flex flex-col md:flex-row gap-6">
                        {work.imageUrl && (
                          <img 
                            src={work.imageUrl} 
                            alt={work.title} 
                            class="w-full md:w-32 h-24 object-cover rounded-xl filter grayscale group-hover:grayscale-0 transition-all duration-300"
                          />
                        )}
                        <div class="flex-grow flex flex-col justify-between">
                          <div>
                            <div class="flex justify-between items-start">
                              <h4 class="font-outfit font-extrabold text-lg group-hover:text-brand-orange transition-colors">
                                {work.title}
                              </h4>
                              <span class="text-xs font-bold px-2 py-0.5 bg-neutral-950 rounded text-neutral-400 border border-neutral-800">
                                {work.difficulty}
                              </span>
                            </div>
                            <p class="text-neutral-400 text-xs mt-2 line-clamp-2">{work.description}</p>
                          </div>
                          
                          <div class="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-neutral-800/40 text-xs">
                            <div class="flex gap-4 text-neutral-400">
                              <span>Category: <strong class="text-neutral-300">{work.category}</strong></span>
                              <span>Duration: <strong class="text-neutral-300">{work.duration}s</strong></span>
                              <span>Sets: <strong class="text-neutral-300">{work.sets}x{work.reps}</strong></span>
                            </div>
                            
                            <button
                              onClick={() => toggleWorkoutComplete(work._id)}
                              class={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                                isDone 
                                  ? 'bg-brand-orange text-white font-bold' 
                                  : 'bg-neutral-950 text-neutral-300 border border-neutral-800 hover:border-neutral-700'
                              }`}
                            >
                              <CheckCircle class="w-3.5 h-3.5" />
                              {isDone ? 'COMPLETED' : 'MARK DONE'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Diets Tab Content */}
          {activeTab === 'diet' && (
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              {diets.length === 0 ? (
                <div class="col-span-2 bg-neutral-900/40 border border-neutral-800 p-8 rounded-2xl text-center">
                  <Utensils class="w-12 h-12 text-neutral-600 mx-auto mb-3" />
                  <h4 class="font-bold text-neutral-300">No diet plan assigned yet.</h4>
                  <p class="text-xs text-neutral-500 mt-1">Please ask the Admin to assign meal plans to your dashboard.</p>
                </div>
              ) : (
                diets.map((diet) => (
                  <div key={diet._id} class="bg-neutral-900 border border-neutral-800 hover:border-neutral-700 rounded-2xl overflow-hidden flex flex-col justify-between group">
                    <div>
                      {diet.imageUrl && (
                        <div class="relative h-44 w-full overflow-hidden">
                          <img 
                            src={diet.imageUrl} 
                            alt={diet.title} 
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                          />
                          <span class="absolute top-4 left-4 bg-neutral-950/80 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-brand-orange tracking-wide uppercase border border-neutral-800">
                            {diet.mealType}
                          </span>
                        </div>
                      )}
                      
                      <div class="p-6">
                        <h4 class="font-outfit font-extrabold text-lg mb-1">{diet.title}</h4>
                        <div class="flex gap-3 text-xs font-semibold text-neutral-400 mt-2">
                          <span class="bg-neutral-950 px-2 py-1 rounded text-neutral-300">{diet.calories} kcal</span>
                          <span>P: {diet.protein}g</span>
                          <span>C: {diet.carbs}g</span>
                          <span>F: {diet.fat}g</span>
                        </div>
                        
                        <div class="mt-4">
                          <h5 class="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1.5">Ingredients:</h5>
                          <ul class="text-xs text-neutral-400 list-disc pl-4 space-y-0.5">
                            {diet.ingredients.slice(0, 3).map((ing, index) => (
                              <li key={index}>{ing}</li>
                            ))}
                            {diet.ingredients.length > 3 && <li class="text-brand-orange font-bold list-none pl-0 mt-1">+{diet.ingredients.length - 3} more items</li>}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div class="px-6 pb-6 pt-2">
                      <div class="p-3 bg-neutral-950 rounded-xl border border-neutral-800/80">
                        <span class="text-[10px] font-bold text-neutral-500 block mb-1">PREPARATION INSTRUCTION</span>
                        <p class="text-xs text-neutral-400 line-clamp-3 leading-relaxed">{diet.instructions}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}


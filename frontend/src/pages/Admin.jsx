import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  Users, Dumbbell, Utensils, HelpCircle, Edit, Trash2, 
  Plus, Check, X, ShieldAlert, ArrowLeft, Eye,
  AlignLeft, AlignCenter, AlignRight, FileText, ChevronUp, ChevronDown
} from 'lucide-react';

export default function Admin() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('users');

  // Database Data States
  const [usersList, setUsersList] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [diets, setDiets] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);

  // Loading and Error States
  const [dataLoading, setDataLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Modals / CRUD states
  const [showWorkoutModal, setShowWorkoutModal] = useState(false);
  const [showDietModal, setShowDietModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);

  // Edit / Form states
  const [editId, setEditId] = useState(null);
  const [workoutForm, setWorkoutForm] = useState({
    title: '', category: 'Chest', difficulty: 'Beginner', duration: 45, sets: 3, reps: '10-12', description: '', imageUrl: '', caloriesBurned: 30
  });
  const [dietForm, setDietForm] = useState({
    title: '', mealType: 'Breakfast', calories: 300, protein: 20, carbs: 30, fat: 10, ingredients: '', instructions: '', imageUrl: ''
  });
  const [quizForm, setQuizForm] = useState({
    step: 1, questionText: '', type: 'single', category: 'custom', options: [{ value: '', label: '', icon: 'Dumbbell' }]
  });

  // Assign plans state
  const [selectedUser, setSelectedUser] = useState(null);
  const [assignWorkouts, setAssignWorkouts] = useState([]);
  const [assignDiets, setAssignDiets] = useState([]);

  // Support Requests State
  const [supportRequests, setSupportRequests] = useState([]);
  const [selectedSupportCategory, setSelectedSupportCategory] = useState('All Requests');
  
  const supportCategories = [
    'All Requests',
    'Product and pricing questions',
    'Refund requests',
    'Cancel subscription',
    'Account login and profile settings',
    'Payment options or issues with making a payment',
    'Workout plan and training-related questions',
    'Meal plan and nutrition questions',
    'Installation or usage issues',
    'Feedback about the program',
  ];

  // CMS Settings state
  const [heroForm, setHeroForm] = useState({
    description: "MadMuscles is an app that makes regular workouts accessible, effective and joyful",
    buttonText: "Choose a Program",
    buttonLink: "/quiz",
    imageUrl: ""
  });

  useEffect(() => {
    const saved = localStorage.getItem('heroSettings');
    if (saved) {
      setHeroForm(JSON.parse(saved));
    }
  }, []);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem('heroSettings', JSON.stringify(heroForm));
      alert('Homepage settings saved successfully!');
    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        alert('Image is too large to save in local storage. Please upload a smaller image.');
      } else {
        alert('Error saving settings.');
      }
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File is too large! Please select an image under 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setHeroForm({ ...heroForm, imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Policy CMS state
  const editorRef = useRef(null);
  const [selectedPolicy, setSelectedPolicy] = useState('reviewPolicy');
  const [initialPolicyHtml, setInitialPolicyHtml] = useState(() => {
    return localStorage.getItem('reviewPolicyHtml') || '';
  });
  const [pageWidth, setPageWidth] = useState(() => {
    return localStorage.getItem('reviewPolicyWidth') || '80';
  });

  useEffect(() => {
    if (activeTab === 'policy_cms') {
      const savedHtml = localStorage.getItem(`${selectedPolicy}Html`) || '';
      const savedWidth = localStorage.getItem(`${selectedPolicy}Width`) || '80';
      setInitialPolicyHtml(savedHtml);
      setPageWidth(savedWidth);
      if (editorRef.current) {
        editorRef.current.innerHTML = savedHtml;
      }
    }
  }, [selectedPolicy, activeTab]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('supportRequests') || '[]');
    setSupportRequests(saved);
  }, [activeTab]);

  const handlePolicySubmit = (e) => {
    e.preventDefault();
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      localStorage.setItem(`${selectedPolicy}Html`, html);
      localStorage.setItem(`${selectedPolicy}Width`, pageWidth);
      setInitialPolicyHtml(html);
      alert(`${selectedPolicy === 'reviewPolicy' ? 'Review Policy' : 'Cookie Policy'} saved successfully!`);
    }
  };

  const execCmd = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const applyListStyle = (style, isOrdered) => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;
    
    let node = selection.anchorNode;
    let listNode = null;
    const targetTag = isOrdered ? 'OL' : 'UL';
    
    while (node && node.contentEditable !== "true") {
      if (node.nodeName === 'UL' || node.nodeName === 'OL') {
        listNode = node;
        break;
      }
      node = node.parentNode;
    }

    if (listNode) {
      if (listNode.nodeName !== targetTag) {
        document.execCommand(isOrdered ? 'insertOrderedList' : 'insertUnorderedList');
        node = window.getSelection().anchorNode;
        listNode = null;
        while (node && node.contentEditable !== "true") {
          if (node.nodeName === targetTag) {
            listNode = node;
            break;
          }
          node = node.parentNode;
        }
      }
      if (listNode) listNode.style.listStyleType = style;
    } else {
      document.execCommand(isOrdered ? 'insertOrderedList' : 'insertUnorderedList');
      node = window.getSelection().anchorNode;
      while (node && node.contentEditable !== "true") {
        if (node.nodeName === targetTag) {
          node.style.listStyleType = style;
          break;
        }
        node = node.parentNode;
      }
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setDataLoading(true);
    try {
      const [uRes, exRes, dtRes, qzRes] = await Promise.all([
        axios.get('/api/auth/users'),
        axios.get('/api/workouts'),
        axios.get('/api/diets'),
        axios.get('/api/quiz')
      ]);
      setUsersList(uRes.data);
      setExercises(exRes.data);
      setDiets(dtRes.data);
      setQuizQuestions(qzRes.data);
    } catch (err) {
      console.error('Error fetching admin workspace data:', err);
      setErrorMsg('Failed to load database records.');
    } finally {
      setDataLoading(false);
    }
  };

  // Workout CRUD Actions
  const handleWorkoutSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`/api/workouts/${editId}`, workoutForm);
      } else {
        await axios.post('/api/workouts', workoutForm);
      }
      setShowWorkoutModal(false);
      resetWorkoutForm();
      fetchAdminData();
    } catch (err) {
      alert('Error saving exercise.');
    }
  };

  const handleEditWorkout = (work) => {
    setEditId(work._id);
    setWorkoutForm({
      title: work.title,
      category: work.category,
      difficulty: work.difficulty,
      duration: work.duration,
      sets: work.sets,
      reps: work.reps,
      description: work.description,
      imageUrl: work.imageUrl,
      caloriesBurned: work.caloriesBurned
    });
    setShowWorkoutModal(true);
  };

  const handleDeleteWorkout = async (id) => {
    if (!confirm('Are you sure you want to delete this exercise?')) return;
    try {
      await axios.delete(`/api/workouts/${id}`);
      fetchAdminData();
    } catch (err) {
      alert('Error deleting exercise.');
    }
  };

  const resetWorkoutForm = () => {
    setEditId(null);
    setWorkoutForm({
      title: '', category: 'Chest', difficulty: 'Beginner', duration: 45, sets: 3, reps: '10-12', description: '', imageUrl: '', caloriesBurned: 30
    });
  };

  // Diet CRUD Actions
  const handleDietSubmit = async (e) => {
    e.preventDefault();
    const formattedIngredients = typeof dietForm.ingredients === 'string'
      ? dietForm.ingredients.split('\n').filter(i => i.trim() !== '')
      : dietForm.ingredients;

    const payload = { ...dietForm, ingredients: formattedIngredients };
    
    try {
      if (editId) {
        await axios.put(`/api/diets/${editId}`, payload);
      } else {
        await axios.post('/api/diets', payload);
      }
      setShowDietModal(false);
      resetDietForm();
      fetchAdminData();
    } catch (err) {
      alert('Error saving diet plan.');
    }
  };

  const handleEditDiet = (d) => {
    setEditId(d._id);
    setDietForm({
      title: d.title,
      mealType: d.mealType,
      calories: d.calories,
      protein: d.protein,
      carbs: d.carbs,
      fat: d.fat,
      ingredients: d.ingredients.join('\n'),
      instructions: d.instructions,
      imageUrl: d.imageUrl
    });
    setShowDietModal(true);
  };

  const handleDeleteDiet = async (id) => {
    if (!confirm('Are you sure you want to delete this meal plan?')) return;
    try {
      await axios.delete(`/api/diets/${id}`);
      fetchAdminData();
    } catch (err) {
      alert('Error deleting meal plan.');
    }
  };

  const resetDietForm = () => {
    setEditId(null);
    setDietForm({
      title: '', mealType: 'Breakfast', calories: 300, protein: 20, carbs: 30, fat: 10, ingredients: '', instructions: '', imageUrl: ''
    });
  };

  // Assign Plans Actions
  const openAssignModal = (usr) => {
    setSelectedUser(usr);
    setAssignWorkouts(usr.fitnessPlan?.workouts || []);
    setAssignDiets(usr.fitnessPlan?.diets || []);
    setShowAssignModal(true);
  };

  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    try {
      await Promise.all([
        axios.post('/api/workouts/assign', { userId: selectedUser._id, workoutIds: assignWorkouts }),
        axios.post('/api/diets/assign', { userId: selectedUser._id, dietIds: assignDiets })
      ]);
      setShowAssignModal(false);
      fetchAdminData();
    } catch (err) {
      alert('Error assigning plans to user.');
    }
  };

  // Quiz Questions CRUD Actions
  const handleQuizSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`/api/quiz/${editId}`, quizForm);
      } else {
        await axios.post('/api/quiz', quizForm);
      }
      setShowQuizModal(false);
      resetQuizForm();
      fetchAdminData();
    } catch (err) {
      alert('Error saving quiz question.');
    }
  };

  const handleEditQuiz = (q) => {
    setEditId(q._id);
    setQuizForm({
      step: q.step,
      questionText: q.questionText,
      type: q.type,
      category: q.category,
      options: q.options || [{ value: '', label: '', icon: 'Dumbbell' }],
      placeholder: q.placeholder || ''
    });
    setShowQuizModal(true);
  };

  const handleDeleteQuiz = async (id) => {
    if (!confirm('Delete this quiz question step?')) return;
    try {
      await axios.delete(`/api/quiz/${id}`);
      fetchAdminData();
    } catch (err) {
      alert('Error deleting quiz step.');
    }
  };

  const resetQuizForm = () => {
    setEditId(null);
    setQuizForm({
      step: quizQuestions.length + 1,
      questionText: '',
      type: 'single',
      category: 'custom',
      options: [{ value: '', label: '', icon: 'Dumbbell' }]
    });
  };

  if (loading || dataLoading) {
    return (
      <div class="bg-neutral-950 text-white min-h-screen flex items-center justify-center">
        <div class="text-center">
          <div class="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p class="text-neutral-400 font-medium">Securing and fetching administration logs...</p>
        </div>
      </div>
    );
  }

  return (
    <div class="bg-neutral-950 text-white min-h-screen flex">
      {/* Sidebar navigation */}
      <aside class="w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col justify-between shrink-0">
        <div>
          <div class="p-6 border-b border-neutral-800/80 flex items-center gap-2">
            <span class="text-2xl font-black font-outfit text-brand-orange tracking-wider">MM.ADMIN</span>
          </div>
          
          <nav class="p-4 space-y-1">
            <button
              onClick={() => setActiveTab('users')}
              class={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${activeTab === 'users' ? 'bg-brand-orange text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'}`}
            >
              <Users class="w-4 h-4" /> Users Management
            </button>
            
            <button
              onClick={() => setActiveTab('workouts')}
              class={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${activeTab === 'workouts' ? 'bg-brand-orange text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'}`}
            >
              <Dumbbell class="w-4 h-4" /> Exercises DB
            </button>
            
            <button
              onClick={() => setActiveTab('diets')}
              class={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${activeTab === 'diets' ? 'bg-brand-orange text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'}`}
            >
              <Utensils class="w-4 h-4" /> Diet Meal DB
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              class={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${activeTab === 'quiz' ? 'bg-brand-orange text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'}`}
            >
              <HelpCircle class="w-4 h-4" /> Quiz Questions
            </button>

            <button
              onClick={() => setActiveTab('cms')}
              class={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${activeTab === 'cms' ? 'bg-brand-orange text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'}`}
            >
              <Edit class="w-4 h-4" /> Homepage CMS
            </button>
            <button
              onClick={() => setActiveTab('policy_cms')}
              class={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${activeTab === 'policy_cms' ? 'bg-brand-orange text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'}`}
            >
              <FileText class="w-4 h-4" /> Policy Pages CMS
            </button>
            <button
              onClick={() => setActiveTab('support_requests')}
              class={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${activeTab === 'support_requests' ? 'bg-brand-orange text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'}`}
            >
              <div class="flex items-center gap-3">
                <HelpCircle class="w-4 h-4" /> Support Requests
              </div>
              {supportRequests.length > 0 && (
                <span class="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full shadow-lg border border-red-400/20">
                  {supportRequests.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div class="p-4 border-t border-neutral-800/80">
          <button 
            onClick={() => navigate('/dashboard')}
            class="w-full flex items-center justify-center gap-2 py-2.5 bg-neutral-950 border border-neutral-800 text-xs font-bold rounded-lg hover:border-neutral-700 transition-colors"
          >
            <ArrowLeft class="w-3.5 h-3.5" /> Back to Dashboard
          </button>
        </div>
      </aside>

      {/* Main Workspace content */}
      <main class="flex-grow p-8 overflow-y-auto max-w-7xl">
        <div class="flex justify-between items-center mb-8 border-b border-neutral-800 pb-4">
          <div>
            <h1 class="font-outfit text-3xl font-black uppercase">
              {activeTab === 'users' && 'Users Directory'}
              {activeTab === 'workouts' && 'Workouts Repository'}
              {activeTab === 'diets' && 'Diet Recipe Index'}
              {activeTab === 'quiz' && 'Interactive Onboarding Quiz Settings'}
              {activeTab === 'cms' && 'Homepage Content Manager'}
              {activeTab === 'policy_cms' && 'Review Policy Builder'}
              {activeTab === 'support_requests' && 'Support Tickets'}
            </h1>
            <p class="text-neutral-400 text-xs mt-1">Manage database objects and sync changes live.</p>
          </div>

          <div>
            {activeTab === 'workouts' && (
              <button 
                onClick={() => { resetWorkoutForm(); setShowWorkoutModal(true); }}
                class="px-4 py-2 bg-brand-orange text-white font-bold text-xs rounded-lg flex items-center gap-2 hover:bg-brand-orange-hover transition-colors"
              >
                <Plus class="w-4 h-4" /> ADD NEW EXERCISE
              </button>
            )}
            {activeTab === 'diets' && (
              <button 
                onClick={() => { resetDietForm(); setShowDietModal(true); }}
                class="px-4 py-2 bg-brand-orange text-white font-bold text-xs rounded-lg flex items-center gap-2 hover:bg-brand-orange-hover transition-colors"
              >
                <Plus class="w-4 h-4" /> ADD NEW DIET
              </button>
            )}
            {activeTab === 'quiz' && (
              <button 
                onClick={() => { resetQuizForm(); setShowQuizModal(true); }}
                class="px-4 py-2 bg-brand-orange text-white font-bold text-xs rounded-lg flex items-center gap-2 hover:bg-brand-orange-hover transition-colors"
              >
                <Plus class="w-4 h-4" /> ADD QUIZ STEP
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Tab Views */}

        {/* Tab 1: Users */}
        {activeTab === 'users' && (
          <div class="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-neutral-800 bg-neutral-950 text-xs font-bold text-neutral-400 uppercase">
                    <th class="p-4">Name</th>
                    <th class="p-4">Email</th>
                    <th class="p-4">Role</th>
                    <th class="p-4">Status</th>
                    <th class="p-4">BMI & Calories</th>
                    <th class="p-4">Assigned Workouts/Meals</th>
                    <th class="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-neutral-800 text-sm">
                  {usersList.map((usr) => (
                    <tr key={usr._id} class="hover:bg-neutral-800/10">
                      <td class="p-4 font-bold">{usr.name}</td>
                      <td class="p-4 text-neutral-400">{usr.email}</td>
                      <td class="p-4">
                        <span class={`px-2 py-0.5 rounded text-[10px] font-bold ${usr.role === 'admin' ? 'bg-brand-orange/15 text-brand-orange' : 'bg-neutral-950 text-neutral-400'}`}>
                          {usr.role.toUpperCase()}
                        </span>
                      </td>
                      <td class="p-4">
                        <span class={`px-2 py-0.5 rounded text-[10px] font-bold ${usr.status === 'active' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-yellow-500/15 text-yellow-500'}`}>
                          {usr.status.toUpperCase().replace('_', ' ')}
                        </span>
                      </td>
                      <td class="p-4 text-neutral-400 text-xs">
                        BMI: <strong class="text-neutral-200">{usr.fitnessPlan?.bmi || 'N/A'}</strong><br/>
                        Calories: <strong class="text-neutral-200">{usr.fitnessPlan?.targetCalories || 'N/A'}</strong>
                      </td>
                      <td class="p-4 text-neutral-400 text-xs">
                        Workouts: <strong class="text-neutral-200">{(usr.fitnessPlan?.workouts || []).length}</strong><br/>
                        Meals: <strong class="text-neutral-200">{(usr.fitnessPlan?.diets || []).length}</strong>
                      </td>
                      <td class="p-4 text-right">
                        <button
                          onClick={() => openAssignModal(usr)}
                          class="px-3 py-1.5 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-xs font-bold rounded-lg text-brand-orange transition-colors"
                        >
                          Assign Plans
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Workouts */}
        {activeTab === 'workouts' && (
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((work) => (
              <div key={work._id} class="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col justify-between group">
                <div>
                  {work.imageUrl && (
                    <div class="h-40 w-full overflow-hidden relative">
                      <img src={work.imageUrl} alt={work.title} class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" />
                      <span class="absolute top-3 left-3 bg-neutral-950 px-2 py-0.5 rounded text-[10px] font-bold border border-neutral-800">
                        {work.difficulty}
                      </span>
                    </div>
                  )}
                  <div class="p-5">
                    <h3 class="font-outfit font-extrabold text-base mb-1">{work.title}</h3>
                    <span class="text-xs text-brand-orange font-bold">{work.category}</span>
                    <p class="text-neutral-400 text-xs mt-3 line-clamp-3 leading-relaxed">{work.description}</p>
                  </div>
                </div>

                <div class="p-5 border-t border-neutral-800/80 bg-neutral-950/40 flex justify-between items-center">
                  <div class="text-[10px] text-neutral-400 font-semibold space-y-0.5">
                    <p>Sets/Reps: <strong class="text-neutral-200">{work.sets}x{work.reps}</strong></p>
                    <p>Dur/Cals: <strong class="text-neutral-200">{work.duration}s ({work.caloriesBurned} kcal)</strong></p>
                  </div>
                  
                  <div class="flex gap-2">
                    <button 
                      onClick={() => handleEditWorkout(work)}
                      class="p-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-neutral-300 transition-colors"
                      title="Edit"
                    >
                      <Edit class="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteWorkout(work._id)}
                      class="p-2 bg-neutral-950 hover:bg-red-500/10 border border-neutral-800 hover:border-red-500/20 rounded-lg text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Diets */}
        {activeTab === 'diets' && (
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {diets.map((d) => (
              <div key={d._id} class="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden flex flex-col justify-between group">
                <div>
                  {d.imageUrl && (
                    <div class="h-40 w-full overflow-hidden relative">
                      <img src={d.imageUrl} alt={d.title} class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" />
                      <span class="absolute top-3 left-3 bg-neutral-950 px-2 py-0.5 rounded text-[10px] font-bold border border-neutral-800">
                        {d.mealType}
                      </span>
                    </div>
                  )}
                  <div class="p-5">
                    <h3 class="font-outfit font-extrabold text-base mb-1">{d.title}</h3>
                    <span class="text-xs text-brand-orange font-bold">{d.calories} kcal</span>
                    <p class="text-neutral-400 text-xs mt-3 line-clamp-3 leading-relaxed">{d.instructions}</p>
                  </div>
                </div>

                <div class="p-5 border-t border-neutral-800/80 bg-neutral-950/40 flex justify-between items-center">
                  <div class="text-[10px] text-neutral-400 font-semibold space-y-0.5">
                    <p>Macros: <strong class="text-neutral-200">P:{d.protein}g / C:{d.carbs}g / F:{d.fat}g</strong></p>
                  </div>
                  
                  <div class="flex gap-2">
                    <button 
                      onClick={() => handleEditDiet(d)}
                      class="p-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-neutral-300 transition-colors"
                      title="Edit"
                    >
                      <Edit class="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteDiet(d._id)}
                      class="p-2 bg-neutral-950 hover:bg-red-500/10 border border-neutral-800 hover:border-red-500/20 rounded-lg text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Quiz Questions */}
        {activeTab === 'quiz' && (
          <div class="space-y-4">
            {quizQuestions.map((q) => (
              <div key={q._id} class="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl hover:border-neutral-700 transition-all flex flex-col md:flex-row justify-between gap-6">
                <div>
                  <div class="flex items-center gap-3">
                    <span class="px-2.5 py-1 bg-brand-orange text-white rounded-lg font-black text-xs font-outfit">
                      STEP {q.step}
                    </span>
                    <span class="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                      {q.category} • {q.type} type
                    </span>
                  </div>
                  
                  <h3 class="font-outfit font-extrabold text-lg mt-3">{q.questionText}</h3>
                  
                  {q.options && q.options.length > 0 && (
                    <div class="flex flex-wrap gap-2 mt-4">
                      {q.options.map((opt, i) => (
                        <span key={i} class="text-xs bg-neutral-950 border border-neutral-800/80 px-3 py-1.5 rounded-lg text-neutral-300">
                          {opt.label} <code class="text-[10px] text-neutral-500">({opt.value})</code>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div class="flex items-end gap-2 shrink-0">
                  <button 
                    onClick={() => handleEditQuiz(q)}
                    class="px-4 py-2 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-xs font-bold rounded-lg text-neutral-300 transition-colors flex items-center gap-1.5"
                  >
                    <Edit class="w-3.5 h-3.5" /> Edit Step
                  </button>
                  <button 
                    onClick={() => handleDeleteQuiz(q._id)}
                    class="px-4 py-2 bg-neutral-950 hover:bg-red-500/10 border border-neutral-800 hover:border-red-500/20 text-xs font-bold rounded-lg text-red-400 transition-colors flex items-center gap-1.5"
                  >
                    <Trash2 class="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: CMS */}
        {activeTab === 'cms' && (
          <div class="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl max-w-3xl">
            <h2 class="font-outfit font-extrabold text-xl mb-6">Hero Section Settings</h2>
            <form onSubmit={handleHeroSubmit} class="space-y-5">
              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Hero Description</label>
                <textarea rows="3" required value={heroForm.description} onChange={e => setHeroForm({...heroForm, description: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-sm focus:border-brand-orange outline-none text-white"></textarea>
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Button Text</label>
                  <input type="text" required value={heroForm.buttonText} onChange={e => setHeroForm({...heroForm, buttonText: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-sm focus:border-brand-orange outline-none text-white" />
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Button Link / Route</label>
                  <input type="text" required value={heroForm.buttonLink} onChange={e => setHeroForm({...heroForm, buttonLink: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-sm focus:border-brand-orange outline-none text-white" />
                </div>
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Hero Image (URL or Local File)</label>
                <div class="flex gap-4">
                  <input type="text" placeholder="https://... or Leave blank for default" value={heroForm.imageUrl} onChange={e => setHeroForm({...heroForm, imageUrl: e.target.value})} class="flex-grow w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-sm focus:border-brand-orange outline-none text-white" />
                  
                  <label class="px-4 py-3 bg-neutral-800 text-white text-sm font-bold rounded-lg cursor-pointer hover:bg-neutral-700 transition-colors shrink-0 flex items-center justify-center">
                    Upload File
                    <input type="file" accept="image/*" class="hidden" onChange={handleImageUpload} />
                  </label>
                </div>
                {heroForm.imageUrl && heroForm.imageUrl.startsWith('data:image') && (
                  <p class="text-[10px] text-green-400 mt-2 font-bold">✓ Local image loaded</p>
                )}
              </div>

              <button type="submit" class="px-6 py-3 bg-brand-orange text-white font-bold rounded-lg hover:bg-brand-orange-hover transition-colors">
                SAVE CMS SETTINGS
              </button>
            </form>
          </div>
        )}

        {/* Tab 6: Policy CMS (Rich Text Editor) */}
        {activeTab === 'policy_cms' && (
          <div class="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl max-w-4xl">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 class="font-outfit font-extrabold text-xl">Policy Pages Editor</h2>
              
              <div class="flex items-center gap-4">
                <div class="flex items-center gap-2">
                  <span class="text-sm text-neutral-400 font-bold">Width:</span>
                  <div class="flex items-center bg-neutral-950 border border-neutral-700 rounded-lg px-2 py-1.5">
                    <input 
                      type="number" 
                      min="10" 
                      max="100" 
                      value={pageWidth}
                      onChange={(e) => setPageWidth(e.target.value)}
                      class="w-12 bg-transparent text-sm text-white font-bold outline-none text-right"
                    />
                    <span class="text-sm text-neutral-500 ml-1">%</span>
                  </div>
                </div>

                <select 
                  value={selectedPolicy}
                  onChange={(e) => setSelectedPolicy(e.target.value)}
                  class="bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-white font-bold outline-none focus:border-brand-orange cursor-pointer"
                >
                  <option value="reviewPolicy">Review Policy</option>
                  <option value="cookiePolicy">Cookie Policy</option>
                  <option value="subscriptionTerms">Subscription Terms</option>
                  <option value="refundPolicy">Refund Policy</option>
                  <option value="termsOfService">Terms of Service</option>
                  <option value="privacyPolicy">Privacy Policy</option>
                </select>
              </div>
            </div>
            
            <div class="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden mb-6">
              {/* Toolbar */}
              <div class="bg-neutral-900 border-b border-neutral-800 p-3 flex flex-wrap gap-2 items-center">
                
                {/* Headings */}
                <select 
                  onChange={(e) => execCmd('formatBlock', e.target.value)}
                  class="bg-neutral-950 border border-neutral-700 rounded px-2 py-1.5 text-xs text-white outline-none"
                >
                  <option value="P">Paragraph</option>
                  <option value="H1">Heading 1</option>
                  <option value="H2">Heading 2</option>
                  <option value="H3">Heading 3</option>
                  <option value="H4">Heading 4</option>
                  <option value="H5">Heading 5</option>
                  <option value="H6">Heading 6</option>
                </select>

                <div class="w-px h-6 bg-neutral-800 mx-1"></div>

                {/* Text Formatting & Color */}
                <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('bold'); }} class="p-1.5 hover:bg-neutral-800 rounded text-neutral-300 hover:text-white font-bold w-8 text-center">B</button>
                <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('italic'); }} class="p-1.5 hover:bg-neutral-800 rounded text-neutral-300 hover:text-white italic w-8 text-center">I</button>
                <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('underline'); }} class="p-1.5 hover:bg-neutral-800 rounded text-neutral-300 hover:text-white underline w-8 text-center">U</button>

                <div class="flex items-center gap-1 bg-neutral-950 border border-neutral-700 rounded px-2 py-1 ml-1">
                  <span class="text-xs text-neutral-400 font-bold">Color:</span>
                  <input 
                    type="color" 
                    onChange={(e) => execCmd('foreColor', e.target.value)}
                    class="w-5 h-5 p-0 border-0 bg-transparent cursor-pointer"
                  />
                </div>

                <div class="w-px h-6 bg-neutral-800 mx-1"></div>

                {/* Alignment */}
                <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('justifyLeft'); }} class="p-1.5 hover:bg-neutral-800 rounded text-neutral-300 hover:text-white"><AlignLeft class="w-4 h-4" /></button>
                <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('justifyCenter'); }} class="p-1.5 hover:bg-neutral-800 rounded text-neutral-300 hover:text-white"><AlignCenter class="w-4 h-4" /></button>
                <button type="button" onMouseDown={(e) => { e.preventDefault(); execCmd('justifyRight'); }} class="p-1.5 hover:bg-neutral-800 rounded text-neutral-300 hover:text-white"><AlignRight class="w-4 h-4" /></button>

                <div class="w-px h-6 bg-neutral-800 mx-1"></div>

                {/* Links / Lists */}
                <button type="button" onMouseDown={(e) => { 
                  e.preventDefault(); 
                  const url = prompt('Enter the link URL:');
                  if (url) execCmd('createLink', url);
                }} class="px-2 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-300 hover:text-white text-xs font-bold transition-colors">
                  🔗 Link
                </button>

                <input 
                  type="file" 
                  accept="image/*" 
                  id="rte-image-upload" 
                  class="hidden" 
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      if (file.size > 2 * 1024 * 1024) {
                        alert("Please select an image smaller than 2MB.");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        execCmd('insertImage', reader.result);
                      };
                      reader.readAsDataURL(file);
                      e.target.value = ""; // Reset input
                    }
                  }} 
                />
                <button type="button" onClick={() => document.getElementById('rte-image-upload').click()} class="px-2 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-300 hover:text-white text-xs font-bold transition-colors">
                  🖼️ Image
                </button>
                <button type="button" onMouseDown={(e) => { 
                  e.preventDefault(); 
                  const html = `<div class="layout-box" style="width: 60%; margin: 0 auto; text-align: center;"><br></div><p><br></p>`;
                  execCmd('insertHTML', html);
                }} class="px-2 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-300 hover:text-white text-xs font-bold transition-colors">
                  📦 Box
                </button>
                <button type="button" onMouseDown={(e) => { 
                  e.preventDefault(); 
                  let size = prompt('Enter table size (rows x columns, e.g. 3x3):', '3x3');
                  if (size) {
                    const parts = size.toLowerCase().split('x');
                    const r = parseInt(parts[0]?.trim());
                    const c = parseInt(parts[1]?.trim());
                    if (r > 0 && c > 0) {
                      let html = '<table><thead><tr>';
                      for (let i = 0; i < c; i++) html += `<th>Header ${i + 1}</th>`;
                      html += '</tr></thead><tbody>';
                      for (let i = 0; i < r; i++) {
                        html += '<tr>';
                        for (let j = 0; j < c; j++) html += `<td>Cell data</td>`;
                        html += '</tr>';
                      }
                      html += '</tbody></table><p><br></p>';
                      execCmd('insertHTML', html);
                    } else {
                      alert('Invalid format. Please use "rows x columns", like "3x3"');
                    }
                  }
                }} class="px-2 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-300 hover:text-white text-xs font-bold transition-colors">
                  📊 Table
                </button>
                <button type="button" onMouseDown={(e) => { 
                  e.preventDefault(); 
                  const selection = window.getSelection();
                  if (selection.rangeCount > 0) {
                    let node = selection.anchorNode;
                    let element = node.nodeType === 3 ? node.parentElement : node;
                    const td = element.closest('td, th');
                    
                    if (!td) {
                      alert("Please click inside a table cell first to edit the table.");
                      return;
                    }

                    const tr = td.closest('tr');
                    const table = tr.closest('table');
                    const action = prompt('⚙️ TABLE EDIT:\n1 - Add Row Below\n2 - Add Column Right\n3 - Delete Row\n4 - Delete Column\n5 - Delete Entire Table\n\nEnter number (1-5):');
                    
                    if (action === '1') {
                      const newTr = document.createElement('tr');
                      const cols = tr.children.length;
                      for (let i = 0; i < cols; i++) {
                        const newTd = document.createElement('td');
                        newTd.innerHTML = '<br>'; // empty cell
                        newTr.appendChild(newTd);
                      }
                      tr.after(newTr);
                    } else if (action === '2') {
                      const cellIndex = Array.from(tr.children).indexOf(td);
                      const allRows = table.querySelectorAll('tr');
                      allRows.forEach(row => {
                        const newCell = document.createElement(row.parentElement.tagName === 'THEAD' ? 'th' : 'td');
                        newCell.innerHTML = '<br>'; // empty cell
                        const targetCell = row.children[cellIndex];
                        if (targetCell) targetCell.after(newCell);
                        else row.appendChild(newCell);
                      });
                    } else if (action === '3') {
                      if (table.querySelectorAll('tr').length > 1) {
                        tr.remove();
                      } else {
                        table.remove();
                      }
                    } else if (action === '4') {
                      const cellIndex = Array.from(tr.children).indexOf(td);
                      const allRows = table.querySelectorAll('tr');
                      if (tr.children.length > 1) {
                        allRows.forEach(row => {
                          if (row.children[cellIndex]) row.children[cellIndex].remove();
                        });
                      } else {
                        table.remove();
                      }
                    } else if (action === '5') {
                      table.remove();
                    }
                  }
                }} class="px-2 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded text-neutral-300 hover:text-white text-xs font-bold transition-colors">
                  ⚙️ Edit Table
                </button>
                <span class="text-[10px] text-neutral-500 italic hidden sm:inline-block ml-1">
                  (Tip: Double-click an image or box to resize/align)
                </span>
                
                <select 
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val) {
                      const isOrdered = ['decimal', 'decimal-leading-zero', 'lower-alpha', 'upper-alpha', 'lower-roman', 'upper-roman'].includes(val);
                      applyListStyle(val, isOrdered);
                      e.target.value = "";
                    }
                  }}
                  class="bg-neutral-950 border border-neutral-700 rounded px-2 py-1.5 text-xs text-white outline-none"
                >
                  <option value="">• Lists & Bullets</option>
                  <optgroup label="Bullets">
                    <option value="disc">● Round (Disc)</option>
                    <option value="circle">○ Circle</option>
                    <option value="square">■ Square</option>
                  </optgroup>
                  <optgroup label="Numbers & Letters">
                    <option value="decimal">1, 2, 3 (Decimal)</option>
                    <option value="decimal-leading-zero">01, 02 (Leading Zero)</option>
                    <option value="lower-alpha">a, b, c (Lower Alpha)</option>
                    <option value="upper-alpha">A, B, C (Upper Alpha)</option>
                    <option value="lower-roman">i, ii, iii (Lower Roman)</option>
                    <option value="upper-roman">I, II, III (Upper Roman)</option>
                  </optgroup>
                </select>
              </div>

              {/* Editor Area */}
              <style dangerouslySetInnerHTML={{__html: `
                .rte-content h1 { font-size: 2.25rem; font-weight: bold; margin-bottom: 1rem; color: white; }
                .rte-content h2 { font-size: 1.5rem; font-weight: bold; margin-bottom: 0.75rem; color: white; }
                .rte-content h3 { font-size: 1.25rem; font-weight: bold; margin-bottom: 0.75rem; color: white; }
                .rte-content h4, .rte-content h5, .rte-content h6 { font-weight: bold; margin-bottom: 0.5rem; color: white; }
                .rte-content p { font-size: 0.875rem; color: #d4d4d4; line-height: 1.625; margin-bottom: 1rem; }
                .rte-content ul, .rte-content ol { padding-left: 1.5rem; font-size: 0.875rem; color: #d4d4d4; margin-bottom: 1rem; }
                .rte-content ul { list-style-type: disc; }
                .rte-content ol { list-style-type: decimal; }
                .rte-content a { color: #FF5A25; text-decoration: underline; }
                .rte-content a:hover { color: #FF703F; }
                .rte-content b, .rte-content strong { color: white; }
                .rte-content img { max-width: 100%; height: auto; border-radius: 0.5rem; margin: 0.25rem; display: inline-block; vertical-align: middle; border: 1px solid #262626; box-sizing: border-box; }
                .rte-content .layout-box { background-color: #111113; border: 1px dashed #FF5A25; border-radius: 0.5rem; padding: 1rem; min-height: 100px; display: block; }
                .rte-content table { width: 100%; border-collapse: collapse; border: 1px solid #262626; margin: 1.5rem 0; font-size: 0.875rem; color: #d4d4d4; }
                .rte-content th { background-color: #2f3437; color: white; text-align: left; padding: 0.75rem 1rem; border-right: 1px solid #262626; border-bottom: 1px solid #262626; font-weight: 600; }
                .rte-content td { padding: 0.75rem 1rem; border-right: 1px solid #262626; border-bottom: 1px solid #262626; vertical-align: top; }
                .rte-content tr:nth-child(even) td { background-color: #111113; }
                .rte-content tr:nth-child(odd) td { background-color: #0d0d0f; }
              `}} />
              <div 
                ref={editorRef}
                class="w-full min-h-[400px] max-h-[600px] overflow-y-auto p-6 text-sm text-neutral-300 outline-none leading-relaxed rte-content"
                contentEditable
                dangerouslySetInnerHTML={{ __html: initialPolicyHtml }}
                style={{ fontFamily: 'Inter, sans-serif' }}
                onDoubleClick={(e) => {
                  if (e.target.tagName === 'IMG') {
                    const currentWidth = e.target.style.width || e.target.getAttribute('width') || '100%';
                    let newWidth = prompt('Enter new image width (or type "delete" to remove it):', currentWidth);
                    if (newWidth !== null) {
                      if (newWidth.trim().toLowerCase() === 'delete') {
                        e.target.remove();
                        return;
                      }
                      if (!isNaN(newWidth) && newWidth.trim() !== '') newWidth += 'px';
                      e.target.style.width = newWidth;
                      e.target.removeAttribute('width');
                      e.target.removeAttribute('height');
                    }
                  } else {
                    const box = e.target.closest('.layout-box');
                    if (box) {
                      const currentWidth = box.style.width || '100%';
                      let newWidth = prompt('📦 BOX SETTINGS\n\nEnter new box width (e.g., 60%, 400px) or type "delete" to remove:', currentWidth);
                      if (newWidth !== null) {
                        if (newWidth.trim().toLowerCase() === 'delete') {
                          box.remove();
                          return;
                        }
                        if (!isNaN(newWidth) && newWidth.trim() !== '') newWidth += 'px';
                        box.style.width = newWidth;
                        
                        let align = prompt('Enter box alignment (left, center, right):', 'center');
                        if (align === 'left') {
                          box.style.margin = '0 auto 0 0';
                        } else if (align === 'right') {
                          box.style.margin = '0 0 0 auto';
                        } else {
                          box.style.margin = '0 auto';
                        }
                      }
                    }
                  }
                }}
              ></div>
            </div>

            <button onClick={handlePolicySubmit} class="w-full py-3 bg-brand-orange text-white font-bold rounded-lg hover:bg-brand-orange-hover transition-colors">
              SAVE {selectedPolicy === 'reviewPolicy' ? 'REVIEW' : 'COOKIE'} POLICY HTML
            </button>
          </div>
        )}

        {/* Tab 7: Support Requests */}
        {activeTab === 'support_requests' && (
          <div class="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 class="font-outfit font-extrabold text-xl">User Support Tickets</h2>
              <select 
                value={selectedSupportCategory}
                onChange={(e) => setSelectedSupportCategory(e.target.value)}
                class="bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-2 text-sm text-white font-bold outline-none focus:border-brand-orange cursor-pointer"
              >
                {supportCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            
            <div class="space-y-4">
              {supportRequests
                .filter(req => selectedSupportCategory === 'All Requests' || req.category === selectedSupportCategory)
                .map(req => (
                <div key={req.id} class="bg-neutral-950 border border-neutral-800 p-5 rounded-xl">
                  <div class="flex justify-between items-start mb-3">
                    <div>
                      <span class="px-2 py-0.5 bg-brand-orange/20 text-brand-orange text-[10px] font-bold rounded uppercase">{req.category}</span>
                      <h3 class="text-white font-bold mt-2">{req.subject}</h3>
                    </div>
                    <span class="text-xs text-neutral-500">{new Date(req.date).toLocaleString()}</span>
                  </div>
                  <div class="text-sm text-neutral-300 bg-neutral-900 p-3 rounded border border-neutral-800 mb-3 whitespace-pre-wrap">
                    {req.description}
                  </div>
                  <div class="text-xs text-neutral-400 flex items-center justify-between">
                    <div><span class="font-bold">From:</span> {req.email}</div>
                    <button 
                      onClick={() => {
                        if (!window.confirm('Close this support ticket?')) return;
                        const updated = supportRequests.filter(r => r.id !== req.id);
                        setSupportRequests(updated);
                        localStorage.setItem('supportRequests', JSON.stringify(updated));
                      }}
                      class="text-red-400 hover:text-red-300 text-xs font-bold transition-colors"
                    >
                      Close Ticket
                    </button>
                  </div>
                </div>
              ))}
              
              {supportRequests.filter(req => selectedSupportCategory === 'All Requests' || req.category === selectedSupportCategory).length === 0 && (
                <div class="text-center py-12 bg-neutral-950 rounded-xl border border-neutral-800 text-neutral-500 font-medium">
                  No requests found for this category.
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* MODAL 1: WORKOUT FORM */}
      {showWorkoutModal && (
        <div class="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div class="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div class="p-6 border-b border-neutral-800/80 flex justify-between items-center">
              <h3 class="font-outfit font-extrabold text-lg">{editId ? 'Edit Exercise' : 'Add New Exercise'}</h3>
              <button onClick={() => setShowWorkoutModal(false)} class="p-1 text-neutral-400 hover:text-white"><X class="w-5 h-5" /></button>
            </div>
            
            <form onSubmit={handleWorkoutSubmit} class="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Exercise Title</label>
                <input type="text" required value={workoutForm.title} onChange={e => setWorkoutForm({...workoutForm, title: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Category</label>
                  <select value={workoutForm.category} onChange={e => setWorkoutForm({...workoutForm, category: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none text-neutral-300">
                    {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Cardio'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Difficulty</label>
                  <select value={workoutForm.difficulty} onChange={e => setWorkoutForm({...workoutForm, difficulty: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none text-neutral-300">
                    {['Beginner', 'Intermediate', 'Advanced'].map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-3 gap-4">
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Duration (sec)</label>
                  <input type="number" required value={workoutForm.duration} onChange={e => setWorkoutForm({...workoutForm, duration: parseInt(e.target.value) || 0})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Sets Count</label>
                  <input type="number" required value={workoutForm.sets} onChange={e => setWorkoutForm({...workoutForm, sets: parseInt(e.target.value) || 0})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Reps Text</label>
                  <input type="text" required value={workoutForm.reps} onChange={e => setWorkoutForm({...workoutForm, reps: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Est. Calories Burned</label>
                <input type="number" required value={workoutForm.caloriesBurned} onChange={e => setWorkoutForm({...workoutForm, caloriesBurned: parseInt(e.target.value) || 0})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Image URL</label>
                <input type="text" value={workoutForm.imageUrl} onChange={e => setWorkoutForm({...workoutForm, imageUrl: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Description / Steps</label>
                <textarea rows="3" required value={workoutForm.description} onChange={e => setWorkoutForm({...workoutForm, description: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none"></textarea>
              </div>

              <button type="submit" class="w-full py-3 bg-brand-orange text-white font-bold rounded-lg hover:bg-brand-orange-hover transition-colors">
                SAVE EXERCISE
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: DIET FORM */}
      {showDietModal && (
        <div class="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div class="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div class="p-6 border-b border-neutral-800/80 flex justify-between items-center">
              <h3 class="font-outfit font-extrabold text-lg">{editId ? 'Edit Diet Plan' : 'Add New Diet'}</h3>
              <button onClick={() => setShowDietModal(false)} class="p-1 text-neutral-400 hover:text-white"><X class="w-5 h-5" /></button>
            </div>
            
            <form onSubmit={handleDietSubmit} class="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Meal Title</label>
                <input type="text" required value={dietForm.title} onChange={e => setDietForm({...dietForm, title: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Meal Type</label>
                  <select value={dietForm.mealType} onChange={e => setDietForm({...dietForm, mealType: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none text-neutral-300">
                    {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Calories (kcal)</label>
                  <input type="number" required value={dietForm.calories} onChange={e => setDietForm({...dietForm, calories: parseInt(e.target.value) || 0})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
              </div>

              <div class="grid grid-cols-3 gap-4">
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Protein (g)</label>
                  <input type="number" required value={dietForm.protein} onChange={e => setDietForm({...dietForm, protein: parseInt(e.target.value) || 0})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Carbs (g)</label>
                  <input type="number" required value={dietForm.carbs} onChange={e => setDietForm({...dietForm, carbs: parseInt(e.target.value) || 0})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Fat (g)</label>
                  <input type="number" required value={dietForm.fat} onChange={e => setDietForm({...dietForm, fat: parseInt(e.target.value) || 0})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Image URL</label>
                <input type="text" value={dietForm.imageUrl} onChange={e => setDietForm({...dietForm, imageUrl: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Ingredients (One per line)</label>
                <textarea rows="3" required placeholder="e.g.&#10;2 Eggs&#10;1 Avocado" value={dietForm.ingredients} onChange={e => setDietForm({...dietForm, ingredients: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none"></textarea>
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Preparation Instructions</label>
                <textarea rows="3" required value={dietForm.instructions} onChange={e => setDietForm({...dietForm, instructions: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none"></textarea>
              </div>

              <button type="submit" class="w-full py-3 bg-brand-orange text-white font-bold rounded-lg hover:bg-brand-orange-hover transition-colors">
                SAVE DIET PLAN
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: ASSIGN PLANS */}
      {showAssignModal && (
        <div class="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div class="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
            <div class="p-6 border-b border-neutral-800/80 flex justify-between items-center">
              <div>
                <h3 class="font-outfit font-extrabold text-lg">Assign Plans to User</h3>
                <p class="text-neutral-400 text-xs mt-0.5">Assign custom diets & workouts for {selectedUser?.name}.</p>
              </div>
              <button onClick={() => setShowAssignModal(false)} class="p-1 text-neutral-400 hover:text-white"><X class="w-5 h-5" /></button>
            </div>
            
            <form onSubmit={handleAssignSubmit} class="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              
              {/* Checkboxes for Workouts */}
              <div>
                <h4 class="font-outfit font-black text-sm uppercase text-brand-orange tracking-wider mb-3">Assign Exercises</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 bg-neutral-950 p-4 rounded-xl border border-neutral-800 max-h-48 overflow-y-auto">
                  {exercises.map((work) => {
                    const isChecked = assignWorkouts.includes(work._id);
                    return (
                      <label key={work._id} class="flex items-center gap-3 p-2 border border-neutral-900 rounded-lg hover:bg-neutral-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            if (isChecked) {
                              setAssignWorkouts(assignWorkouts.filter(id => id !== work._id));
                            } else {
                              setAssignWorkouts([...assignWorkouts, work._id]);
                            }
                          }}
                          class="accent-brand-orange w-4 h-4 rounded"
                        />
                        <div class="text-xs">
                          <p class="font-bold">{work.title}</p>
                          <p class="text-neutral-500 font-semibold">{work.category} • {work.difficulty}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Checkboxes for Diets */}
              <div>
                <h4 class="font-outfit font-black text-sm uppercase text-brand-orange tracking-wider mb-3">Assign Meals</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 bg-neutral-950 p-4 rounded-xl border border-neutral-800 max-h-48 overflow-y-auto">
                  {diets.map((d) => {
                    const isChecked = assignDiets.includes(d._id);
                    return (
                      <label key={d._id} class="flex items-center gap-3 p-2 border border-neutral-900 rounded-lg hover:bg-neutral-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            if (isChecked) {
                              setAssignDiets(assignDiets.filter(id => id !== d._id));
                            } else {
                              setAssignDiets([...assignDiets, d._id]);
                            }
                          }}
                          class="accent-brand-orange w-4 h-4 rounded"
                        />
                        <div class="text-xs">
                          <p class="font-bold">{d.title}</p>
                          <p class="text-neutral-500 font-semibold">{d.mealType} • {d.calories} kcal</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button type="submit" class="w-full py-3 bg-brand-orange text-white font-bold rounded-lg hover:bg-brand-orange-hover transition-colors">
                UPDATE PLANS ASSIGNMENT
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: QUIZ STEP FORM */}
      {showQuizModal && (
        <div class="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div class="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div class="p-6 border-b border-neutral-800/80 flex justify-between items-center">
              <h3 class="font-outfit font-extrabold text-lg">{editId ? 'Edit Quiz Step' : 'Add Quiz Step'}</h3>
              <button onClick={() => setShowQuizModal(false)} class="p-1 text-neutral-400 hover:text-white"><X class="w-5 h-5" /></button>
            </div>
            
            <form onSubmit={handleQuizSubmit} class="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-xs">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Step Number</label>
                  <input type="number" required value={quizForm.step} onChange={e => setQuizForm({...quizForm, step: parseInt(e.target.value) || 1})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Category Key</label>
                  <input type="text" required placeholder="e.g. goal, weight" value={quizForm.category} onChange={e => setQuizForm({...quizForm, category: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
              </div>

              <div>
                <label class="text-xs text-neutral-400 font-bold block mb-1">Question Text</label>
                <input type="text" required placeholder="What is your fitness goal?" value={quizForm.questionText} onChange={e => setQuizForm({...quizForm, questionText: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Question Type</label>
                  <select value={quizForm.type} onChange={e => setQuizForm({...quizForm, type: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none text-neutral-300">
                    <option value="single">Single Choice</option>
                    <option value="multiple">Multiple Choice</option>
                    <option value="input">Text Input</option>
                  </select>
                </div>
                <div>
                  <label class="text-xs text-neutral-400 font-bold block mb-1">Input Placeholder</label>
                  <input type="text" placeholder="e.g., e.g., 75" value={quizForm.placeholder || ''} onChange={e => setQuizForm({...quizForm, placeholder: e.target.value})} class="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-sm focus:border-brand-orange outline-none" />
                </div>
              </div>

              {quizForm.type !== 'input' && (
                <div>
                  <div class="flex justify-between items-center mb-2">
                    <label class="text-xs text-neutral-400 font-bold block">Options Config</label>
                    <button
                      type="button"
                      onClick={() => setQuizForm({...quizForm, options: [...quizForm.options, { value: '', label: '', icon: 'Dumbbell' }]})}
                      class="text-brand-orange font-bold text-xs"
                    >
                      + Add Option
                    </button>
                  </div>
                  <div class="space-y-2">
                    {quizForm.options.map((opt, i) => (
                      <div key={i} class="flex gap-2 items-center">
                        <input type="text" required placeholder="value" value={opt.value} onChange={e => {
                          const opts = [...quizForm.options];
                          opts[i].value = e.target.value;
                          setQuizForm({...quizForm, options: opts});
                        }} class="w-1/3 bg-neutral-950 border border-neutral-800 rounded-lg p-2 text-xs focus:border-brand-orange outline-none" />
                        
                        <input type="text" required placeholder="label" value={opt.label} onChange={e => {
                          const opts = [...quizForm.options];
                          opts[i].label = e.target.value;
                          setQuizForm({...quizForm, options: opts});
                        }} class="w-1/3 bg-neutral-950 border border-neutral-800 rounded-lg p-2 text-xs focus:border-brand-orange outline-none" />
                        
                        <select value={opt.icon} onChange={e => {
                          const opts = [...quizForm.options];
                          opts[i].icon = e.target.value;
                          setQuizForm({...quizForm, options: opts});
                        }} class="w-1/4 bg-neutral-950 border border-neutral-800 rounded-lg p-2 text-xs focus:border-brand-orange outline-none text-neutral-300">
                          {['Flame', 'Dumbbell', 'Zap', 'Activity', 'Sparkles', 'Shield', 'Target', 'Footprints', 'Compass'].map(ic => <option key={ic} value={ic}>{ic}</option>)}
                        </select>

                        <button
                          type="button"
                          onClick={() => {
                            const opts = quizForm.options.filter((_, idx) => idx !== i);
                            setQuizForm({...quizForm, options: opts});
                          }}
                          class="text-red-500 font-bold font-outfit"
                        >
                          X
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button type="submit" class="w-full py-3 bg-brand-orange text-white font-bold rounded-lg hover:bg-brand-orange-hover transition-colors mt-4">
                SAVE QUIZ STEP
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

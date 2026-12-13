import React, { useState, useMemo } from 'react';
import {
  Utensils,
  Sparkles,
  CalendarCheck,
  BarChart3,
  MapPin,
  ShoppingBag,
  ShieldCheck,
  GraduationCap,
  Dumbbell,
  Building2,
  Users,
  ChevronRight,
  Flame,
  CheckCircle2,
  Plus,
  Minus,
  X,
  Clock,
  Truck,
  PauseCircle,
  PlayCircle,
  RefreshCw,
  IndianRupee,
  TrendingUp,
  Award,
  SlidersHorizontal
} from 'lucide-react';

// ============================================================================
// OFFICIAL TRIBITE BRAND LOGO COMPONENT (Faithful Vector Recreation)
// ============================================================================

function TriBiteLogo({ size = 42, showBadge = true, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="TriBite Official Logo"
    >
      {/* Sleek Obsidian Dark Badge Backdrop */}
      {showBadge && (
        <rect
          x="2"
          y="2"
          width="116"
          height="116"
          rx="28"
          fill="#0A0A0A"
          stroke="#262626"
          strokeWidth="2"
        />
      )}

      {/* Tapered Circular Orange Arc Open at Bottom Around Fork Handle */}
      <path
        d="M 43.5 96.5 A 42 42 0 1 1 76.5 96.5 A 39.2 39.2 0 1 0 43.5 96.5 Z"
        fill="#FF6200"
      />

      {/* Crisp White Horizontal Dumbbell Above Fork Tines */}
      <g fill="#FFFFFF">
        {/* Center Grip Bar */}
        <rect x="46" y="40.5" width="28" height="7" rx="1.5" />
        {/* Left Graduated Weight Plates */}
        <rect x="40" y="31.5" width="5.5" height="25" rx="2.2" />
        <rect x="33.5" y="34.5" width="5" height="19" rx="2" />
        <rect x="28" y="38.5" width="4" height="11" rx="1.8" />
        {/* Right Graduated Weight Plates */}
        <rect x="74.5" y="31.5" width="5.5" height="25" rx="2.2" />
        <rect x="81.5" y="34.5" width="5" height="19" rx="2" />
        <rect x="88" y="38.5" width="4" height="11" rx="1.8" />
      </g>

      {/* Vertical 4-Tine Orange Fork Centered at Bottom */}
      <g fill="#FF6200">
        <rect x="52.6" y="51" width="2.4" height="23" rx="1.2" />
        <rect x="56.7" y="51" width="2.4" height="23" rx="1.2" />
        <rect x="60.9" y="51" width="2.4" height="23" rx="1.2" />
        <rect x="65.0" y="51" width="2.4" height="23" rx="1.2" />
        <path d="M 52.6 71.5 H 67.4 V 76.5 C 67.4 80.2 63.6 82.2 63.3 85.8 L 63.8 104.5 C 63.8 106.2 62.4 107.2 60 107.2 C 57.6 107.2 56.2 106.2 56.2 104.5 L 56.7 85.8 C 56.4 82.2 52.6 80.2 52.6 76.5 Z" />
      </g>
    </svg>
  );
}

// ============================================================================
// DOMAIN DATA: HYDERABAD PILOT CLUSTERS, MEALS & SUBSCRIPTION PLANS
// ============================================================================

const HYDERABAD_CLUSTERS = [
  {
    id: 'madhapur',
    name: 'Madhapur IT Hub',
    tag: 'IT Parks & Gyms',
    activeKitchens: 4,
    batchSlot: '12:45 PM – 1:15 PM',
    dropPoints: ['Mindspace Gate 2', 'Ayyappa Society Hub', 'Gold’s Gym Madhapur'],
    deliverySaved: '₹28/meal via Batch Drop'
  },
  {
    id: 'gachibowli',
    name: 'Gachibowli Corridor',
    tag: 'Corporate & Co-Living',
    activeKitchens: 3,
    batchSlot: '1:00 PM – 1:30 PM',
    dropPoints: ['DLF Cyber City', 'Indira Nagar Co-Living', 'Cult.fit Gachibowli'],
    deliverySaved: '₹26/meal via Batch Drop'
  },
  {
    id: 'kukatpally',
    name: 'Kukatpally & JNTU',
    tag: 'Students & Hostels',
    activeKitchens: 5,
    batchSlot: '12:30 PM – 1:00 PM',
    dropPoints: ['JNTU Main Gate', 'KPHB Phase 1 Hostels', 'Pragathi Nagar Mess Hub'],
    deliverySaved: '₹31/meal via Hostel Batch'
  }
];

const MEALS_CATALOG = [
  {
    id: 'm1',
    name: 'Steamed Idli & Sambar Protein Combo',
    category: 'South Indian',
    mealTime: 'Breakfast',
    diet: 'Veg',
    goal: 'Student Budget',
    price: 59,
    calories: 380,
    protein: 14,
    carbs: 64,
    fats: 6,
    kitchen: 'Sri Sai Tiffin Kitchen (FSSAI #13624001)',
    description: '4 fluffy rice-lentil idlis, drumstick sambar, roasted chana chutney & high-protein sprouted moong side.',
    badge: 'Student Favorite'
  },
  {
    id: 'm2',
    name: 'Everyday Dal Tadka, Roti & Jeera Rice Thali',
    category: 'North Indian',
    mealTime: 'Lunch',
    diet: 'Veg',
    goal: 'Everyday Regional',
    price: 89,
    calories: 610,
    protein: 21,
    carbs: 92,
    fats: 15,
    kitchen: 'Annapurna Home Kitchen (FSSAI #13624018)',
    description: '3 whole-wheat phulkas, yellow dal tadka, seasonal aloo-gobi sabzi, jeera rice & fresh curd cup.',
    badge: 'Best Value'
  },
  {
    id: 'm3',
    name: 'Paneer Tikka & Quinoa-Brown Rice Bowl',
    category: 'Protein Meals',
    mealTime: 'Lunch',
    diet: 'Veg',
    goal: 'High-Protein Fitness',
    price: 139,
    calories: 540,
    protein: 34,
    carbs: 48,
    fats: 21,
    kitchen: 'MacroChef Cloud Kitchen (FSSAI #13624042)',
    description: '150g grilled malai-free paneer cubes, spiced brown rice, sautéed bell peppers & mint yogurt dressing.',
    badge: '34g Protein'
  },
  {
    id: 'm4',
    name: '3-Egg Bhurji Masala & Multigrain Roti Box',
    category: 'Protein Meals',
    mealTime: 'Dinner',
    diet: 'Egg',
    goal: 'Student Budget',
    price: 99,
    calories: 495,
    protein: 28,
    carbs: 52,
    fats: 18,
    kitchen: 'Deccan Fit Kitchen (FSSAI #13624055)',
    description: 'Homestyle 3-egg bhurji cooked in cold-pressed oil with 3 multigrain rotis & cucumber-onion salad.',
    badge: 'High Protein / ₹'
  },
  {
    id: 'm5',
    name: 'Grilled Chicken Breast & Herb Rice Macro Box',
    category: 'Protein Meals',
    mealTime: 'Lunch',
    diet: 'Non-Veg',
    goal: 'High-Protein Fitness',
    price: 159,
    calories: 560,
    protein: 44,
    carbs: 46,
    fats: 16,
    kitchen: 'MacroChef Cloud Kitchen (FSSAI #13624042)',
    description: '180g tender pepper-grilled chicken breast, turmeric herb rice, steamed broccoli & smoky garlic dip.',
    badge: '44g Lean Protein'
  },
  {
    id: 'm6',
    name: 'Homestyle Andhra Sambar Rice & Curd Meal',
    category: 'South Indian',
    mealTime: 'Lunch',
    diet: 'Veg',
    goal: 'Corporate Lunch',
    price: 95,
    calories: 580,
    protein: 18,
    carbs: 96,
    fats: 12,
    kitchen: 'Godavari Spice Kitchen (FSSAI #13624071)',
    description: 'Hot lentil-vegetable sambar rice, poriyal stir-fry, roasted papad & probiotic probiotic curd.',
    badge: 'Office Hit'
  },
  {
    id: 'm7',
    name: 'Kanda Poha, Peanuts & Boiled Egg Breakfast',
    category: 'Breakfast',
    mealTime: 'Breakfast',
    diet: 'Egg',
    goal: 'Corporate Lunch',
    price: 69,
    calories: 410,
    protein: 19,
    carbs: 54,
    fats: 12,
    kitchen: 'Sri Sai Tiffin Kitchen (FSSAI #13624001)',
    description: 'Light flattened rice poha tempered with mustard seeds & roasted peanuts, paired with 2 boiled eggs.',
    badge: 'Morning Fuel'
  },
  {
    id: 'm8',
    name: 'Chettinad Chicken Curry & 3 Chapati Dinner',
    category: 'North Indian',
    mealTime: 'Dinner',
    diet: 'Non-Veg',
    goal: 'Everyday Regional',
    price: 135,
    calories: 620,
    protein: 36,
    carbs: 62,
    fats: 22,
    kitchen: 'Godavari Spice Kitchen (FSSAI #13624071)',
    description: 'Aromatic roasted-spice chicken curry portion-controlled for dinner with 3 soft whole-wheat chapatis.',
    badge: 'Balanced Dinner'
  }
];

const SUBSCRIPTION_TIERS = [
  {
    id: 'daily',
    name: 'Daily Flex Pass',
    durationDays: 1,
    discountPct: 0,
    tag: 'Trial / On-Demand',
    perks: ['Zero commitment', 'Same-day batch slot', 'Full menu access']
  },
  {
    id: 'weekly',
    name: 'Weekly Smart Plan',
    durationDays: 6,
    discountPct: 16,
    tag: 'Save 16% • Most Popular',
    perks: ['Mon–Sat scheduled drops', '1-tap meal pause', 'Free dish swaps']
  },
  {
    id: 'monthly',
    name: 'Monthly Value Plan',
    durationDays: 26,
    discountPct: 24,
    tag: 'Save 24% • Best Unit Price',
    perks: ['26 working days covered', 'Priority batch window', 'Free nutrition check-in']
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Pilot Cluster State
  const [activeTab, setActiveTab] = useState('explore');
  const [selectedClusterId, setSelectedClusterId] = useState('madhapur');

  // Filter States for Meal Discovery
  const [dietFilter, setDietFilter] = useState('All');
  const [goalFilter, setGoalFilter] = useState('All');
  const [mealTimeFilter, setMealTimeFilter] = useState('All');

  // Subscription Builder State
  const [selectedTierId, setSelectedTierId] = useState('weekly');
  const [selectedBaseMealId, setSelectedBaseMealId] = useState('m3');
  const [mealsPerDay, setMealsPerDay] = useState(1);

  // Cart & Toast Feedback State
  const [cart, setCart] = useState([
    {
      id: 'm3',
      name: 'Paneer Tikka & Quinoa-Brown Rice Bowl',
      price: 139,
      qty: 1,
      type: 'Single Meal'
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // AI Smart Meal & Budget Planner State
  const [dailyBudget, setDailyBudget] = useState(240);
  const [fitnessGoal, setFitnessGoal] = useState('Muscle & High Protein');
  const [aiDietPref, setAiDietPref] = useState('All');

  // Active Subscriptions & Live Batch Tracking State
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 'SUB-HYD-804',
      planName: 'Weekly Smart Plan • Paneer Tikka Bowl',
      remainingMeals: 5,
      totalMeals: 6,
      dropPoint: 'Mindspace Gate 2',
      batchSlot: '12:45 PM – 1:15 PM',
      pausedToday: false,
      swappedDish: 'Paneer Tikka & Quinoa-Brown Rice Bowl'
    },
    {
      id: 'SUB-HYD-912',
      planName: 'Monthly Student Pass • Everyday Dal & Roti Thali',
      remainingMeals: 21,
      totalMeals: 26,
      dropPoint: 'Ayyappa Society Hub',
      batchSlot: '12:45 PM – 1:15 PM',
      pausedToday: false,
      swappedDish: 'Everyday Dal Tadka, Roti & Jeera Rice Thali'
    }
  ]);
  const [batchStep, setBatchStep] = useState(2);

  // Derived Cluster Object
  const currentCluster = useMemo(
    () => HYDERABAD_CLUSTERS.find((c) => c.id === selectedClusterId) || HYDERABAD_CLUSTERS[0],
    [selectedClusterId]
  );

  // Trigger Non-Intrusive Notification Toast
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Filtered Meals Computation
  const filteredMeals = useMemo(() => {
    return MEALS_CATALOG.filter((meal) => {
      const matchesDiet = dietFilter === 'All' || meal.diet === dietFilter;
      const matchesGoal = goalFilter === 'All' || meal.goal === goalFilter;
      const matchesTime = mealTimeFilter === 'All' || meal.mealTime === mealTimeFilter;
      return matchesDiet && matchesGoal && matchesTime;
    });
  }, [dietFilter, goalFilter, mealTimeFilter]);

  // Subscription Builder Pricing Calculation
  const subscriptionCalculation = useMemo(() => {
    const tier = SUBSCRIPTION_TIERS.find((t) => t.id === selectedTierId) || SUBSCRIPTION_TIERS[1];
    const baseMeal = MEALS_CATALOG.find((m) => m.id === selectedBaseMealId) || MEALS_CATALOG[2];
    const totalMeals = tier.durationDays * mealsPerDay;
    const rawTotal = baseMeal.price * totalMeals;
    const discountAmount = Math.round((rawTotal * tier.discountPct) / 100);
    const finalTotal = rawTotal - discountAmount;
    const effectivePerMeal = Math.round(finalTotal / totalMeals);
    return {
      tier,
      baseMeal,
      totalMeals,
      rawTotal,
      discountAmount,
      finalTotal,
      effectivePerMeal
    };
  }, [selectedTierId, selectedBaseMealId, mealsPerDay]);

  // AI Smart Meal Planner Algorithm
  const aiMealPlan = useMemo(() => {
    const eligible = MEALS_CATALOG.filter((m) => {
      if (aiDietPref === 'Veg') return m.diet === 'Veg';
      if (aiDietPref === 'Egg & Veg') return m.diet === 'Veg' || m.diet === 'Egg';
      return true;
    });

    const breakfasts = eligible.filter((m) => m.mealTime === 'Breakfast');
    const lunches = eligible.filter((m) => m.mealTime === 'Lunch');
    const dinners = eligible.filter((m) => m.mealTime === 'Dinner');

    const sortByGoal = (list) => {
      return [...list].sort((a, b) => {
        if (fitnessGoal === 'Muscle & High Protein') return b.protein - a.protein;
        if (fitnessGoal === 'Student Max-Savings') return a.price - b.price;
        return b.protein / b.price - a.protein / a.price;
      });
    };

    const sortedB = sortByGoal(breakfasts);
    const sortedL = sortByGoal(lunches);
    const sortedD = sortByGoal(dinners);

    let chosen = [];
    let runningCost = 0;

    if (sortedL[0] && runningCost + sortedL[0].price <= dailyBudget) {
      chosen.push(sortedL[0]);
      runningCost += sortedL[0].price;
    }
    if (sortedD[0] && runningCost + sortedD[0].price <= dailyBudget) {
      chosen.push(sortedD[0]);
      runningCost += sortedD[0].price;
    }
    if (sortedB[0] && runningCost + sortedB[0].price <= dailyBudget) {
      chosen.push(sortedB[0]);
      runningCost += sortedB[0].price;
    }

    // Fallback to most affordable meal if budget is very tight
    if (chosen.length === 0 && eligible.length > 0) {
      const cheapest = [...eligible].sort((a, b) => a.price - b.price)[0];
      chosen.push(cheapest);
      runningCost = cheapest.price;
    }

    const totalProtein = chosen.reduce((acc, m) => acc + m.protein, 0);
    const totalCalories = chosen.reduce((acc, m) => acc + m.calories, 0);
    const costPerGramProtein = totalProtein > 0 ? (runningCost / totalProtein).toFixed(2) : '0.00';

    return {
      meals: chosen,
      totalCost: runningCost,
      totalProtein,
      totalCalories,
      costPerGramProtein,
      remainingBudget: Math.max(0, dailyBudget - runningCost)
    };
  }, [dailyBudget, fitnessGoal, aiDietPref]);

  // Cart Actions
  const addToCart = (item) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === item.id && i.type === item.type);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: updated[existingIndex].qty + 1
        };
        return updated;
      }
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`Added "${item.name}" to your TriBite bag`);
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      const nextQty = updated[index].qty + delta;
      if (nextQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index] = { ...updated[index], qty: nextQty };
      }
      return updated;
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const subItems = cart.filter((c) => c.type !== 'Single Meal');
    if (subItems.length > 0) {
      const newSubs = subItems.map((item, idx) => ({
        id: `SUB-HYD-${Math.floor(100 + Math.random() * 899) + idx}`,
        planName: item.name,
        remainingMeals: item.mealsCount || 6,
        totalMeals: item.mealsCount || 6,
        dropPoint: currentCluster.dropPoints[0],
        batchSlot: currentCluster.batchSlot,
        pausedToday: false,
        swappedDish: item.baseDishName || item.name
      }));
      setSubscriptions((prev) => [...newSubs, ...prev]);
    }
    setCart([]);
    setIsCartOpen(false);
    setActiveTab('subscriptions');
    showToast(`Order confirmed for ${currentCluster.name} batch window!`);
  };

  const togglePauseSubscription = (subId) => {
    setSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id !== subId) return sub;
        const nextPaused = !sub.pausedToday;
        showToast(
          nextPaused
            ? `Paused tomorrow's meal for ${sub.id}. Validity extended +1 day.`
            : `Resumed tomorrow's meal for ${sub.id}.`
        );
        return { ...sub, pausedToday: nextPaused };
      })
    );
  };

  const cycleSwapDish = (subId) => {
    setSubscriptions((prev) =>
      prev.map((sub) => {
        if (sub.id !== subId) return sub;
        const currentIdx = MEALS_CATALOG.findIndex((m) => m.name === sub.swappedDish);
        const nextMeal = MEALS_CATALOG[(currentIdx + 1) % MEALS_CATALOG.length];
        showToast(`Swapped tomorrow's meal to "${nextMeal.name}"`);
        return { ...sub, swappedDish: nextMeal.name };
      })
    );
  };

  const cartItemCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans selection:bg-[#FF6200] selection:text-white">
      {/* ====================================================================
          NON-INTRUSIVE TOAST NOTIFICATION
      ==================================================================== */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-[#0A0A0A] text-white px-4 py-3 rounded-2xl shadow-2xl border border-[#FF6200]/50 text-xs sm:text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-[#FF6200] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ====================================================================
          TOP NAVIGATION BAR & CLUSTER SELECTOR
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between py-3 gap-3">
            {/* Brand Identity with Official TriBite Logo */}
            <div className="flex items-center gap-3">
              <TriBiteLogo
                size={44}
                showBadge={true}
                className="shrink-0 shadow-md shadow-black/15 rounded-xl"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold tracking-tight text-[#0A0A0A]">
                    Tri<span className="text-[#FF6200]">Bite</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0A0A0A] text-[#FF6200] border border-neutral-800">
                    Eat Smart. Live Strong.
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-semibold tracking-wide">
                  SMART MEAL SOLUTIONS • India-First Food-Tech
                </p>
              </div>
            </div>

            {/* Right Controls: Cluster Selector + Cart Button */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              {/* Hyderabad Pilot Cluster Switcher */}
              <div className="flex items-center gap-2 bg-[#FAF9F6] border border-slate-200 rounded-xl px-3 py-1.5">
                <MapPin className="w-4 h-4 text-[#FF6200] shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 leading-none">
                    Hyderabad Pilot
                  </span>
                  <select
                    aria-label="Select Hyderabad Pilot Cluster"
                    value={selectedClusterId}
                    onChange={(e) => setSelectedClusterId(e.target.value)}
                    className="text-xs sm:text-sm font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer pr-1"
                  >
                    {HYDERABAD_CLUSTERS.map((cluster) => (
                      <option key={cluster.id} value={cluster.id}>
                        {cluster.name} ({cluster.tag})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-2 bg-[#0A0A0A] hover:bg-neutral-800 text-white px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#FF6200]" />
                <span className="hidden sm:inline">Meal Bag</span>
                <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold rounded-full bg-[#FF6200] text-white">
                  {cartItemCount}
                </span>
              </button>
            </div>
          </div>

          {/* Primary View Switcher Tabs */}
          <nav className="flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-1">
            {[
              {
                id: 'explore',
                label: 'Explore Meals & Plans',
                icon: Utensils,
                badge: '₹59–₹159'
              },
              {
                id: 'planner',
                label: 'AI Smart Meal Planner',
                icon: Sparkles,
                badge: 'Macro & Budget AI'
              },
              {
                id: 'subscriptions',
                label: 'My Subscriptions & Orders',
                icon: CalendarCheck,
                badge: `${subscriptions.length} Active`
              },
              {
                id: 'telemetry',
                label: 'Partner Kitchen & Unit Economics',
                icon: BarChart3,
                badge: 'Founder / Ops View'
              }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0A0A0A] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0A0A0A] hover:bg-orange-50/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FF6200]' : ''}`} />
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                      isActive ? 'bg-[#FF6200] text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ====================================================================
          HERO VALUE PROPOSITION BANNER
      ==================================================================== */}
      <section className="bg-gradient-to-br from-[#0A0A0A] via-[#141414] to-[#1F1209] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {/* Large Prominent Official Logo Emblem */}
              <div className="shrink-0 p-2 rounded-3xl bg-black/80 border border-neutral-800 shadow-2xl shadow-orange-500/10">
                <TriBiteLogo size={88} showBadge={false} />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-neutral-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF6200]" />
                  <span>
                    Active Pilot Cluster:{' '}
                    <strong className="text-white">{currentCluster.name}</strong> •{' '}
                    {currentCluster.activeKitchens} FSSAI-Certified Partner Kitchens
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                  Balanced, Affordable Everyday Meals —{' '}
                  <span className="text-[#FF6200]">Fuel Your Body & Budget.</span>
                </h1>
                <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
                  Built for Indian students, gym-goers, working professionals & families. Save up
                  to <strong className="text-emerald-400">24%</strong> with cluster-batched daily,
                  weekly & monthly meal subscriptions.
                </p>
              </div>
            </div>

            {/* Quick Segment Pills */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
              {[
                {
                  icon: GraduationCap,
                  title: 'Students & Hostels',
                  desc: 'Meals from ₹59 • Monthly ₹2,199',
                  filter: 'Student Budget'
                },
                {
                  icon: Dumbbell,
                  title: 'Gym & Fitness',
                  desc: '30g–44g Protein Macro Bowls',
                  filter: 'High-Protein Fitness'
                },
                {
                  icon: Building2,
                  title: 'IT & Corporate',
                  desc: '12:45 PM Zero-Fee Batch Drop',
                  filter: 'Corporate Lunch'
                },
                {
                  icon: Users,
                  title: 'Families & Home',
                  desc: 'South & North Indian Thalis',
                  filter: 'Everyday Regional'
                }
              ].map((seg) => {
                const SegIcon = seg.icon;
                return (
                  <button
                    key={seg.title}
                    onClick={() => {
                      setActiveTab('explore');
                      setGoalFilter(seg.filter);
                    }}
                    className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF6200]/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <SegIcon className="w-4 h-4 text-[#FF6200]" />
                      <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#FF6200] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <div className="text-xs font-bold text-white">{seg.title}</div>
                    <div className="text-[11px] text-neutral-400 leading-snug mt-0.5">
                      {seg.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          MAIN CONTENT ROUTER (SWITCH CASE BY ACTIVE TAB)
      ==================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ------------------------------------------------------------------
            TAB 1: EXPLORE MEALS & SUBSCRIPTION BUILDER
        ------------------------------------------------------------------ */}
        {activeTab === 'explore' && (
          <div className="space-y-10">
            {/* Filter Controls Bar */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <SlidersHorizontal className="w-4 h-4 text-[#FF6200]" />
                  <span>Filter Curated Indian Everyday Meals</span>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Cluster Batch Window:{' '}
                  <strong className="text-slate-800">{currentCluster.batchSlot}</strong> (
                  {currentCluster.deliverySaved})
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Diet Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-400 mr-1">Diet:</span>
                  {['All', 'Veg', 'Egg', 'Non-Veg'].map((diet) => (
                    <button
                      key={diet}
                      onClick={() => setDietFilter(diet)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        dietFilter === diet
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {diet}
                    </button>
                  ))}
                </div>

                {/* Meal Time Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-400 mr-1">Time:</span>
                  {['All', 'Breakfast', 'Lunch', 'Dinner'].map((time) => (
                    <button
                      key={time}
                      onClick={() => setMealTimeFilter(time)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        mealTimeFilter === time
                          ? 'bg-[#FF6200] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                {/* Goal Filter */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 shrink-0">Goal:</span>
                  <select
                    value={goalFilter}
                    onChange={(e) => setGoalFilter(e.target.value)}
                    className="w-full bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none"
                  >
                    <option value="All">All Customer Goals</option>
                    <option value="Student Budget">Student Budget (₹59–₹99)</option>
                    <option value="High-Protein Fitness">High-Protein Fitness (30g+)</option>
                    <option value="Corporate Lunch">Corporate Lunch</option>
                    <option value="Everyday Regional">Everyday Regional</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Meal Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredMeals.map((meal) => (
                <div
                  key={meal.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:border-[#FF6200]/50 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          meal.diet === 'Veg'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : meal.diet === 'Egg'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        ● {meal.diet} • {meal.mealTime}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-orange-50 text-[#FF6200]">
                        {meal.badge}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-base text-slate-900 leading-snug">
                      {meal.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {meal.description}
                    </p>

                    {/* Macro Telemetry Pill Bar */}
                    <div className="grid grid-cols-3 gap-1.5 mt-4 p-2.5 rounded-xl bg-[#FAF9F6] border border-slate-100 text-center">
                      <div>
                        <div className="text-xs font-extrabold text-[#FF6200]">
                          {meal.protein}g
                        </div>
                        <div className="text-[10px] font-semibold text-slate-400">Protein</div>
                      </div>
                      <div className="border-x border-slate-200">
                        <div className="text-xs font-extrabold text-slate-800">
                          {meal.calories}
                        </div>
                        <div className="text-[10px] font-semibold text-slate-400">kcal</div>
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-slate-800">{meal.carbs}g</div>
                        <div className="text-[10px] font-semibold text-slate-400">Carbs</div>
                      </div>
                    </div>

                    <div className="mt-3 text-[11px] text-slate-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{meal.kitchen}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-lg font-extrabold text-slate-900">₹{meal.price}</span>
                      <span className="text-[11px] text-slate-400 ml-1">/ meal</span>
                    </div>
                    <button
                      onClick={() =>
                        addToCart({
                          id: meal.id,
                          name: meal.name,
                          price: meal.price,
                          type: 'Single Meal'
                        })
                      }
                      className="inline-flex items-center gap-1.5 bg-[#0A0A0A] hover:bg-[#FF6200] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Meal</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* ================================================================
                FLEXIBLE SUBSCRIPTION BUILDER (DAILY / WEEKLY / MONTHLY)
            ================================================================ */}
            <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-[#0A0A0A] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800">
                <div className="flex items-center gap-3.5">
                  <TriBiteLogo size={42} showBadge={false} className="shrink-0" />
                  <div>
                    <span className="text-xs uppercase tracking-wider font-bold text-[#FF6200]">
                      TriBite Recurring Meal Engine
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold">
                      Build Your Custom TriBite Subscription
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-neutral-300">
                  Pause any day with 1 tap • Swap dishes anytime • Zero batch delivery fee
                </p>
              </div>

              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Step 1 & 2 Controls */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2.5">
                      1. Choose Subscription Cadence
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {SUBSCRIPTION_TIERS.map((tier) => {
                        const active = tier.id === selectedTierId;
                        return (
                          <button
                            key={tier.id}
                            onClick={() => setSelectedTierId(tier.id)}
                            className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                              active
                                ? 'border-[#FF6200] bg-orange-50/40'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="text-[11px] font-extrabold text-[#FF6200]">
                              {tier.tag}
                            </div>
                            <div className="text-base font-extrabold text-slate-900 mt-0.5">
                              {tier.name}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">
                              {tier.durationDays} {tier.durationDays === 1 ? 'Day' : 'Days'}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
                        2. Select Primary Anchor Meal
                      </label>
                      <select
                        value={selectedBaseMealId}
                        onChange={(e) => setSelectedBaseMealId(e.target.value)}
                        className="w-full bg-[#FAF9F6] border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-800 focus:outline-none"
                      >
                        {MEALS_CATALOG.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.name} (₹{m.price} • {m.protein}g P)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
                        3. Meals Per Day
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          { count: 1, label: '1 Meal / Day (Lunch)' },
                          { count: 2, label: '2 Meals / Day (L + D)' }
                        ].map((opt) => (
                          <button
                            key={opt.count}
                            onClick={() => setMealsPerDay(opt.count)}
                            className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              mealsPerDay === opt.count
                                ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                                : 'bg-white text-slate-700 border-slate-200'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Subscription Summary Card */}
                <div className="lg:col-span-5 bg-[#FAF9F6] rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        Subscription Summary
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        Effective ₹{subscriptionCalculation.effectivePerMeal}/meal
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-900 mt-2">
                      {subscriptionCalculation.tier.name} ({subscriptionCalculation.totalMeals}{' '}
                      Meals)
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Anchor Dish: <strong>{subscriptionCalculation.baseMeal.name}</strong>
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {subscriptionCalculation.tier.perks.map((perk) => (
                        <li
                          key={perk}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6200]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200">
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-xs font-bold text-slate-500">Total Plan Price</span>
                      <div className="text-right">
                        {subscriptionCalculation.discountAmount > 0 && (
                          <span className="text-xs line-through text-slate-400 mr-2">
                            ₹{subscriptionCalculation.rawTotal}
                          </span>
                        )}
                        <span className="text-2xl font-extrabold text-slate-900">
                          ₹{subscriptionCalculation.finalTotal}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        addToCart({
                          id: `sub-${subscriptionCalculation.tier.id}-${subscriptionCalculation.baseMeal.id}-${mealsPerDay}`,
                          name: `${subscriptionCalculation.tier.name} • ${subscriptionCalculation.baseMeal.name}`,
                          price: subscriptionCalculation.finalTotal,
                          type: 'Subscription',
                          mealsCount: subscriptionCalculation.totalMeals,
                          baseDishName: subscriptionCalculation.baseMeal.name
                        })
                      }
                      className="w-full py-3 px-4 rounded-xl bg-[#FF6200] hover:bg-[#e05600] text-white font-extrabold text-sm shadow-md shadow-orange-500/20 transition-all cursor-pointer"
                    >
                      Add Subscription to Bag • ₹{subscriptionCalculation.finalTotal}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------
            TAB 2: AI SMART MEAL & BUDGET PLANNER
        ------------------------------------------------------------------ */}
        {activeTab === 'planner' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6 h-fit">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-[#0A0A0A] text-[#FF6200]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    TriBite Macro & Budget Optimizer
                  </h2>
                  <p className="text-xs text-slate-500">
                    AI-assisted daily meal allocation tailored to Indian budgets
                  </p>
                </div>
              </div>

              {/* Daily Budget Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Target Daily Food Budget
                  </label>
                  <span className="text-lg font-extrabold text-[#FF6200]">₹{dailyBudget}/day</span>
                </div>
                <input
                  type="range"
                  min={120}
                  max={420}
                  step={10}
                  value={dailyBudget}
                  onChange={(e) => setDailyBudget(Number(e.target.value))}
                  className="w-full accent-[#FF6200] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-semibold mt-1">
                  <span>₹120 (Hostel Budget)</span>
                  <span>₹250 (Balanced)</span>
                  <span>₹420 (Athlete)</span>
                </div>
              </div>

              {/* Fitness Goal Selector */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                  Primary Nutrition Objective
                </label>
                <div className="space-y-2">
                  {[
                    'Muscle & High Protein',
                    'Balanced Office Energy',
                    'Student Max-Savings'
                  ].map((goal) => (
                    <button
                      key={goal}
                      onClick={() => setFitnessGoal(goal)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        fitnessGoal === goal
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                          : 'bg-[#FAF9F6] text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary Preference */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                  Dietary Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['All', 'Veg', 'Egg & Veg'].map((pref) => (
                    <button
                      key={pref}
                      onClick={() => setAiDietPref(pref)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        aiDietPref === pref
                          ? 'bg-[#FF6200] text-white border-[#FF6200]'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Generated Daily Schedule */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-[#0A0A0A] text-white rounded-3xl p-6 border border-neutral-800">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-800">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF6200]">
                      Recommended Daily Stack
                    </span>
                    <h3 className="text-xl font-extrabold mt-0.5">
                      {aiMealPlan.meals.length} Curated Meals • ₹{aiMealPlan.totalCost}/day
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <div className="text-lg font-extrabold text-emerald-400">
                        {aiMealPlan.totalProtein}g
                      </div>
                      <div className="text-[11px] text-neutral-400">Daily Protein</div>
                    </div>
                    <div>
                      <div className="text-lg font-extrabold text-white">
                        ₹{aiMealPlan.costPerGramProtein}
                      </div>
                      <div className="text-[11px] text-neutral-400">Per Gram Protein</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {aiMealPlan.meals.map((meal) => (
                    <div
                      key={meal.id}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-4"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase text-[#FF6200]">
                          {meal.mealTime} • {meal.diet}
                        </span>
                        <h4 className="font-bold text-sm sm:text-base text-white">{meal.name}</h4>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          {meal.protein}g Protein • {meal.calories} kcal
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-base font-extrabold text-white">₹{meal.price}</div>
                        <button
                          onClick={() =>
                            addToCart({
                              id: meal.id,
                              name: meal.name,
                              price: meal.price,
                              type: 'Single Meal'
                            })
                          }
                          className="mt-1 text-xs font-bold text-[#FF6200] hover:underline cursor-pointer"
                        >
                          + Add Single
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-neutral-400">
                    Unspent daily buffer: <strong className="text-white">₹{aiMealPlan.remainingBudget}</strong> • Subscribe weekly to save an extra 16%.
                  </p>
                  <button
                    onClick={() =>
                      addToCart({
                        id: `ai-weekly-${dailyBudget}-${fitnessGoal}`,
                        name: `AI 6-Day Smart Plan (${aiMealPlan.totalProtein}g Protein/day)`,
                        price: Math.round(aiMealPlan.totalCost * 6 * 0.84),
                        type: 'Subscription',
                        mealsCount: aiMealPlan.meals.length * 6,
                        baseDishName: aiMealPlan.meals[0]?.name || 'Custom AI Stack'
                      })
                    }
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#FF6200] hover:bg-[#e05600] text-white font-extrabold text-xs sm:text-sm transition-all cursor-pointer"
                  >
                    Subscribe Weekly Stack • ₹{Math.round(aiMealPlan.totalCost * 6 * 0.84)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            TAB 3: MY SUBSCRIPTIONS & LIVE BATCH DELIVERY TRACKER
        ------------------------------------------------------------------ */}
        {activeTab === 'subscriptions' && (
          <div className="space-y-8">
            {/* Live Batch Delivery Telemetry Bar */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <TriBiteLogo size={44} showBadge={true} className="shrink-0 rounded-xl" />
                  <div>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-orange-50 text-[#FF6200] text-xs font-bold mb-1">
                      <span className="w-2 h-2 rounded-full bg-[#FF6200] animate-pulse" />
                      <span>Live Cluster Batch Tracking • {currentCluster.name}</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      Today’s Lunch Batch Dispatch (#BATCH-HYD-1245)
                    </h2>
                  </div>
                </div>

                <button
                  onClick={() => setBatchStep((prev) => (prev + 1) % 4)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition-all cursor-pointer self-start sm:self-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#FF6200]" />
                  <span>Simulate Next Logistics Stage</span>
                </button>
              </div>

              {/* 4-Stage Partner Kitchen Pipeline */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {[
                  {
                    step: 0,
                    title: '1. Batch Cutoff Locked',
                    desc: '10:30 AM • 42 cluster meals aggregated'
                  },
                  {
                    step: 1,
                    title: '2. FSSAI Kitchen Prep',
                    desc: '11:15 AM • Standardized macro portions sealed'
                  },
                  {
                    step: 2,
                    title: '3. Insulated Van Dispatch',
                    desc: '12:20 PM • En route to ' + currentCluster.dropPoints[0]
                  },
                  {
                    step: 3,
                    title: '4. Hub Drop Completed',
                    desc: '12:45 PM • OTP verified at drop point'
                  }
                ].map((stage) => {
                  const completed = stage.step <= batchStep;
                  return (
                    <div
                      key={stage.step}
                      className={`p-4 rounded-2xl border transition-all ${
                        completed
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                          : 'bg-[#FAF9F6] text-slate-500 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <Truck
                          className={`w-4 h-4 ${
                            completed ? 'text-[#FF6200]' : 'text-slate-400'
                          }`}
                        />
                        {completed && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <div className="text-xs font-extrabold">{stage.title}</div>
                      <div
                        className={`text-[11px] mt-1 ${
                          completed ? 'text-neutral-300' : 'text-slate-400'
                        }`}
                      >
                        {stage.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Subscription Passes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subscriptions.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <TriBiteLogo
                          size={38}
                          showBadge={true}
                          className="shrink-0 rounded-xl mt-0.5"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-400">{sub.id}</span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                sub.pausedToday
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {sub.pausedToday ? 'Paused Tomorrow' : 'Active'}
                            </span>
                          </div>
                          <h3 className="font-extrabold text-base text-slate-900 mt-1">
                            {sub.planName}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Drop: <strong>{sub.dropPoint}</strong> • {sub.batchSlot}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-3.5 rounded-2xl bg-[#FAF9F6] border border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-slate-400 block">
                          Tomorrow’s Scheduled Dish
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-slate-800">
                          {sub.swappedDish}
                        </span>
                      </div>
                      <span className="text-xs font-extrabold text-[#FF6200] shrink-0">
                        {sub.remainingMeals}/{sub.totalMeals} left
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      onClick={() => togglePauseSubscription(sub.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800 transition-all cursor-pointer"
                    >
                      {sub.pausedToday ? (
                        <>
                          <PlayCircle className="w-4 h-4 text-emerald-600" />
                          <span>Resume Tomorrow</span>
                        </>
                      ) : (
                        <>
                          <PauseCircle className="w-4 h-4 text-amber-600" />
                          <span>Pause Tomorrow (+1 Credit)</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => cycleSwapDish(sub.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0A0A0A] hover:bg-[#FF6200] text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Swap Dish</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            TAB 4: PARTNER KITCHEN & UNIT ECONOMICS (FOUNDER / INVESTOR TELEMETRY)
        ------------------------------------------------------------------ */}
        {activeTab === 'telemetry' && (
          <div className="space-y-8">
            {/* Top KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Pilot Target Volume',
                  value: '100 Meals/Day',
                  sub: '26 Operating Days = ₹3.12L GMV',
                  icon: Flame
                },
                {
                  label: 'Blended Average Order Value',
                  value: '₹120.00',
                  sub: '₹59 Student to ₹159 Fitness',
                  icon: IndianRupee
                },
                {
                  label: 'Contribution Margin / Meal',
                  value: '₹28.50 (23.7%)',
                  sub: 'Enabled by Batch Hub Logistics',
                  icon: TrendingUp
                },
                {
                  label: 'Seed Capital Ask',
                  value: '₹25.0 Lakhs',
                  sub: 'Asset-Light Partner Kitchen Model',
                  icon: Award
                }
              ].map((kpi) => {
                const KpiIcon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-400">{kpi.label}</span>
                      <KpiIcon className="w-4 h-4 text-[#FF6200]" />
                    </div>
                    <div className="text-2xl font-extrabold text-slate-900 mt-2">{kpi.value}</div>
                    <div className="text-xs font-semibold text-emerald-700 mt-1">{kpi.sub}</div>
                  </div>
                );
              })}
            </div>

            {/* Unit Economics Breakdown & ₹25L Seed Allocation */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Per-Meal Unit Economics (₹120 AOV) */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900">
                  Per-Meal Unit Economics (₹120 Blended AOV)
                </h3>
                <p className="text-xs text-slate-500">
                  How hyperlocal batch drops protect margins on affordable Indian meals compared to
                  single-rider delivery:
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    { label: 'Partner Kitchen Food & Prep Share', amount: '₹62.00', pct: 52 },
                    { label: 'Tamper-Evident Macro Packaging', amount: '₹9.50', pct: 8 },
                    {
                      label: 'Cluster Batch Delivery (30 meals/van)',
                      amount: '₹11.00',
                      pct: 9
                    },
                    { label: 'Payment Gateway & Ops Overhead', amount: '₹9.00', pct: 7.5 },
                    {
                      label: 'Net Contribution Margin per Meal',
                      amount: '₹28.50',
                      pct: 23.5,
                      highlight: true
                    }
                  ].map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className={row.highlight ? 'text-[#FF6200]' : 'text-slate-700'}>
                          {row.label}
                        </span>
                        <span className={row.highlight ? 'text-[#FF6200]' : 'text-slate-900'}>
                          {row.amount} ({row.pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${row.pct}%` }}
                          className={`h-full rounded-full ${
                            row.highlight ? 'bg-[#FF6200]' : 'bg-[#0A0A0A]'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ₹25,00,000 Seed Funding Allocation */}
              <div className="lg:col-span-6 bg-[#0A0A0A] text-white rounded-3xl p-6 border border-neutral-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold">₹25,00,000 Seed Allocation Plan</h3>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FF6200] text-white">
                    Hyderabad Pilot → Scale
                  </span>
                </div>
                <p className="text-xs text-neutral-400">
                  Capital-efficient deployment focused on partner kitchen onboarding, campus/gym
                  acquisition, and subscription tech:
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    {
                      bucket: 'Operations & Partner Kitchen SOPs',
                      amount: '₹7,50,000',
                      pct: '30%'
                    },
                    {
                      bucket: 'Technology Platform & Subscription Engine',
                      amount: '₹5,00,000',
                      pct: '20%'
                    },
                    {
                      bucket: 'Campus, Gym & Corporate Acquisition',
                      amount: '₹5,00,000',
                      pct: '20%'
                    },
                    { bucket: 'Core Founding Team & Admin', amount: '₹3,75,000', pct: '15%' },
                    {
                      bucket: 'Working Capital & Contingency',
                      amount: '₹3,75,000',
                      pct: '15%'
                    }
                  ].map((item) => (
                    <div
                      key={item.bucket}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-neutral-200">
                        {item.bucket}
                      </span>
                      <div className="text-right shrink-0">
                        <span className="text-xs sm:text-sm font-extrabold text-white">
                          {item.amount}
                        </span>
                        <span className="ml-2 text-xs font-bold text-[#FF6200]">{item.pct}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================
          SLIDE-OVER CART & CHECKOUT DRAWER
      ==================================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-[#0A0A0A] text-white">
              <div className="flex items-center gap-2.5">
                <TriBiteLogo size={32} showBadge={false} />
                <div>
                  <h3 className="font-extrabold text-base">Your TriBite Meal Bag</h3>
                  <p className="text-[11px] text-neutral-400">
                    Cluster: {currentCluster.name} ({currentCluster.batchSlot})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl hover:bg-white/10 text-neutral-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-2">
                  <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">Your meal bag is empty</p>
                  <p className="text-xs text-slate-400">
                    Add individual meals or build a weekly/monthly plan to get started.
                  </p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="p-4 rounded-2xl bg-[#FAF9F6] border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-[10px] uppercase font-extrabold text-[#FF6200]">
                        {item.type}
                      </span>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">
                        {item.name}
                      </h4>
                      <div className="text-xs font-bold text-slate-600 mt-1">
                        ₹{item.price * item.qty}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-2 py-1">
                      <button
                        onClick={() => updateCartQty(idx, -1)}
                        className="p-1 text-slate-600 hover:text-[#FF6200] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-extrabold w-4 text-center">{item.qty}</span>
                      <button
                        onClick={() => updateCartQty(idx, 1)}
                        className="p-1 text-slate-600 hover:text-[#FF6200] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-[#FAF9F6] space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Cluster Batch Delivery Fee</span>
                  <span className="font-bold text-emerald-700">FREE (₹0)</span>
                </div>
                <div className="flex items-center justify-between text-base font-extrabold text-slate-900">
                  <span>Total Payable</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#FF6200] hover:bg-[#e05600] text-white font-extrabold text-sm shadow-lg shadow-orange-500/20 transition-all cursor-pointer"
                >
                  Confirm Batch Order • ₹{cartSubtotal}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="border-t border-neutral-800 bg-[#0A0A0A] text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-3">
            <TriBiteLogo size={32} showBadge={false} />
            <span className="font-extrabold text-white text-sm">
              Tri<span className="text-[#FF6200]">Bite</span>
            </span>
            <span>•</span>
            <span>Smart Meal Solutions • Eat Smart. Live Strong.</span>
          </div>
          <div>
            Full-Stack Product Prototype • B2C Subscriptions + B2B Institutional Meal Tech
          </div>
        </div>
      </footer>
    </div>
  );
}
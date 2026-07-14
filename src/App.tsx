import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Dumbbell,
  Activity,
  Flame,
  Zap,
  Music,
  Shield,
  Apple,
  Sparkles,
  Smile,
  HeartPulse,
  UserCheck,
  Star,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Copy,
  Check,
  ChevronRight,
  Info,
  Calendar,
  Award,
  ChevronDown,
  Navigation,
  ThumbsUp,
  X,
  Menu
} from 'lucide-react';
import { Service, Plan, Review, OperatingHour } from './types';
// @ts-ignore
import heroBg from './assets/images/gym_hero_bg_1784024954688.jpg';

// Core Data Definitions
const SERVICES: Service[] = [
  {
    id: 'weight-training',
    name: 'Weight Training',
    category: 'strength',
    description: 'Structured resistance splits leveraging high-end free weights, advanced cable systems, and precision biomechanical machines to build power, form, and size.',
    iconName: 'Dumbbell'
  },
  {
    id: 'crossfit',
    name: 'CrossFit',
    category: 'strength',
    description: 'High-intensity functional movements scaled for all levels. Combines elements of Olympic lifting, gymnastics, and high-energy athletic cardiovascular conditioning.',
    iconName: 'Flame'
  },
  {
    id: 'hiit',
    name: 'HIIT Exercise Classes',
    category: 'strength',
    description: 'Rapid bursts of maximum metabolic effort paired with brief, calculated recovery intervals. Optimized for efficient calorie burning and dynamic stamina.',
    iconName: 'Zap'
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    category: 'strength',
    description: 'One-on-one professional guidance with a certified coach. Includes bespoke workout splits, real-time posture correction, and accelerated goal tracking.',
    iconName: 'UserCheck'
  },
  {
    id: 'aerobics',
    name: 'Aerobics',
    category: 'group',
    description: 'Choreographed cardiovascular group sessions combining traditional aerobics steps with high-tempo music to challenge your endurance, speed, and rhythm.',
    iconName: 'Activity'
  },
  {
    id: 'dance-fitness',
    name: 'Dance Fitness Classes',
    category: 'group',
    description: 'Cardio-packed rhythmic dance sessions designed to get your heart rate up, tone core muscles, and release endorphins. Feel the rhythm and burn the stress away.',
    iconName: 'Music'
  },
  {
    id: 'kickboxing',
    name: 'Kickboxing',
    category: 'group',
    description: 'High-energy martial arts drill incorporating punching, kicking, and footwork. Promotes fat burning, muscular toning, self-defense basics, and total confidence.',
    iconName: 'Shield'
  },
  {
    id: 'yoga',
    name: 'Yoga Classes',
    category: 'group',
    description: 'A holistic blend of Hatha and Vinyasa flow, intentional breathing patterns, and stretching routines to restore mental balance, core stability, and structural mobility.',
    iconName: 'Sparkles'
  },
  {
    id: 'zumba',
    name: 'Zumba',
    category: 'group',
    description: 'Vibrant Latin and international rhythms fused with low-intensity and high-intensity interval training. Designed for a full-body fitness dance party.',
    iconName: 'Smile'
  },
  {
    id: 'nutrition',
    name: 'Nutrition Consulting',
    category: 'wellness',
    description: 'Personalized dietary blueprints, custom macronutrient breakdowns, and metabolic guidance to fuel your workouts and accelerate body composition results.',
    iconName: 'Apple'
  },
  {
    id: 'rehab',
    name: 'Rehab Exercise',
    category: 'wellness',
    description: 'Targeted corrective exercises focusing on muscle imbalances, physical rehabilitation, joint recovery, and dynamic structural alignment after injuries.',
    iconName: 'HeartPulse'
  },
  {
    id: 'health-camp',
    name: 'Health Checkup Camp',
    category: 'wellness',
    description: 'Regular clinical assessments including body fat indexing (BMI), blood pressure metrics, cardio diagnostics, and preventive fitness profiling for members.',
    iconName: 'Activity'
  }
];

const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Basic Monthly Pass',
    pricePerMonth: 1200,
    popular: false,
    description: 'Perfect for self-guided lifters focused purely on heavy weights and machine training.',
    features: [
      'Unlimited Gym Floor Access',
      'Full Weight Training Equipment',
      'Locker & Shower Access',
      'Free Fitness Assessment'
    ]
  },
  {
    id: 'elite',
    name: 'Elite All-Access Pass',
    pricePerMonth: 2200,
    popular: true,
    description: 'Our most comprehensive plan. Unleash your full potential with all-access benefits.',
    features: [
      'Everything in Basic Pass',
      'Unlimited Group Classes (Aerobics, Zumba, Yoga, Kickboxing)',
      'CrossFit Arena Access & Classes',
      '2 HIIT Training Sessions per week',
      'Priority Booking for Health Camps'
    ]
  },
  {
    id: 'vip',
    name: 'Personal Training VIP',
    pricePerMonth: 4200,
    popular: false,
    description: 'The ultimate fitness transformation package with direct expert accountability.',
    features: [
      'Everything in Elite Pass',
      'Dedicated 1-on-1 Personal Trainer',
      '3 Specialized PT Sessions per week',
      'Customized Nutrition Plans',
      'Bi-weekly Health Diagnostics & BMI'
    ]
  }
];

const OPERATING_HOURS: OperatingHour[] = [
  { day: 'Tuesday', hours: '6:00 am – 11:00 pm' },
  { day: 'Wednesday', hours: '6:00 am – 11:00 pm' },
  { day: 'Thursday', hours: '6:00 am – 11:00 pm' },
  { day: 'Friday', hours: '6:00 am – 11:00 pm' },
  { day: 'Saturday', hours: '6:00 am – 11:00 pm' },
  { day: 'Sunday', hours: '9:00 am – 1:00 am' },
  { day: 'Monday', hours: '6:00 am – 11:00 pm' }
];

const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Arijit Sen',
    rating: 5,
    date: '1 week ago',
    comment: 'Best gym in the Phoolbagan/Beleghata area! The CrossFit setup is top-notch and the space is extremely clean. Personal trainers are highly knowledgeable, especially for strength training.',
    role: 'Member since 2024'
  },
  {
    id: '2',
    name: 'Priya Chakraborty',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Absolutely love their Zumba and Dance fitness classes! The atmosphere is electric and high-energy. Instructors make sure everyone stays motivated. Also, the checkup camp was very helpful.',
    role: 'Group Class Regular'
  },
  {
    id: '3',
    name: 'Vikram Singh',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Rehab exercise program helped me recover from my shoulder injury safely. The custom nutrition consulting paired with weight training completely changed my fitness routine. Highly recommended!',
    role: 'VIP Training Member'
  },
  {
    id: '4',
    name: 'Sneha Shaw',
    rating: 4.8,
    date: '1 month ago',
    comment: 'Great equipment, helpful staff, and wonderful community vibe. The Sunday hours (9 am to 1 am!) are a lifesaver for people who work late shifts. Worth every rupee!',
    role: 'Fitness Enthusiast'
  }
];

// Icon Mapper Component
const IconMapper = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'Dumbbell': return <Dumbbell className={className} />;
    case 'Flame': return <Flame className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'UserCheck': return <UserCheck className={className} />;
    case 'Activity': return <Activity className={className} />;
    case 'Music': return <Music className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Smile': return <Smile className={className} />;
    case 'Apple': return <Apple className={className} />;
    case 'HeartPulse': return <HeartPulse className={className} />;
    default: return <Dumbbell className={className} />;
  }
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'strength' | 'group' | 'wellness'>('all');
  const [copiedText, setCopiedText] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('elite');
  
  // Custom Plan Builder States
  const [calcDuration, setCalcDuration] = useState<number>(3); // Months: 1, 3, 6, 12
  const [calcGroupClasses, setCalcGroupClasses] = useState<boolean>(true);
  const [calcPT, setCalcPT] = useState<boolean>(false);
  const [calcNutrition, setCalcNutrition] = useState<boolean>(false);
  
  // Live operating hours state
  const [currentTimeIST, setCurrentTimeIST] = useState<{ weekday: string; hours: number; minutes: number; text: string }>({
    weekday: 'Tuesday',
    hours: 10,
    minutes: 0,
    text: ''
  });
  const [isGymOpenStatus, setIsGymOpenStatus] = useState<{ open: boolean; nextStatusText: string }>({
    open: true,
    nextStatusText: 'Closes at 11:00 PM'
  });

  // Modal / Contact triggers
  const [quickInquiryMessage, setQuickInquiryMessage] = useState('');
  const [isQuickInquiryOpen, setIsQuickInquiryOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Update live clock and calculate status in Kolkata (IST)
  useEffect(() => {
    const updateTimeAndStatus = () => {
      try {
        const dateStr = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
        const kolkataDate = new Date(dateStr);
        const weekday = kolkataDate.toLocaleString("en-US", { weekday: "long" });
        const hours = kolkataDate.getHours();
        const minutes = kolkataDate.getMinutes();
        
        const pad = (num: number) => num.toString().padStart(2, '0');
        const clockText = `${pad(hours % 12 || 12)}:${pad(minutes)} ${hours >= 12 ? 'PM' : 'AM'} IST`;

        setCurrentTimeIST({
          weekday,
          hours,
          minutes,
          text: clockText
        });

        // Calculate Open/Closed Status
        let open = false;
        let nextStatusText = '';

        if (weekday === 'Sunday') {
          // Sunday: 9:00 am to 1:00 am Monday
          if (hours >= 9) {
            open = true;
            nextStatusText = 'Open today until 1:00 AM (Monday morning)';
          } else {
            open = false;
            nextStatusText = 'Opens at 9:00 AM today';
          }
        } else if (weekday === 'Monday') {
          // Monday: 6:00 am to 11:00 pm (plus Sunday midnight 12:00 am to 1:00 am)
          if (hours >= 0 && hours < 1) {
            open = true;
            nextStatusText = 'Closing at 1:00 AM (Sunday Carryover)';
          } else if (hours >= 6 && hours < 23) {
            open = true;
            nextStatusText = 'Closes tonight at 11:00 PM';
          } else if (hours >= 1 && hours < 6) {
            open = false;
            nextStatusText = 'Opens morning at 6:00 AM';
          } else {
            open = false;
            nextStatusText = 'Opens Tuesday morning at 6:00 AM';
          }
        } else {
          // Tue, Wed, Thu, Fri, Sat: 6:00 am to 11:00 pm
          if (hours >= 6 && hours < 23) {
            open = true;
            nextStatusText = 'Closes tonight at 11:00 PM';
          } else if (hours < 6) {
            open = false;
            nextStatusText = `Opens today at 6:00 AM`;
          } else {
            const nextDay = weekday === 'Saturday' ? 'Sunday (opens 9:00 AM)' : 'tomorrow at 6:00 AM';
            open = false;
            nextStatusText = `Closed now. Opens ${nextDay}`;
          }
        }

        setIsGymOpenStatus({ open, nextStatusText });
      } catch (err) {
        // Fallback if timezone lookup is not fully supported in simple client environments
        const fallbackHours = new Date().getHours();
        const isOpenFallback = fallbackHours >= 6 && fallbackHours < 23;
        setIsGymOpenStatus({
          open: isOpenFallback,
          nextStatusText: isOpenFallback ? 'Closes at 11:00 PM' : 'Opens at 6:00 AM'
        });
      }
    };

    updateTimeAndStatus();
    const interval = setInterval(updateTimeAndStatus, 30000); // update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // WhatsApp helper
  const triggerWhatsApp = (messageText: string) => {
    const cleanNumber = '918697416184';
    const encoded = encodeURIComponent(messageText);
    const url = `https://wa.me/${cleanNumber}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const copyNumberToClipboard = () => {
    navigator.clipboard.writeText('8697416184');
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Pricing calculations for custom builder
  const baseMonthlyRate = 1200;
  const groupAddOnRate = calcGroupClasses ? 500 : 0;
  const ptAddOnRate = calcPT ? 1500 : 0;
  const nutritionAddOnRate = calcNutrition ? 800 : 0;

  const rawMonthlyRate = baseMonthlyRate + groupAddOnRate + ptAddOnRate + nutritionAddOnRate;
  
  // Apply discounts based on selected term duration
  let discountPercentage = 0;
  if (calcDuration === 3) discountPercentage = 10;
  else if (calcDuration === 6) discountPercentage = 20;
  else if (calcDuration === 12) discountPercentage = 35;

  const actualMonthlyRate = Math.round(rawMonthlyRate * (1 - discountPercentage / 100));
  const calcTotalPrice = actualMonthlyRate * calcDuration;

  // Filter services
  const filteredServices = SERVICES.filter(service => {
    if (activeCategory === 'all') return true;
    return service.category === activeCategory;
  });

  return (
    <div className="bg-brand-dark min-h-screen text-gray-100 flex flex-col selection:bg-brand-primary selection:text-white antialiased">
      
      {/* 1. Header / Navbar */}
      <header className="sticky top-0 z-40 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-brand-primary flex items-center justify-center glow-btn shrink-0">
              <Dumbbell className="w-5 h-5 sm:w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-base min-[390px]:text-lg sm:text-xl md:text-2xl font-bold font-display tracking-tight text-white flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
                FITNESS <span className="text-brand-primary font-black">ADDICTION</span> <span className="hidden min-[450px]:inline">STUDIO</span>
              </span>
              <p className="text-[9px] sm:text-xs text-gray-400 font-mono tracking-widest uppercase">Phoolbagan • Kolkata</p>
            </div>
          </div>

          {/* Center Info Badge (desktop) */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-2 bg-brand-card px-3.5 py-1.5 rounded-full border border-brand-border text-xs">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="font-semibold text-gray-200">4.8 Rating</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400">803 Reviews</span>
            </div>
            
            <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors ${
              isGymOpenStatus.open 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isGymOpenStatus.open ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
              <span>{isGymOpenStatus.open ? 'OPEN NOW' : 'CLOSED NOW'}</span>
              <span className="text-gray-500/50">•</span>
              <span>{isGymOpenStatus.nextStatusText}</span>
            </div>
          </div>

          {/* Main CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a 
              href="tel:8697416184" 
              className="hidden sm:flex p-2.5 rounded-xl border border-brand-border hover:border-brand-primary/50 text-gray-300 hover:text-brand-primary transition-colors duration-200"
              title="Call gym"
              id="header_call_btn"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => triggerWhatsApp("Hi! I would like to inquire about joining the gym and current membership pricing plans.")}
              className="hidden md:flex bg-brand-accent hover:bg-emerald-600 text-brand-dark font-semibold px-4 py-2.5 rounded-xl items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer text-sm font-sans"
              id="header_whatsapp_btn"
            >
              <MessageCircle className="w-4 h-4 fill-brand-dark" />
              <span className="hidden sm:inline">Join Today</span>
            </button>

            {/* 3 Line Bar Navigation Toggle */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="p-2 sm:p-2.5 rounded-xl border border-brand-border bg-brand-card/80 hover:border-brand-primary/50 text-gray-200 hover:text-brand-primary transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 font-sans text-xs font-semibold uppercase"
              title="Open Navigation"
              id="header_menu_btn"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>

        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative min-h-[85vh] sm:min-h-[80vh] flex items-center justify-center overflow-hidden py-16">
        
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Fitness Addiction Studio Gym Floor" 
            className="w-full h-full object-cover opacity-35 object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-brand-dark" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          
          {/* Tagline / Mini-Header */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/30 px-4 py-2 rounded-full text-brand-primary text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6"
          >
            <Award className="w-4 h-4" />
            Beleghata's Best Gym & Fitness Studio
          </motion.div>

          {/* Main Display Typography */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl min-[360px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-display tracking-tight text-white max-w-4xl leading-[1.2] sm:leading-[1.1] mb-6"
          >
            DISCOVER THE POWER <br />
            OF A <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-orange-400 text-glow-primary">FITTER YOU</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-8"
          >
            Transform your health at Phoolbagan's premier fitness destination. From functional weight training and intense CrossFit to high-energy Zumba and restorative Yoga.
          </motion.p>

          {/* Dynamic Mobile Status (Only on smaller screens) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-2.5 mb-8 lg:hidden"
          >
            <div className="flex flex-wrap justify-center items-center gap-3">
              <div className="flex items-center gap-1.5 bg-brand-card/90 border border-brand-border px-3.5 py-1.5 rounded-full text-xs">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="font-semibold text-gray-200">4.8 Rating</span>
                <span className="text-gray-500">(803 Reviews)</span>
              </div>
              <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${
                isGymOpenStatus.open 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isGymOpenStatus.open ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                <span>{isGymOpenStatus.open ? 'OPEN NOW' : 'CLOSED NOW'}</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 font-mono">{isGymOpenStatus.nextStatusText}</p>
          </motion.div>

          {/* Action Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a 
              href="#membership-plan-builder"
              className="bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-base px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] glow-btn"
              id="hero_pricing_cta"
            >
              Explore Membership Plans
              <ChevronRight className="w-5 h-5" />
            </a>

            <button
              onClick={() => triggerWhatsApp("Hi! I live near Beleghata and I'm looking to join your fitness studio. Please share details on membership costs, registration fee, and timings.")}
              className="bg-brand-card border border-brand-border hover:border-brand-accent/50 text-white hover:text-brand-accent font-semibold text-base px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300"
              id="hero_whatsapp_cta"
            >
              <MessageCircle className="w-5 h-5 text-brand-accent fill-brand-accent" />
              Chat Live on WhatsApp
            </button>
          </motion.div>

          {/* Trust Elements */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full mt-16 pt-8 border-t border-brand-border/40"
          >
            <div className="text-left bg-brand-card/30 p-3 rounded-xl border border-brand-border/20 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-extrabold text-white block font-display">4.8★</span>
              <span className="text-xs text-gray-400">Google Business Rating</span>
            </div>
            <div className="text-left bg-brand-card/30 p-3 rounded-xl border border-brand-border/20 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-extrabold text-white block font-display">803+</span>
              <span className="text-xs text-gray-400">Verified Client Reviews</span>
            </div>
            <div className="text-left bg-brand-card/30 p-3 rounded-xl border border-brand-border/20 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-extrabold text-white block font-display">12+</span>
              <span className="text-xs text-gray-400">Gym Activity Services</span>
            </div>
            <div className="text-left bg-brand-card/30 p-3 rounded-xl border border-brand-border/20 backdrop-blur-sm">
              <span className="text-2xl sm:text-3xl font-extrabold text-white block font-display">7 Days</span>
              <span className="text-xs text-gray-400">Weekly Operating Hours</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-brand-border/60 scroll-mt-20" id="services">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-brand-primary font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 block font-mono">
              // WORKOUT RIGS & TRAINING SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              SPECIALIZED PROGRAMS FOR EVERY BODY
            </h2>
          </div>

          {/* Category Filter Controls */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-brand-card p-1 rounded-xl border border-brand-border">
            {(['all', 'strength', 'group', 'wellness'] as const).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg capitalize transition-all duration-200 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-brand-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-brand-border/50'
                }`}
                id={`filter_tab_${category}`}
              >
                {category === 'all' ? 'All Classes' : category === 'group' ? 'Group Fitness' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                key={service.id}
                className="bg-brand-card hover:bg-brand-card/90 rounded-2xl p-6 border border-brand-border/80 hover:border-brand-primary/40 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  {/* Service Icon */}
                  <div className="w-12 h-12 rounded-xl bg-brand-border/80 group-hover:bg-brand-primary/10 text-gray-300 group-hover:text-brand-primary flex items-center justify-center mb-5 transition-colors duration-300">
                    <IconMapper name={service.iconName} className="w-6 h-6" />
                  </div>
                  
                  {/* Service Title */}
                  <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-brand-primary transition-colors duration-200">
                    {service.name}
                  </h3>
                  
                  {/* Category Tag */}
                  <span className="inline-block text-[10px] uppercase tracking-widest font-mono font-semibold px-2 py-0.5 rounded bg-brand-border text-gray-400 mb-4">
                    {service.category === 'strength' ? 'Strength & Power' : service.category === 'group' ? 'Group Fitness' : 'Health & Rehab'}
                  </span>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Direct Whatsapp Inquiry Button */}
                <button
                  onClick={() => triggerWhatsApp(`Hi Iron Arena! I'm interested in signing up for your "${service.name}" program. Can you tell me more about schedule options, trainer availability, and session price?`)}
                  className="w-full bg-brand-border group-hover:bg-brand-primary group-hover:text-white text-gray-300 font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 text-sm cursor-pointer"
                  id={`service_btn_${service.id}`}
                >
                  <MessageCircle className="w-4 h-4 text-brand-accent group-hover:text-white fill-current" />
                  Inquire via WhatsApp
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Interactive Custom Plan Builder & Membership Prices */}
      <section className="py-24 bg-brand-card/30 border-y border-brand-border scroll-mt-20" id="membership-plan-builder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-primary font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 block font-mono">
              // MEMBESHIP PLANS & PRICE CALCULATOR
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight mb-4">
              CHOOSE A PLAN OR BUILD YOUR OWN
            </h2>
            <p className="text-gray-400 text-base">
              Explore our transparent, premium, monthly memberships. Choose an pre-made package below, or use our customized pricing builder to tailor a plan to your target schedule.
            </p>
          </div>

          {/* Standard Plans Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`relative rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between ${
                  plan.popular 
                    ? 'bg-brand-card border-brand-primary/80 shadow-2xl shadow-brand-primary/5 md:-translate-y-2' 
                    : 'bg-brand-card/60 border-brand-border hover:border-brand-border/80'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg font-display">
                    MOST POPULAR
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold font-display text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-xs mb-6">{plan.description}</p>
                  
                  {/* Pricing Display */}
                  <div className="flex items-baseline gap-1 mb-6 border-b border-brand-border/60 pb-6">
                    <span className="text-gray-400 text-xl font-semibold">₹</span>
                    <span className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight">{plan.pricePerMonth}</span>
                    <span className="text-gray-400 text-sm">/ month</span>
                  </div>

                  {/* Plan Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                        <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Choose Plan CTA */}
                <button
                  onClick={() => triggerWhatsApp(`Hi! I want to enroll in the "${plan.name}" (₹${plan.pricePerMonth}/month). Please send me the online payment link and registration form.`)}
                  className={`w-full font-bold py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-brand-primary hover:bg-brand-primary-hover text-white glow-btn'
                      : 'bg-brand-border hover:bg-brand-border/80 text-gray-200'
                  }`}
                  id={`plan_btn_${plan.id}`}
                >
                  <MessageCircle className={`w-4 h-4 fill-current ${plan.popular ? 'text-white' : 'text-brand-accent'}`} />
                  Select {plan.name}
                </button>
              </div>
            ))}
          </div>

          {/* Premium Plan Customizer Widget */}
          <div className="bg-brand-card rounded-3xl border border-brand-border p-6 sm:p-10 lg:p-12 relative overflow-hidden" id="custom-builder">
            {/* Background design accents */}
            <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-brand-primary/5 filter blur-[100px] pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-60 h-60 rounded-full bg-emerald-500/5 filter blur-[100px] pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Form: Choice selectors */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-xs font-semibold w-fit mb-4">
                  <Activity className="w-3.5 h-3.5" />
                  Interactive Package Customizer
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white mb-6">
                  BUILD YOUR PERFECT MEMBERSHIP
                </h3>
                
                {/* 1. Select Duration term */}
                <div className="mb-8">
                  <label className="text-gray-300 text-sm font-semibold block mb-3">
                    Step 1: Choose Membership Duration
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[1, 3, 6, 12].map((months) => {
                      let discountText = '';
                      if (months === 3) discountText = '10% OFF';
                      if (months === 6) discountText = '20% OFF';
                      if (months === 12) discountText = '35% OFF';

                      return (
                        <button
                          key={months}
                          onClick={() => setCalcDuration(months)}
                          className={`relative py-4 px-2 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                            calcDuration === months
                              ? 'bg-brand-primary/15 border-brand-primary text-white'
                              : 'bg-brand-card border-brand-border text-gray-400 hover:border-gray-600 hover:text-gray-200'
                          }`}
                          id={`calc_dur_${months}`}
                        >
                          <span className="text-lg font-bold font-display">{months}</span>
                          <span className="text-[10px] text-gray-400">{months === 1 ? 'Month' : 'Months'}</span>
                          {discountText && (
                            <span className="absolute -top-2 bg-brand-primary text-[8px] font-extrabold text-white px-1.5 py-0.5 rounded-full scale-90">
                              {discountText}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Select Add-ons */}
                <div>
                  <label className="text-gray-300 text-sm font-semibold block mb-4">
                    Step 2: Toggle Workout Programs & Add-ons
                  </label>
                  <div className="space-y-3.5">
                    
                    {/* Weight Training & Gym floor - Always Included */}
                    <div className="bg-brand-dark/50 border border-brand-border/60 p-4 rounded-xl flex items-center justify-between opacity-80">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-brand-border flex items-center justify-center text-gray-400">
                          <Dumbbell className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-gray-300 block">Unlimited Gym Floor & Weights</span>
                          <span className="text-xs text-gray-400">Core machinery, squat racks & standard dumbbell sets</span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-primary bg-brand-primary/10 px-2 py-1 rounded">
                        INCLUDED
                      </span>
                    </div>

                    {/* Addon: Group fitness classes */}
                    <label 
                      className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        calcGroupClasses 
                          ? 'bg-brand-primary/5 border-brand-primary/40' 
                          : 'bg-brand-dark/25 border-brand-border/60 hover:border-gray-700'
                      }`}
                      id="addon_group_classes"
                    >
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox"
                          checked={calcGroupClasses}
                          onChange={(e) => setCalcGroupClasses(e.target.checked)}
                          className="w-4 h-4 rounded border-brand-border text-brand-primary focus:ring-brand-primary bg-brand-dark"
                        />
                        <div className="ml-1">
                          <span className="text-sm font-bold text-gray-200 block">All Group Classes Pass</span>
                          <span className="text-xs text-gray-400">Unlimited Aerobics, Zumba, Yoga, & Kickboxing</span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-gray-300 font-mono">
                        +₹500 <span className="text-[10px] text-gray-500">/mo</span>
                      </span>
                    </label>

                    {/* Addon: Personal Trainer */}
                    <label 
                      className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        calcPT 
                          ? 'bg-brand-primary/5 border-brand-primary/40' 
                          : 'bg-brand-dark/25 border-brand-border/60 hover:border-gray-700'
                      }`}
                      id="addon_personal_trainer"
                    >
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox"
                          checked={calcPT}
                          onChange={(e) => setCalcPT(e.target.checked)}
                          className="w-4 h-4 rounded border-brand-border text-brand-primary focus:ring-brand-primary bg-brand-dark"
                        />
                        <div className="ml-1">
                          <span className="text-sm font-bold text-gray-200 block">Certified Personal Trainer</span>
                          <span className="text-xs text-gray-400">3 custom 1-on-1 coaching workouts weekly</span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-gray-300 font-mono">
                        +₹1500 <span className="text-[10px] text-gray-500">/mo</span>
                      </span>
                    </label>

                    {/* Addon: Diet planning */}
                    <label 
                      className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        calcNutrition 
                          ? 'bg-brand-primary/5 border-brand-primary/40' 
                          : 'bg-brand-dark/25 border-brand-border/60 hover:border-gray-700'
                      }`}
                      id="addon_diet_planning"
                    >
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox"
                          checked={calcNutrition}
                          onChange={(e) => setCalcNutrition(e.target.checked)}
                          className="w-4 h-4 rounded border-brand-border text-brand-primary focus:ring-brand-primary bg-brand-dark"
                        />
                        <div className="ml-1">
                          <span className="text-sm font-bold text-gray-200 block">Nutrition Consulting & Diet Charts</span>
                          <span className="text-xs text-gray-400">Monthly customized nutrition profiling and review</span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-gray-300 font-mono">
                        +₹800 <span className="text-[10px] text-gray-500">/mo</span>
                      </span>
                    </label>

                  </div>
                </div>

              </div>

              {/* Right Output Card: Computed prices */}
              <div className="lg:col-span-5 bg-brand-dark rounded-2xl p-6 border border-brand-border/80 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase mb-4">
                    PLAN BUILDER ESTIMATE
                  </h4>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center text-sm border-b border-brand-border/60 pb-3">
                      <span className="text-gray-400">Duration Term:</span>
                      <span className="font-bold text-white font-display">{calcDuration} {calcDuration === 1 ? 'Month' : 'Months'}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-brand-border/60 pb-3">
                      <span className="text-gray-400">Base Membership:</span>
                      <span className="text-gray-200 font-mono">₹1,200/mo</span>
                    </div>
                    
                    {/* Addon itemizations */}
                    {(calcGroupClasses || calcPT || calcNutrition) && (
                      <div className="text-xs space-y-2.5 bg-brand-card/60 p-3 rounded-lg border border-brand-border/40">
                        <span className="text-gray-500 font-bold block uppercase tracking-wider text-[9px]">Activated Addons:</span>
                        {calcGroupClasses && (
                          <div className="flex justify-between text-gray-300 font-mono">
                            <span>• Group Classes</span>
                            <span>+₹500/mo</span>
                          </div>
                        )}
                        {calcPT && (
                          <div className="flex justify-between text-gray-300 font-mono">
                            <span>• Personal Coach</span>
                            <span>+₹1500/mo</span>
                          </div>
                        )}
                        {calcNutrition && (
                          <div className="flex justify-between text-gray-300 font-mono">
                            <span>• Dietician Blueprint</span>
                            <span>+₹800/mo</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Original Rate:</span>
                      <span className="text-gray-400 line-through font-mono">₹{rawMonthlyRate}/mo</span>
                    </div>

                    {discountPercentage > 0 && (
                      <div className="flex justify-between items-center text-sm text-emerald-400">
                        <span>Duration discount:</span>
                        <span className="font-bold">-{discountPercentage}% Off</span>
                      </div>
                    )}
                  </div>

                  {/* Calculated Price Showcase */}
                  <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-xl p-5 mb-8 text-center">
                    <span className="text-xs text-gray-400 block uppercase tracking-widest mb-1.5">EFFECTIVE CUSTOM RATE</span>
                    <div className="flex items-baseline justify-center gap-1 mb-1">
                      <span className="text-brand-primary text-xl font-bold">₹</span>
                      <span className="text-4xl font-black text-white font-display tracking-tight">{actualMonthlyRate}</span>
                      <span className="text-gray-400 text-sm">/ month</span>
                    </div>
                    <span className="text-xs text-gray-400 block">
                      Total billing: <strong className="text-white font-mono">₹{calcTotalPrice}</strong> for {calcDuration} months
                    </span>
                  </div>
                </div>

                {/* Final Custom WhatsApp Action Button */}
                <button
                  onClick={() => {
                    const addOnList = [];
                    if (calcGroupClasses) addOnList.push("Group Classes");
                    if (calcPT) addOnList.push("Personal Coach (PT)");
                    if (calcNutrition) addOnList.push("Nutrition Guide");
                    const addOnsStr = addOnList.length > 0 ? addOnList.join(", ") : "None";

                    const message = `Hi! I customized a membership plan on your website pricing builder:\n- Duration: ${calcDuration} Months\n- Addons selected: ${addOnsStr}\n- Effective rate: ₹${actualMonthlyRate}/month\n- Total plan amount: ₹${calcTotalPrice}\n\nPlease help me register for this plan!`;
                    triggerWhatsApp(message);
                  }}
                  className="w-full bg-brand-accent hover:bg-emerald-600 text-brand-dark font-black py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] glow-whatsapp cursor-pointer text-base"
                  id="calc_submit_whatsapp"
                >
                  <MessageCircle className="w-5 h-5 fill-brand-dark" />
                  Request Custom Quote on WhatsApp
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 5. Operating Hours Schedule Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-brand-border/60 scroll-mt-20" id="hours">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text / Info */}
          <div className="lg:col-span-5">
            <span className="text-brand-primary font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 block font-mono">
              // TIMINGS & DISCIPLINE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight mb-4">
              WEEKLY TRAINING TIMINGS
            </h2>
            <p className="text-gray-400 text-base mb-6">
              We respect your tight schedules. Our facility is open 7 days a week, featuring late-night operations on Sundays to serve professionals, students, and early-morning athletes.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm text-gray-300">
                <Clock className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Standard Weekday Timings:</strong>
                  6:00 AM in the morning up to 11:00 PM late night.
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-gray-300">
                <Calendar className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">Special Sunday Schedule:</strong>
                  Relaxed morning open at 9:00 AM, closing late night at 1:00 AM (Monday morning).
                </div>
              </div>
            </div>

            {/* Dynamic Status Display Card */}
            <div className="mt-8 bg-brand-card rounded-2xl p-5 border border-brand-border flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                isGymOpenStatus.open 
                  ? 'bg-emerald-500/10 text-emerald-400' 
                  : 'bg-rose-500/10 text-rose-400'
              }`}>
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs text-gray-400 block uppercase tracking-wide">Live Status (IST Clock)</span>
                <div className="flex items-center gap-2">
                  <span className={`text-base font-bold ${isGymOpenStatus.open ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {isGymOpenStatus.open ? 'OPEN NOW' : 'CLOSED NOW'}
                  </span>
                  <span className="text-gray-600 font-bold">•</span>
                  <span className="text-sm text-gray-200 font-mono">{currentTimeIST.text}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">{isGymOpenStatus.nextStatusText}</p>
              </div>
            </div>

          </div>

          {/* Right Hours Table */}
          <div className="lg:col-span-7 bg-brand-card rounded-2xl border border-brand-border p-6 sm:p-8">
            <h3 className="text-lg font-bold font-display text-white mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-primary" />
              Operational Work Timings
            </h3>

            <div className="space-y-2.5">
              {OPERATING_HOURS.map((oh) => {
                const isToday = oh.day === currentTimeIST.weekday;
                
                return (
                  <div 
                    key={oh.day}
                    className={`flex items-center justify-between p-3.5 rounded-xl transition-all ${
                      isToday 
                        ? 'bg-brand-primary/10 border border-brand-primary/50 font-semibold' 
                        : 'border border-transparent hover:bg-brand-dark/45'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${isToday ? 'bg-brand-primary animate-pulse' : 'bg-gray-700'}`} />
                      <span className={isToday ? 'text-white' : 'text-gray-300'}>{oh.day}</span>
                      {isToday && (
                        <span className="bg-brand-primary text-white text-[9px] font-black uppercase px-2 py-0.5 rounded ml-1 font-display">
                          Today
                        </span>
                      )}
                    </div>
                    <span className={`font-mono text-xs sm:text-sm ${isToday ? 'text-brand-primary font-bold' : 'text-gray-400'}`}>
                      {oh.hours}
                    </span>
                  </div>
                );
              })}
            </div>
            
            <p className="text-center text-[10px] text-gray-500 font-mono mt-5">
              *National public holidays might affect operating hours. Announcements will be posted on WhatsApp.
            </p>
          </div>

        </div>
      </section>

      {/* 6. Location & Address Section */}
      <section className="py-24 bg-brand-card/20 scroll-mt-20 border-b border-brand-border/60" id="location">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Coordinates & Directions */}
            <div className="lg:col-span-5">
              <span className="text-brand-primary font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 block font-mono">
                // HOW TO FIND US
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight mb-6">
                OUR FITNESS ARENA LOCATION
              </h2>

              {/* Address Card */}
              <div className="bg-brand-card rounded-2xl p-6 border border-brand-border/80 mb-6 hover:border-brand-primary/20 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Beleghata Head Branch</h3>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      GROUND FLOOR, P-49, CIT Rd, SCHEME IV-M, Subhas Sarobar Park, Phoolbagan, Beleghata, Kolkata, West Bengal 700010
                    </p>
                    <span className="text-xs text-gray-500 font-mono block">
                      Landmark: Near Subhas Sarobar Park main entrance & Phoolbagan crossing.
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Communication Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-brand-dark/60 p-4 rounded-xl border border-brand-border/40 text-sm">
                  <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                  <div className="flex-1 flex justify-between items-center">
                    <div>
                      <span className="text-gray-400 block text-xs">Direct Mobile Hotline</span>
                      <a href="tel:8697416184" className="text-white hover:text-brand-primary font-bold font-mono text-base transition-colors">
                        +91 86974 16184
                      </a>
                    </div>
                    <button 
                      onClick={copyNumberToClipboard}
                      className="text-gray-400 hover:text-white p-2 hover:bg-brand-border/50 rounded-lg transition-all"
                      title="Copy number"
                      id="copy_phone_btn"
                    >
                      {copiedText ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=GROUND+FLOOR%2C+P-49%2C+CIT+Rd%2C+SCHEME+IV-M%2C+Subhas+Sarobar+Park%2C+Phoolbagan%2C+Beleghata%2C+Kolkata%2C+West+Bengal+700010"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-bold py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  id="direct_maps_link"
                >
                  <Navigation className="w-4 h-4 fill-white" />
                  Navigate via Google Maps App
                </a>
              </div>

            </div>

            {/* Right Column: Safe iframe embed of Google Maps */}
            <div className="lg:col-span-7 h-[450px] rounded-3xl overflow-hidden border border-brand-border bg-brand-card shadow-2xl relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.148118021035!2d88.397022!3d22.573531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027663eaaaaaaa%3A0x6bcfd304f3db6cf5!2sP-49%2C%20CIT%20Rd%2C%20Scheme%20IV-M%2C%20Phoolbagan%2C%20Beleghata%2C%20Kolkata%2C%20West%20Bengal%20700010!5e0!3m2!1sen!2sin!4v1721012345678!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(110%)' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Iron Arena Gym Location Map"
              />
            </div>

          </div>

        </div>
      </section>

      {/* 7. Google Reviews and Testimonials Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20" id="reviews">
        
        {/* Review Highlights */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16">
          <div>
            <span className="text-brand-primary font-bold text-xs sm:text-sm tracking-widest uppercase mb-2 block font-mono">
              // COMMUNITY FEEDBACK
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              RATED 4.8★ BY OVER 803+ MEMBERS
            </h2>
          </div>

          {/* Google trust card */}
          <div className="bg-brand-card border border-brand-border px-6 py-4 rounded-2xl flex items-center gap-5 shrink-0">
            <div className="text-center shrink-0">
              <span className="text-3xl sm:text-4xl font-extrabold font-display text-white">4.8</span>
              <div className="flex gap-1 justify-center mt-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
            </div>
            <div className="h-10 w-px bg-brand-border" />
            <div>
              <span className="text-sm font-bold text-white block">Google Verified Reviews</span>
              <p className="text-xs text-gray-400">Based on 803 total client feedback listings</p>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className="bg-brand-card border border-brand-border p-6 rounded-2xl flex flex-col justify-between hover:border-brand-primary/20 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="font-bold text-gray-100 block">{review.name}</span>
                    <span className="text-[10px] text-brand-primary uppercase font-mono font-bold tracking-wider">{review.role}</span>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">{review.date}</span>
                </div>

                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={`w-3.5 h-3.5 ${idx < Math.floor(review.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-600'}`} 
                    />
                  ))}
                </div>

                <p className="text-gray-300 text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-brand-border/40 text-xs text-gray-400 font-mono">
                <ThumbsUp className="w-3.5 h-3.5 text-brand-accent" />
                <span>Verified Google Review</span>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Review */}
        <div className="mt-12 text-center bg-brand-card/50 border border-brand-border p-6 rounded-2xl max-w-2xl mx-auto">
          <p className="text-sm text-gray-300 mb-4">
            Are you already a valued member of our Iron Arena fitness community? We love to hear your story. Leave us a review on Google!
          </p>
          <button
            onClick={() => triggerWhatsApp("Hi! I would like to send a testimonial for your gym. Here is my review: ")}
            className="text-brand-primary hover:text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:underline flex items-center gap-1.5 mx-auto transition-colors cursor-pointer"
            id="leave_review_whatsapp"
          >
            Submit Feedback via WhatsApp
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </section>

      {/* 3 Line Bar (Hamburger Menu) Slide-out Navigation Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden font-sans">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            />

            {/* Drawer body container sliding in from the right */}
            <div className="absolute inset-y-0 right-0 max-w-full flex sm:pl-10 pl-0">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-brand-card border-l border-brand-border h-full flex flex-col justify-between shadow-2xl relative"
              >
                {/* Header section with branding & close button */}
                <div className="p-6 border-b border-brand-border flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center shrink-0">
                      <Dumbbell className="w-4.5 h-4.5 text-white" />
                    </div>
                    <span className="font-bold text-xs min-[360px]:text-sm sm:text-base font-display text-white whitespace-nowrap">
                      FITNESS ADDICTION <span className="text-brand-primary">MENU</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-brand-border transition-all cursor-pointer"
                    id="close_drawer_btn"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content Area - Scrollable Links */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                  
                  {/* Gym Status Indicator inside the drawer */}
                  <div className={`p-4 rounded-2xl border text-xs font-medium ${
                    isGymOpenStatus.open 
                      ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                      : 'bg-rose-500/5 border-rose-500/20 text-rose-400'
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${isGymOpenStatus.open ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                      <span className="font-bold uppercase">{isGymOpenStatus.open ? 'OPEN NOW' : 'CLOSED NOW'}</span>
                    </div>
                    <p className="text-gray-400 font-mono text-[11px]">{isGymOpenStatus.nextStatusText}</p>
                  </div>

                  {/* Dynamic Navigation Links (All Pages) */}
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-gray-500 uppercase block mb-3">
                      NAVIGATION SECTIONS
                    </span>
                    <nav className="space-y-1.5">
                      {[
                        { label: 'Welcome / Overview', href: '#', icon: Activity },
                        { label: 'Training Services', href: '#services', icon: Dumbbell },
                        { label: 'Membership Plans & Prices', href: '#membership-plan-builder', icon: Award },
                        { label: 'Timing & Weekly Schedule', href: '#hours', icon: Clock },
                        { label: 'Our Kolkata Location', href: '#location', icon: MapPin },
                        { label: 'Member Reviews', href: '#reviews', icon: Star }
                      ].map((link, idx) => {
                        const Icon = link.icon;
                        return (
                          <a
                            key={idx}
                            href={link.href}
                            onClick={() => setIsDrawerOpen(false)}
                            className="flex items-center justify-between p-3.5 rounded-xl bg-brand-dark/30 border border-transparent hover:border-brand-primary/20 hover:bg-brand-dark/80 text-gray-300 hover:text-brand-primary transition-all duration-200 font-display text-sm font-semibold"
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="w-4 h-4" />
                              <span>{link.label}</span>
                            </div>
                            <ChevronRight className="w-4 h-4 opacity-50" />
                          </a>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Interactive Quick Tools & Contact */}
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-gray-500 uppercase block mb-3">
                      QUICK ASSISTANCE
                    </span>
                    <div className="space-y-2.5">
                      {/* Interactive Custom Plan Builder Shortcut */}
                      <a
                        href="#custom-builder"
                        onClick={() => setIsDrawerOpen(false)}
                        className="p-4 rounded-xl border border-brand-border bg-brand-primary/5 hover:border-brand-primary/40 block transition-all"
                      >
                        <div className="flex items-center gap-2 text-brand-primary text-xs font-semibold mb-1">
                          <Zap className="w-3.5 h-3.5" />
                          Calculate Price
                        </div>
                        <span className="text-sm font-bold text-white block">Custom Membership Estimator</span>
                        <p className="text-xs text-gray-400 mt-1">Configure your duration term, personal training, and group plans.</p>
                      </a>

                      {/* Health Checkup camp info */}
                      <div className="p-4 rounded-xl border border-brand-border bg-brand-card/50">
                        <span className="text-xs font-bold text-gray-200 block mb-1">Health Camp Registration</span>
                        <p className="text-xs text-gray-400 mb-3">Book your free monthly fitness diagnostics profiling & BMI checkup.</p>
                        <button
                          onClick={() => {
                            setIsDrawerOpen(false);
                            triggerWhatsApp("Hi Fitness Addiction Studio! I would like to sign up for your next free Health Checkup Camp. Please let me know the upcoming date and timings.");
                          }}
                          className="text-xs font-semibold text-brand-accent hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          Enquire Camp Date
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Footer Section of Drawer with Quick Actions */}
                <div className="p-6 border-t border-brand-border bg-brand-dark/60 space-y-4">
                  <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                    <span>Beleghata, Kolkata</span>
                    <span>+91 86974 16184</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href="tel:8697416184"
                      className="py-3 px-4 rounded-xl border border-brand-border bg-brand-card text-center text-xs font-bold text-white hover:text-brand-primary hover:border-brand-primary/40 flex items-center justify-center gap-1.5 transition-all text-ellipsis overflow-hidden whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-primary" />
                      Direct Call
                    </a>
                    <button
                      onClick={() => {
                        setIsDrawerOpen(false);
                        setIsQuickInquiryOpen(true);
                      }}
                      className="py-3 px-4 rounded-xl bg-brand-accent hover:bg-emerald-600 text-brand-dark text-center text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer text-ellipsis overflow-hidden whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-brand-dark text-brand-dark" />
                      Send Message
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. Quick Enquiry Floating Widget Form / Modal */}
      <AnimatePresence>
        {isQuickInquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-brand-card border border-brand-border w-full max-w-lg rounded-3xl p-6 sm:p-8 relative"
            >
              <button 
                onClick={() => setIsQuickInquiryOpen(false)}
                className="absolute right-5 top-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-brand-border transition-colors cursor-pointer"
                id="close_inquiry_modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-display">Instant WhatsApp Enquiry</h3>
                  <p className="text-xs text-gray-400">Directly messages our front-desk operator</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-2">
                    SELECT ENQUIRY TYPE
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      'Membership Cost',
                      'Free Trial Request',
                      'Personal Training',
                      'Zumba/Aerobics Details'
                    ].map((subject) => (
                      <button
                        key={subject}
                        onClick={() => setQuickInquiryMessage(`Hi Fitness Addiction Studio! I have an enquiry regarding "${subject}". Please provide detailed info.`)}
                        className="py-2.5 px-3 rounded-lg border border-brand-border text-xs text-gray-300 font-semibold hover:border-brand-primary hover:text-white hover:bg-brand-primary/5 transition-all text-left cursor-pointer"
                        id={`subject_option_${subject.replace(/\s+/g, '')}`}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-400 block mb-2">
                    CUSTOM MASSAGE (OPTIONAL)
                  </label>
                  <textarea
                    value={quickInquiryMessage}
                    onChange={(e) => setQuickInquiryMessage(e.target.value)}
                    placeholder="Enter your query here... (e.g. My preferred timing is evening, does Zumba have separate batches?)"
                    className="w-full bg-brand-dark/80 border border-brand-border rounded-xl p-4 text-sm text-white placeholder-gray-500 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none resize-none h-28"
                  />
                </div>

                <button
                  onClick={() => {
                    const finalMsg = quickInquiryMessage.trim() || "Hi Fitness Addiction Studio! I would like to know more about membership registration, current schemes, and operating schedule.";
                    triggerWhatsApp(finalMsg);
                    setIsQuickInquiryOpen(false);
                  }}
                  className="w-full bg-brand-accent hover:bg-emerald-600 text-brand-dark font-black py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-all glow-whatsapp cursor-pointer text-sm"
                  id="submit_modal_whatsapp"
                >
                  <MessageCircle className="w-5 h-5 fill-brand-dark" />
                  Send WhatsApp Message
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 9. Footer */}
      <footer className="mt-auto bg-brand-dark border-t border-brand-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center">
                <Dumbbell className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-bold text-lg font-display text-white tracking-tight">
                FITNESS ADDICTION <span className="text-brand-primary">STUDIO</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto md:mx-0">
              Transforming lives in Phoolbagan, Beleghata, Kolkata since 2022. Expert trainers, world-class machinery, dynamic group batches.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-gray-400">
            <a href="#services" className="hover:text-brand-primary transition-colors">Services</a>
            <a href="#membership-plan-builder" className="hover:text-brand-primary transition-colors">Membership Pricing</a>
            <a href="#hours" className="hover:text-brand-primary transition-colors">Hours</a>
            <a href="#location" className="hover:text-brand-primary transition-colors">Location</a>
          </div>

          {/* Copyrights and Number */}
          <div className="text-center md:text-right text-xs text-gray-400">
            <span className="block font-mono mb-1.5 text-gray-300">Hotline: +91 86974 16184</span>
            <p>&copy; {new Date().getFullYear()} Fitness Addiction Studio. All rights reserved.</p>
          </div>

        </div>
      </footer>

      {/* 10. Persistent Pulsing WhatsApp Floating Button */}
      <div className="fixed bottom-24 right-6 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-3">
        
        {/* Floating helper speech bubble */}
        <div className="hidden sm:block bg-brand-card/90 border border-brand-border text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-2xl backdrop-blur-md glow-btn max-w-xs transition-all pointer-events-none mb-1">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Enquire on WhatsApp Live</span>
          </div>
        </div>

        {/* The Action Button itself */}
        <button
          onClick={() => setIsQuickInquiryOpen(true)}
          className="w-14 h-14 rounded-full bg-brand-accent hover:bg-emerald-600 text-brand-dark flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce glow-whatsapp cursor-pointer relative"
          title="Open WhatsApp Inquiry"
          id="floating_whatsapp_trigger"
        >
          {/* Notification bubble badge */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border border-brand-dark text-[8px] font-black text-white flex items-center justify-center">
            1
          </span>
          <MessageCircle className="w-7 h-7 fill-brand-dark" />
        </button>

      </div>

      {/* 11. Mobile Quick Sticky Bottom Bar (only visible on mobile phones under md breakpoint) */}
      <div className="md:hidden sticky bottom-0 z-30 w-full bg-brand-card/95 backdrop-blur-md border-t border-brand-border grid grid-cols-2 h-16 divide-x divide-brand-border/80">
        <a 
          href="tel:8697416184"
          className="flex items-center justify-center gap-2 text-sm font-bold text-gray-200 hover:bg-brand-dark/50 transition-colors"
          id="mobile_sticky_call"
        >
          <Phone className="w-4 h-4 text-brand-primary" />
          Call Direct
        </a>
        <button
          onClick={() => triggerWhatsApp("Hi Fitness Addiction Studio! I would like to enquire about membership registration, pricing programs, and trial classes.")}
          className="flex items-center justify-center gap-2 text-sm font-bold text-brand-accent hover:bg-brand-dark/50 transition-colors cursor-pointer"
          id="mobile_sticky_whatsapp"
        >
          <MessageCircle className="w-4 h-4 fill-brand-accent text-brand-accent" />
          WhatsApp Live
        </button>
      </div>

    </div>
  );
}

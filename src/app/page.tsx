"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence, useSpring, useMotionValue, Variants } from "framer-motion";
import { 
  Check, ArrowRight, CreditCard, 
  Zap, Globe, Menu, X, Sparkles, 
  ChevronDown, Code, Smartphone, 
  Palette, Laptop, ShoppingBag, Building, 
  Cpu, MessageSquare, Server, Database, Lock, 
  ExternalLink, PenTool, Monitor, Settings
} from "lucide-react";
import WaveBackground from "@/components/WaveBackground";

// --- HOOKS & UI COMPONENTS ---

const useTheme = () => {
  useEffect(() => {
    // Force dark mode on mount
    document.documentElement.setAttribute("data-theme", "dark");
    document.documentElement.classList.add("dark");
  }, []);
  return {}; 
};

// Interface for Button Props
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "lg";
  className?: string;
}

const Button = ({ children, variant = "default", size = "default", className = "", ...props }: ButtonProps) => {
  const base = "inline-flex items-center justify-center rounded-full text-sm font-bold transition-all duration-500 focus-visible:outline-none disabled:opacity-50 cursor-pointer active:scale-95 relative overflow-hidden group z-10";
  
  const variants = {
    // Ultra-bright gradient with inner glow
    default: "bg-gradient-to-r from-[#D926A9] via-[#9F13FF] to-[#00D2FF] text-white shadow-[0_0_40px_-10px_rgba(217,38,169,0.7)] hover:shadow-[0_0_60px_-10px_rgba(0,210,255,0.8)] border border-white/20",
    // Glassy outline
    outline: "border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40 backdrop-blur-md",
    ghost: "hover:bg-white/10 hover:text-[#00D2FF]",
  };
  
  const sizes = { default: "h-11 px-6 py-2", lg: "h-14 px-10 text-lg" };
  
  return (
    <button className={`${base} ${variants[variant || "default"]} ${sizes[size || "default"]} ${className}`} {...props}>
      {/* Shine effect on hover */}
      {variant === 'default' && (
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
      )}
      {children}
    </button>
  );
};

// Interface for Wrapper Props
interface WrapperProps {
  children: React.ReactNode;
  className?: string;
}

const Badge = ({ children, className = "" }: WrapperProps) => (
  <div className={`inline-flex items-center rounded-full border border-[#D926A9]/30 bg-[#D926A9]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#D926A9] shadow-[0_0_20px_rgba(217,38,169,0.2)] backdrop-blur-md ${className}`}>
    {children}
  </div>
);

const Card = ({ children, className = "" }: WrapperProps) => (
  // Highly refined glass card
  <div className={`rounded-3xl border border-white/10 bg-[#0A0A0C]/60 backdrop-blur-xl shadow-xl hover:shadow-[0_0_40px_-10px_rgba(217,38,169,0.15)] hover:border-[#D926A9]/30 transition-all duration-500 ${className}`}>
    {children}
  </div>
);

// Custom 3D Isometric Logo for BuildFlow
const BrandLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_10px_rgba(217,38,169,0.8)]">
    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" fill="url(#logo_grad)" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 7L12 12L22 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22V12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 17L7 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 17L17 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <linearGradient id="logo_grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D926A9" stopOpacity="0.8"/>
        <stop offset="1" stopColor="#00D2FF" stopOpacity="0.8"/>
      </linearGradient>
    </defs>
  </svg>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#030014]/70 backdrop-blur-2xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tighter text-white group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(217,38,169,0.3)] group-hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] transition-all duration-500">
            <BrandLogo />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 group-hover:to-white transition-all">BuildFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-400">
          {["Process", "Work", "Pricing"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00D2FF] transition-all duration-300 group-hover:w-full box-shadow-[0_0_10px_#00D2FF]" />
            </a>
          ))}
        </div>
        <div className="hidden md:flex gap-4 items-center">
          <Button>Get Started</Button>
        </div>
        <div className="flex items-center gap-4 md:hidden">
            <button onClick={() => setMobileMenu(!mobileMenu)} className="text-white p-2 hover:bg-white/10 rounded-lg">{mobileMenu ? <X /> : <Menu />}</button>
        </div>
      </div>
    </nav>
  );
};

const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [5, -5]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-5, 5]), { stiffness: 150, damping: 20 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }
  return (
    <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} onMouseMove={handleMouseMove} onMouseLeave={() => { x.set(0); y.set(0); }} className={`relative transition-all duration-200 ease-out ${className}`}>
      {children}
    </motion.div>
  );
};

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 50 }
  }
};

// --- RICH CONTENT SECTIONS ---

const Marquee = () => (
  <div className="border-y border-white/5 bg-[#0A0A0C]/50 backdrop-blur-md py-10 overflow-hidden flex relative z-20">
    <div className="animate-marquee whitespace-nowrap flex gap-16 items-center">
      {["Next.js", "React", "TypeScript", "Tailwind", "Vercel", "Stripe", "Paystack", "AWS", "Framer", "Node.js"].map((tech, i) => (
        <span key={i} className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/60 to-white/10 font-mono flex items-center gap-2 uppercase tracking-widest hover:text-[#00D2FF] transition-colors duration-300 cursor-default">
           {tech}
        </span>
      ))}
      {["Next.js", "React", "TypeScript", "Tailwind", "Vercel", "Stripe", "Paystack", "AWS", "Framer", "Node.js"].map((tech, i) => (
        <span key={`dup-${i}`} className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/60 to-white/10 font-mono flex items-center gap-2 uppercase tracking-widest hover:text-[#00D2FF] transition-colors duration-300 cursor-default">
           {tech}
        </span>
      ))}
    </div>
    <div className="absolute inset-0 bg-gradient-to-r from-[#030014] via-transparent to-[#030014] pointer-events-none" />
  </div>
);

const TechStackGrid = () => {
  return (
    <section className="py-32 container mx-auto px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#D926A9]/5 via-transparent to-transparent opacity-40 pointer-events-none" />
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">Enterprise-Grade Stack</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">We don&apos;t use weak page builders. We code with the industry standard tools that scale.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        {[
          { name: "Next.js 14", icon: Globe, desc: "The React Framework", color: "text-white group-hover:text-[#00D2FF]" },
          { name: "TypeScript", icon: Code, desc: "Type-safe Stability", color: "text-blue-400 group-hover:text-blue-300" },
          { name: "Tailwind CSS", icon: Palette, desc: "Modern Styling", color: "text-cyan-400 group-hover:text-cyan-300" },
          { name: "Vercel Edge", icon: Server, desc: "Global Deployment", color: "text-white group-hover:text-purple-300" },
          { name: "PostgreSQL", icon: Database, desc: "Scalable Database", color: "text-blue-300 group-hover:text-white" },
          { name: "Stripe/Paystack", icon: CreditCard, desc: "Secure Payments", color: "text-purple-400 group-hover:text-purple-200" },
          { name: "Framer Motion", icon: Zap, desc: "Smooth Animations", color: "text-pink-500 group-hover:text-pink-300" },
          { name: "Auth.js", icon: Lock, desc: "Secure Auth", color: "text-green-400 group-hover:text-green-300" },
        ].map((item, i) => (
          <Card key={i} className="p-8 flex flex-col items-center text-center group border-white/5 hover:border-[#00D2FF]/30 cursor-default bg-white/[0.02]">
            <div className={`p-4 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg ${item.color}`}>
              <item.icon size={32} />
            </div>
            <h3 className="font-bold text-white text-lg group-hover:text-[#00D2FF] transition-colors">{item.name}</h3>
            <p className="text-sm text-gray-500 mt-2 group-hover:text-gray-300 transition-colors">{item.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
};

const UsageDiagram = () => {
  return (
    <section className="py-32 bg-[#050505] border-y border-white/5 overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#D926A9]/10 to-[#00D2FF]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        
        <div className="relative z-10">
          <Badge className="mb-6">System Architecture</Badge>
          <h2 className="text-5xl font-bold mb-8 text-white leading-tight">
            How BuildFlow Works <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D926A9] to-[#00D2FF]">Under the hood.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed">
            A seamless pipeline from your idea to a globally deployed application. Our hybrid engine combines generative AI for structure and human engineering for polish.
          </p>
          <ul className="space-y-6">
            {[
              { icon: MessageSquare, text: "Natural Language Input", color: "text-blue-400" },
              { icon: Cpu, text: "AI Structural Generation", color: "text-purple-400" },
              { icon: PenTool, text: "Human UI/UX Refinement", color: "text-pink-400" },
              { icon: Server, text: "Edge Network Deployment", color: "text-green-400" }
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-6 p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors hover:border-[#00D2FF]/30">
                <div className={`p-3 rounded-xl bg-white/5 ${item.color}`}>
                  <item.icon size={24} />
                </div>
                <span className="font-semibold text-lg text-white">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[600px] w-full flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <motion.path 
              d="M200,100 Q300,250 400,250 T600,150" 
              fill="none" 
              stroke="url(#grad1)" 
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            />
            <motion.path 
              d="M200,400 Q300,250 400,250 T600,350" 
              fill="none" 
              stroke="url(#grad2)" 
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
            />
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D926A9" />
                <stop offset="100%" stopColor="#00D2FF" />
              </linearGradient>
              <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00D2FF" />
                <stop offset="100%" stopColor="#D926A9" />
              </linearGradient>
            </defs>
          </svg>

          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-40 h-40 rounded-full border-2 border-[#D926A9]/50 bg-[#050505] shadow-[0_0_80px_rgba(217,38,169,0.4)] flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full border border-[#D926A9]/20 animate-ping opacity-30" />
            <Cpu size={56} className="text-[#D926A9] drop-shadow-[0_0_10px_rgba(217,38,169,0.8)]" />
            <div className="absolute -bottom-10 text-sm font-mono text-[#D926A9] font-bold tracking-widest">CORE ENGINE</div>
          </motion.div>

          {/* Nodes with Enhanced Styling */}
          {[
            { icon: MessageSquare, label: "Input", sub: "User Brief", color: "blue", pos: "top-10 left-4 md:left-10" },
            { icon: Settings, label: "Config", sub: "Preferences", color: "purple", pos: "bottom-10 left-4 md:left-10" },
            { icon: Monitor, label: "Output", sub: "Web App", color: "green", pos: "top-24 right-4 md:right-0" },
            { icon: Smartphone, label: "Output", sub: "Mobile PWA", color: "orange", pos: "bottom-24 right-8 md:right-10" }
          ].map((node, i) => (
            <motion.div 
              key={i}
              animate={{ y: [0, i % 2 === 0 ? -15 : 15, 0] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute ${node.pos} p-5 rounded-2xl border border-white/10 bg-[#0A0A0C]/80 backdrop-blur-xl shadow-2xl flex items-center gap-4 hover:border-${node.color}-500/50 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all`}
            >
              <div className={`w-12 h-12 rounded-full bg-${node.color}-500/20 flex items-center justify-center text-${node.color}-400`}>
                <node.icon size={24} />
              </div>
              <div>
                <div className={`text-xs text-${node.color}-400 uppercase font-bold tracking-wider`}>{node.label}</div>
                <div className="text-base font-bold text-white">{node.sub}</div>
              </div>
            </motion.div>
          ))}

          {/* Particles */}
          <div className="absolute inset-0 pointer-events-none">
             <motion.div 
               className="absolute w-3 h-3 bg-white rounded-full shadow-[0_0_15px_white]"
               animate={{ top: ["25%", "50%", "30%"], left: ["20%", "50%", "80%"], opacity: [0, 1, 0] }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             />
             <motion.div 
               className="absolute w-3 h-3 bg-[#00D2FF] rounded-full shadow-[0_0_15px_#00D2FF]"
               animate={{ top: ["75%", "50%", "70%"], left: ["20%", "50%", "80%"], opacity: [0, 1, 0] }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1.5 }}
             />
          </div>
        </div>
      </div>
    </section>
  );
};

const DetailedProcess = () => {
  const steps = [
    { title: "AI Ideation & Strategy", desc: "We feed your vision into our proprietary AI models. In minutes, we generate sitemaps, user flows, and content strategies.", icon: Cpu, image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2565&auto=format&fit=crop", badge: "Step 01" },
    { title: "Human Design Polish", desc: "Raw AI output lacks soul. Our senior designers refine the wireframes into stunning, brand-aligned UI mockups using Figma.", icon: Palette, image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop", badge: "Step 02" },
    { title: "Hard-Coded Development", desc: "No drag-and-drop builders. We write clean, scalable Next.js code. Fast, secure, and ready for massive traffic.", icon: Code, image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2669&auto=format&fit=crop", badge: "Step 03" }
  ];
  return (
    <section id="process" className="py-32 container mx-auto px-6">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white">The Hybrid Workflow</h2>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto">Where artificial intelligence meets human craftsmanship.</p>
      </div>
      <div className="space-y-40">
        {steps.map((step, index) => (
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true, margin: "-100px" }} key={index} className={`flex flex-col lg:flex-row gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#D926A9]/20 bg-[#D926A9]/10 text-[#D926A9] text-sm font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(217,38,169,0.2)]">
                <step.icon size={16} /> {step.badge}
              </div>
              <h3 className="text-5xl font-bold text-white leading-tight">{step.title}</h3>
              <p className="text-xl text-gray-400 leading-relaxed">{step.desc}</p>
              <ul className="space-y-4 pt-4">
                {["48h Turnaround", "Unlimited Revisions", "Production Ready"].map((item, i) => (<li key={i} className="flex gap-4 text-base font-medium text-white"><div className="w-2 h-2 rounded-full bg-[#00D2FF] mt-2 shadow-[0_0_10px_#00D2FF]" /> {item}</li>))}
              </ul>
            </div>
            <div className="flex-1 w-full relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#D926A9]/30 to-[#00D2FF]/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              <TiltCard className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#0A0A0C] shadow-2xl">
                <Image src={step.image} alt={step.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#050505] via-transparent to-transparent opacity-80" />
              </TiltCard>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// === ANIMATED CLIENT SLIDESHOW ===
const ClientSlideshow = () => {
  const projects = [
    { name: "FinFlow", type: "Fintech Dashboard", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop", tags: ["Dashboard", "React"] },
    { name: "LuxeEstates", type: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2573&auto=format&fit=crop", tags: ["Listing", "Map API"] },
    { name: "MediCare", type: "Telehealth App", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop", tags: ["Booking", "Secure"] },
    { name: "UrbanThreads", type: "E-Commerce", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2670&auto=format&fit=crop", tags: ["Shopify", "Design"] },
    { name: "DataVantage", type: "SaaS Analytics", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop", tags: ["B2B", "Next.js"] },
  ];

  const slides = [...projects, ...projects];

  return (
    <section id="work" className="py-32 border-y border-white/5 bg-[#08080A] relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <Badge className="mb-6">Client Success</Badge>
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Built with BuildFlow</h2>
        <p className="text-xl text-gray-400">See what our hybrid engine can produce.</p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#08080A] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#08080A] to-transparent z-10" />

        <motion.div 
          className="flex gap-10 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 40 
          }}
        >
          {slides.map((project, i) => (
            <div key={i} className="w-[350px] md:w-[500px] flex-shrink-0 group">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-card aspect-[4/3] cursor-pointer shadow-xl hover:shadow-[0_0_40px_rgba(217,38,169,0.2)] hover:border-[#D926A9]/50 transition-all duration-500">
                <Image 
                  src={project.image} 
                  alt={project.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{project.name}</h3>
                      <p className="text-base text-gray-300">{project.type}</p>
                    </div>
                    <div className="p-3 rounded-full bg-white/10 text-white backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 duration-300">
                      <ExternalLink size={20} />
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500">
                    {project.tags.map((tag, t) => (
                      <span key={t} className="text-[11px] uppercase font-bold tracking-widest px-3 py-1.5 rounded bg-[#00D2FF]/20 text-[#00D2FF] border border-[#00D2FF]/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const StatsSection = () => (
  <section className="py-24 border-y border-white/5 bg-[#050505]/80 backdrop-blur-md">
    <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
      {[
        { label: "Uptime Guaranteed", value: "99.9%" },
        { label: "Active Builders", value: "2,000+" },
        { label: "Countries Served", value: "15+" },
        { label: "Avg. Speed Score", value: "98/100" },
      ].map((stat, i) => (
        <div key={i} className="space-y-3">
          <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">{stat.value}</div>
          <div className="text-sm text-[#00D2FF] font-bold uppercase tracking-widest">{stat.label}</div>
        </div>
      ))}
    </div>
  </section>
);

const MobileShowcase = () => {
  return (
    <section className="py-32 bg-[#050505] overflow-hidden relative">
      <div className="absolute right-0 top-1/4 w-[600px] h-[600px] bg-[#00D2FF]/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative flex justify-center">
             <div className="relative border-gray-800 bg-gray-900 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-[0_0_60px_rgba(0,210,255,0.2)] ring-1 ring-white/10">
                <div className="w-[148px] h-[18px] bg-gray-900 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
                <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[17px] top-[72px] rounded-s-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
                <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>
                <div className="rounded-[2rem] overflow-hidden w-[272px] h-[572px] bg-white relative">
                   <Image src="https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&w=2670&auto=format&fit=crop" alt="Mobile App" fill className="object-cover" />
                </div>
             </div>
          </div>
          <div className="order-1 lg:order-2">
            <Badge className="mb-6">Mobile First</Badge>
            <h2 className="text-5xl font-bold mb-8 text-white leading-tight">Designed for Thumbs.<br/>Optimized for Eyes.</h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">In developing markets, 85% of traffic is mobile. We don&apos;t just shrink the desktop version; we rebuild the experience for touch.</p>
            <div className="grid sm:grid-cols-2 gap-6">{[{ title: "Lightning Fast", desc: "Sub-second load times on 4G networks." }, { title: "Touch Optimized", desc: "Buttons and interactions sized for fingers." }, { title: "Data Saver", desc: "Optimized assets to save user data plans." }, { title: "PWA Ready", desc: "Can be installed like an app on home screens." }].map((f, i) => (<Card key={i} className="p-6 bg-white/5 border-white/5 hover:bg-white/10 transition-colors"><Smartphone className="w-6 h-6 text-purple-400 mb-4" /><h3 className="font-bold text-lg text-white mb-2">{f.title}</h3><p className="text-sm text-gray-400">{f.desc}</p></Card>))}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const IndustryShowcase = () => {
  const [activeTab, setActiveTab] = useState("ecommerce");
  const tabs = [{ id: "ecommerce", label: "E-Commerce", icon: ShoppingBag, image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2670&auto=format&fit=crop" }, { id: "startup", label: "Startup SaaS", icon: Laptop, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" }, { id: "corporate", label: "Corporate", icon: Building, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop" }];
  const activeContent = tabs.find(t => t.id === activeTab);
  
  return (
    <section id="showcase" className="py-32 container mx-auto px-6">
      <div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Built for Every Industry</h2><p className="text-xl text-gray-400">Real-world examples of what we build.</p></div>
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1 space-y-6 w-full">
          {tabs.map((tab) => (<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-6 p-6 rounded-2xl border transition-all duration-300 text-left group ${activeTab === tab.id ? 'bg-[#D926A9]/10 border-[#D926A9]/50 shadow-[0_0_30px_rgba(217,38,169,0.1)]' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}><div className={`p-4 rounded-xl transition-colors ${activeTab === tab.id ? 'bg-[#D926A9] text-white shadow-lg' : 'bg-white/10 text-gray-400 group-hover:text-white'}`}><tab.icon size={28} /></div><div><h3 className={`font-bold text-xl mb-1 ${activeTab === tab.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{tab.label}</h3><p className="text-sm text-gray-500">Optimized structure for {tab.label.toLowerCase()}.</p></div><ArrowRight className={`ml-auto transition-all ${activeTab === tab.id ? 'opacity-100 text-[#D926A9] translate-x-0' : 'opacity-0 -translate-x-4'}`} /></button>))}
        </div>
        <div className="w-full h-[400px] lg:h-[600px] relative lg:flex-1 mt-8 lg:mt-0">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.4 }} className="absolute inset-0">
              <TiltCard className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#0A0A0C] group">
                <Image src={activeContent?.image || ""} alt={activeContent?.label || ""} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8 right-8"><Badge className="bg-black/50 backdrop-blur-xl border-white/10 mb-2">{activeContent?.label} Template</Badge></div>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { text: "The AI ideation was spot-on. It felt like they read my mind.", name: "Adebayo O.", role: "CEO, TechLagos", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop" },
    { text: "Finally, a way to own my code without paying $10k upfront.", name: "Sarah J.", role: "Founder, Bloom", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2670&auto=format&fit=crop" },
    { text: "The mobile responsiveness is better than apps I've paid double for.", name: "Michael C.", role: "Director, RetailX", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop" },
    { text: "Best decision for our startup. The rent-to-own model saved our runway.", name: "David K.", role: "CTO, FinStart", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop" },
    { text: "Professional, fast, and the code quality is top-tier.", name: "Elena R.", role: "VP Marketing, Sola", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop" }
  ];

  // Infinite loop
  const slides = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-32 container mx-auto px-6 overflow-hidden">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-6 text-white">Loved by Founders</h2>
        <p className="text-xl text-gray-400">Join 1,000+ businesses building their future.</p>
      </div>
      
      <div className="relative w-full overflow-hidden">
        {/* Gradient Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />

        <motion.div 
          className="flex gap-8 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 50 }}
        >
          {slides.map((t, i) => (
            <Card key={i} className="p-10 hover:bg-white/5 border-white/5 transition-colors flex flex-col w-[400px] flex-shrink-0 group hover:border-[#D926A9]/30">
              <div className="mb-8 text-[#D926A9] group-hover:scale-110 transition-transform"><MessageSquare size={40} /></div>
              <p className="text-xl italic text-gray-300 mb-8 flex-1 leading-relaxed">&quot;{t.text}&quot;</p>
              <div className="flex items-center gap-5 mt-auto">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#D926A9]/20">
                  <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <div className="font-bold text-white text-lg">{t.name}</div>
                  <div className="text-sm text-[#00D2FF]">{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// === FAQ SECTION ===
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [
    { q: "Do I really own the website?", a: "Yes! Once your payment plan is complete (usually 12-24 months), we transfer full ownership of the code, domain, and assets to you. It's 100% yours forever." },
    { q: "Can I cancel anytime?", a: "Absolutely. If you decide BuildFlow isn't for you, you can cancel your subscription. However, ownership transfer only happens upon completion of the full term." },
    { q: "Is hosting included?", a: "Yes, high-speed Vercel Edge hosting is included in your monthly fee while you are renting. Once you own it, you can keep hosting with us for a small fee or move it anywhere." },
    { q: "How fast is delivery?", a: "Thanks to our AI-hybrid model, we typically deliver the first working version within 5-7 business days for standard plans." },
    { q: "What tech stack do you use?", a: "We build exclusively with Next.js, React, Tailwind CSS, and TypeScript. This ensures your site is modern, fast, and scalable." }
  ];

  return (
    <section className="py-32 container mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Frequently Asked Questions</h2>
        <p className="text-xl text-gray-400">Everything you need to know about the rent-to-own model.</p>
      </div>
      <div className="max-w-3xl mx-auto space-y-6">
        {items.map((item, i) => (
          <Card key={i} className="overflow-hidden border-white/5 bg-white/[0.02]">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between items-center p-8 text-left hover:bg-white/5 transition-colors"
            >
              <span className="font-bold text-white text-xl">{item.q}</span>
              <ChevronDown className={`text-gray-400 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 pb-8 text-gray-400 text-lg leading-relaxed"
                >
                  {item.a}
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        ))}
      </div>
    </section>
  );
};

// --- MAIN COMPONENT ---

export default function Home() {
  const { } = useTheme(); 

  return (
    <div className="min-h-screen bg-[#030014] text-white font-sans overflow-x-hidden transition-colors duration-500">
      
      <div className="fixed inset-0 z-0">
        <WaveBackground />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>
      </div>

      <Navbar />

      <main className="relative z-10">
        
        {/* === HERO SECTION === */}
        <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Massive Aurora Background Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl z-[-1] opacity-60">
               <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#D926A9]/30 rounded-full blur-[120px] animate-pulse" />
               <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#00D2FF]/30 rounded-full blur-[150px] animate-pulse delay-1000" />
            </div>

            {/* Dynamic Abstract Background Image */}
            <div className="absolute inset-0 z-[-2]">
               <Image 
                 src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2832&auto=format&fit=crop" 
                 alt="Abstract Fluid Background" 
                 fill 
                 className="object-cover opacity-20" 
                 priority
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent" />
               <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/50 via-transparent to-transparent" />
            </div>

            <motion.div 
               variants={containerVariants}
               initial="hidden"
               animate="visible"
               className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center"
            >
                <div className="max-w-5xl w-full text-center relative group">
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#D926A9]/40 bg-[#D926A9]/10 text-[#D926A9] text-sm font-bold tracking-widest mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(217,38,169,0.3)]">
                        <Sparkles size={16} className="animate-pulse"/> V2.0 LIVE
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-7xl md:text-9xl font-extrabold tracking-tighter mb-8 leading-[1.1] text-white drop-shadow-2xl">
                        Build <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D926A9] via-[#9F13FF] to-[#00D2FF] animate-gradient-x">Beyond</span><br/>
                        Expectations.
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-xl md:text-3xl text-gray-300 max-w-3xl mx-auto mb-14 leading-relaxed font-light">
                        The speed of AI meets the precision of hand-coded engineering. 
                        Launch production-ready sites without the heavy upfront cost.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                        <Button size="lg" className="shadow-[0_0_50px_rgba(217,38,169,0.6)]">
                            Start Building Now
                        </Button>
                        <Button variant="outline" size="lg">
                            View Pricing Plans
                        </Button>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mt-16 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-10 text-sm text-gray-400 font-semibold tracking-wide">
                        <span className="flex items-center gap-3"><Check size={18} className="text-green-400"/> No Credit Card</span>
                        <span className="flex items-center gap-3"><Check size={18} className="text-green-400"/> 14-Day Guarantee</span>
                        <span className="flex items-center gap-3"><Check size={18} className="text-green-400"/> Cancel Anytime</span>
                    </motion.div>
                </div>
            </motion.div>
        </section>
        {/* === HERO SECTION END === */}

        <Marquee />
        <TechStackGrid />
        <UsageDiagram />
        <StatsSection />
        <DetailedProcess />
        <ClientSlideshow />
        <MobileShowcase />
        <IndustryShowcase />
        <Testimonials />

        {/* PRICING */}
        <section id="pricing" className="py-32 container mx-auto px-6">
             <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Flexible Pricing</h2>
                <p className="text-xl text-gray-400">Pay as you grow. Own it when you&apos;re ready.</p>
             </div>
             <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {[
                    { name: "Starter", price: "₦25,000", features: ["AI Ideation", "1 Design Concept", "Basic SEO"] },
                    { name: "Growth", price: "₦45,000", highlight: true, features: ["3 Design Concepts", "Advanced Animations", "Analytics", "Priority Support"] },
                    { name: "Enterprise", price: "Custom", features: ["Unlimited Concepts", "Dedicated UI/UX", "Custom Integrations", "White-labeling"] },
                ].map((plan, i) => (
                    <Card key={i} className={`p-10 flex flex-col relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${plan.highlight ? 'border-[#D926A9]/50 shadow-[0_0_60px_-10px_rgba(217,38,169,0.25)] bg-[#D926A9]/5' : ''}`}>
                        {plan.highlight && <div className="absolute top-0 right-0 bg-gradient-to-l from-[#D926A9] to-purple-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl shadow-lg">POPULAR</div>}
                        <div className="mb-8"><h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3><div className="flex items-baseline gap-1"><span className="text-4xl font-bold text-white">{plan.price}</span><span className="text-sm text-gray-400">/ bi-weekly</span></div></div>
                        <ul className="space-y-4 mb-10 flex-1">{plan.features.map((feature, idx) => (<li key={idx} className="flex gap-3 text-sm text-gray-300"><Check className="w-5 h-5 shrink-0 text-[#D926A9]" />{feature}</li>))}</ul>
                        <Button variant={plan.highlight ? "default" : "outline"} className="w-full">{plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}</Button>
                    </Card>
                ))}
             </div>
        </section>

        <FAQ />

        {/* === UPDATED CTA SECTION === */}
        <section className="py-32 container mx-auto px-6">
          <div className="relative rounded-[3rem] overflow-hidden border border-white/10 bg-[#0A0A0C]/50 backdrop-blur-2xl shadow-[0_0_100px_rgba(217,38,169,0.15)] group hover:border-[#D926A9]/30 transition-all duration-700">
             <div className="absolute inset-0 bg-gradient-to-br from-[#D926A9]/10 via-transparent to-[#00D2FF]/10 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
             <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#D926A9]/20 rounded-full blur-[150px] animate-pulse" />
             <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#00D2FF]/20 rounded-full blur-[150px] animate-pulse delay-1000" />

             <div className="relative z-10 px-6 py-24 md:py-32 text-center max-w-5xl mx-auto">
                <Badge className="mb-8 bg-white/5 text-white border-white/10 py-2 px-5 backdrop-blur-md shadow-lg">
                   <Sparkles size={16} className="mr-2 text-[#D926A9]" /> Launch Your Platform
                </Badge>
                
                <h2 className="text-5xl md:text-8xl font-bold mb-10 tracking-tight text-white leading-tight">
                   Ready to Own <br className="hidden md:block"/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D926A9] via-[#9F13FF] to-[#00D2FF] animate-gradient-x">Your Digital Future?</span>
                </h2>
                
                <p className="text-xl md:text-2xl text-gray-300 mb-14 max-w-3xl mx-auto leading-relaxed">
                   Join thousands of businesses digitizing smarter. <br className="hidden md:block"/>
                   No hidden fees. Just high-performance results.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                   <Button size="lg" className="h-16 px-12 text-xl font-bold shadow-[0_0_60px_rgba(217,38,169,0.5)]">
                      Start Building Now
                   </Button>
                   <Button variant="outline" size="lg" className="h-16 px-12 text-xl">
                      Book a Strategy Call
                   </Button>
                </div>
             </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-white/5 bg-[#030014] py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 text-sm text-gray-400">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 font-bold text-2xl text-white mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(217,38,169,0.3)]">
                <BrandLogo />
              </div>
              BuildFlow
            </div>
            <p className="max-w-sm text-lg leading-relaxed">Democratizing web development with AI efficiency and human expertise. Building the future, one pixel at a time.</p>
          </div>
          <div><h4 className="font-bold text-white text-lg mb-6">Legal</h4><ul className="space-y-4"><li><a href="#" className="hover:text-[#D926A9] transition-colors">Privacy Policy</a></li><li><a href="#" className="hover:text-[#D926A9] transition-colors">Terms of Service</a></li></ul></div>
          <div><h4 className="font-bold text-white text-lg mb-6">Contact</h4><ul className="space-y-4"><li><a href="mailto:support@buildflow.ai" className="hover:text-[#D926A9] transition-colors">support@buildflow.ai</a></li><li>Lagos, Nigeria</li></ul></div>
        </div>
      </footer>
    </div>
  );
}
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useInView, useAnimation, AnimatePresence } from "framer-motion";
import { Phone, Mail, MessageCircle, ArrowRight, ChevronDown, Menu, X, Star, MapPin, Check, Plus, Minus, Instagram, Facebook, Linkedin, Youtube, MoveRight, Sparkles, Home, Building2, ChefHat, Layers, DoorOpen, Layout, Box, Lightbulb, Hammer, Sofa, Palette, Ruler } from "lucide-react";

// ─── FONTS ───────────────────────────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: auto; }
    body { background: #111111; color: #F5F5F5; font-family: 'Inter', sans-serif; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: #111111; }
    ::-webkit-scrollbar-thumb { background: #C9A96E; border-radius: 2px; }
    ::selection { background: #C9A96E33; color: #F5F5F5; }
    .cormorant { font-family: 'Cormorant Garamond', serif; }
    .gold { color: #C9A96E; }
    .gold-gradient { background: linear-gradient(135deg, #C9A96E, #E8C987, #A67C52); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .glass { background: rgba(255,255,255,0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.06); }
    .glass-gold { background: rgba(201,169,110,0.05); backdrop-filter: blur(20px); border: 1px solid rgba(201,169,110,0.15); }
    .progress-bar { position: fixed; top: 0; left: 0; height: 2px; background: linear-gradient(90deg, #C9A96E, #E8C987); z-index: 9999; transform-origin: left; }
    .cursor-glow { position: fixed; pointer-events: none; z-index: 9998; width: 400px; height: 400px; border-radius: 50%; background: radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 70%); transform: translate(-50%, -50%); transition: transform 0.1s ease; }
    .marquee-container { overflow: hidden; white-space: nowrap; }
    .marquee-track { display: inline-flex; animation: marquee 30s linear infinite; }
    .marquee-track:hover { animation-play-state: paused; }
    @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    .img-zoom { overflow: hidden; }
    .img-zoom img { transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
    .img-zoom:hover img { transform: scale(1.08); }
    .magnetic-btn { transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
    .text-stroke { -webkit-text-stroke: 1px rgba(201,169,110,0.4); color: transparent; }
    @media (max-width: 768px) { .cursor-glow { display: none; } }
  `}</style>
);

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const GOLD = "#C9A96E";
const images = {
  hero: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&q=85",
  hero2: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=85",
  about: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=85",
  about2: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=85",
  p1: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
  p2: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=80",
  p3: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
  p4: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80",
  p5: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
  p6: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  p7: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
  p8: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
};

const navLinks = ["Home","About","Services","Projects","Process","Testimonials","FAQ","Contact"];

const services = [
  { icon: Home, title: "Residential Design", desc: "Bespoke living spaces crafted around your personality, lifestyle, and deepest aesthetic sensibilities." },
  { icon: Building2, title: "Commercial Interiors", desc: "Workspace environments that elevate brand identity and inspire the people within them." },
  { icon: ChefHat, title: "Modular Kitchen", desc: "Precision-engineered kitchens where form meets function in perfect, seamless harmony." },
  { icon: Layers, title: "False Ceiling", desc: "Architectural ceiling treatments that add drama, depth, and distinction to any space." },
  { icon: DoorOpen, title: "Wardrobe Design", desc: "Tailored storage solutions that feel as personal and refined as couture." },
  { icon: Ruler, title: "Space Planning", desc: "Intelligent spatial choreography that maximises every square foot with intention." },
  { icon: Box, title: "3D Visualization", desc: "Photorealistic renders that let you experience your future space before a single wall is touched." },
  { icon: Hammer, title: "Turnkey Projects", desc: "End-to-end execution — from bare shell to move-in ready — without a moment of stress." },
  { icon: Sofa, title: "Furniture Design", desc: "Custom furniture conceived for your space alone, crafted by artisans who share our standards." },
  { icon: Lightbulb, title: "Lighting Design", desc: "Curated lighting narratives that sculpt atmosphere and bring architecture to life." },
  { icon: Palette, title: "Renovation", desc: "Thoughtful transformation of existing spaces — preserving soul while redefining the aesthetic." },
  { icon: Layout, title: "Home Styling", desc: "The final layer of refinement: objects, textiles, and art that make a house feel unmistakably yours." },
];

const stats = [
  { value: 500, suffix: "+", label: "Design Concepts" },
  { value: 100, suffix: "+", label: "Completed Spaces" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 5, suffix: "★", label: "Premium Rating" },
];

const projects = [
  { img: images.p1, title: "The Obsidian Residence", cat: "Living Room", loc: "Jubilee Hills, Hyderabad" },
  { img: images.p2, title: "Serene Master Suite", cat: "Bedroom", loc: "Banjara Hills, Hyderabad" },
  { img: images.p3, title: "Culinary Atelier", cat: "Kitchen", loc: "Gachibowli, Hyderabad" },
  { img: images.p4, title: "Velvet Dining", cat: "Dining", loc: "Madhapur, Hyderabad" },
  { img: images.p5, title: "Executive Penthouse", cat: "Villa", loc: "Film Nagar, Hyderabad" },
  { img: images.p6, title: "Studio Noir Office", cat: "Office", loc: "HITEC City, Hyderabad" },
  { img: images.p7, title: "The Bronze Loft", cat: "Living Room", loc: "Kondapur, Hyderabad" },
  { img: images.p8, title: "Luxury Sky Villa", cat: "Villa", loc: "Kokapet, Hyderabad" },
];

const processSteps = [
  { num: "01", title: "Consultation", desc: "We begin by listening — deeply understanding your vision, lifestyle, and the feeling you want every room to evoke." },
  { num: "02", title: "Concept Development", desc: "Our designers craft a bespoke concept board — mood, palette, materials, and spatial story unique to your project." },
  { num: "03", title: "Space Planning", desc: "Intelligent floor plans that choreograph movement, light, and function with architectural precision." },
  { num: "04", title: "Material Selection", desc: "We curate finishes, fabrics, stones, and textures from premium suppliers — every material chosen with intention." },
  { num: "05", title: "3D Visualization", desc: "Photorealistic renders reveal your completed space before execution begins, allowing confident decisions." },
  { num: "06", title: "Execution", desc: "Our craftsmen and project managers execute with military precision, maintaining quality at every milestone." },
  { num: "07", title: "Final Handover", desc: "The last layer — styling, art placement, lighting calibration — until the space feels exactly right." },
];

const testimonials = [
  { name: "Priya Reddy", role: "Homeowner, Jubilee Hills", rating: 5, text: "Ghruham didn't just design our home — they understood our soul and translated it into space. Every corner feels intentional, every material feels personal. I've never experienced this level of craftsmanship." },
  { name: "Arjun Mehta", role: "Director, TechVentures", rating: 5, text: "Our office transformation was nothing short of extraordinary. The team's attention to how space affects productivity and culture is remarkable. Clients constantly ask who designed our workspace." },
  { name: "Kavitha Sharma", role: "Homeowner, Banjara Hills", rating: 5, text: "From concept to handover, the experience was seamless and genuinely luxurious. They treated our home as their own masterpiece. The result exceeded everything we imagined." },
  { name: "Rohit Nair", role: "Villa Owner, Film Nagar", rating: 5, text: "Three floors, twelve rooms, zero compromises. Ghruham brought a vision we couldn't even fully articulate and made it real. The villa feels like it belongs in a design magazine." },
];

const faqs = [
  { q: "How much does interior design cost?", a: "Projects are priced based on scope, finish level, and complexity. Residential projects typically range from ₹800 to ₹3,500 per sq.ft. We provide a detailed, transparent estimate after our initial consultation — no hidden costs, ever." },
  { q: "Do you offer turnkey projects?", a: "Yes. Our turnkey service covers everything from bare shell to fully furnished, styled, and move-in ready space. You hand us the keys; we hand back a home." },
  { q: "How long does a project take?", a: "A 2BHK typically takes 45–60 days, a full villa 90–120 days. Timelines are agreed upfront and managed with weekly progress updates so you're never in the dark." },
  { q: "Do you provide 3D designs before execution?", a: "Every project includes photorealistic 3D visualizations of all key spaces. You approve the look before a single wall is touched — complete design confidence." },
  { q: "Can I customize every element?", a: "Entirely. Nothing in a Ghruham project is off-the-shelf unless you want it to be. Every material, fixture, and furniture piece can be tailored to your specification." },
  { q: "Which locations do you serve?", a: "We are based in Hyderabad and serve all areas including Jubilee Hills, Banjara Hills, Gachibowli, Madhapur, HITEC City, Film Nagar, Kondapur, and surrounding areas. We also take select outstation projects." },
];

const marqueeItems = ["Luxury Interiors", "Premium Craftsmanship", "Hyderabad's Finest", "Timeless Design", "Bespoke Spaces", "Architectural Excellence", "Sacred Spaces", "Modern Elegance"];

// ─── ANIMATION VARIANTS ──────────────────────────────────────────────────────
const fadeUp = { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] } } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

// ─── HOOKS ───────────────────────────────────────────────────────────────────
function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

// ─── LOADER ──────────────────────────────────────────────────────────────────
function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(onComplete, 400); return 100; }
        return p + Math.random() * 8 + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ background: "#0A0A0A" }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
        <div className="cormorant text-6xl font-light tracking-[0.3em] gold-gradient mb-2">GHRUHAM</div>
        <div className="text-xs tracking-[0.4em] text-white/30 uppercase mb-16">Interior Design Studio</div>
        <div className="w-64 h-px bg-white/10 mx-auto relative overflow-hidden">
          <motion.div className="absolute inset-y-0 left-0" style={{ background: `linear-gradient(90deg, ${GOLD}, #E8C987)`, width: `${progress}%`, transition: "width 0.1s ease" }} />
        </div>
        <div className="mt-4 text-xs tracking-widest text-white/20">{Math.min(100, Math.round(progress))}%</div>
      </motion.div>
    </motion.div>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <motion.div className="progress-bar" style={{ scaleX }} />;
}

// ─── CURSOR GLOW ─────────────────────────────────────────────────────────────
function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  useEffect(() => {
    const move = e => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div className="cursor-glow" style={{ left: pos.x, top: pos.y }} />;
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.onChange(v => setScrolled(v > 50));
  }, [scrollY]);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-500"
        style={{ background: scrolled ? "rgba(17,17,17,0.92)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          <motion.div whileHover={{ scale: 1.02 }} className="cormorant text-2xl font-medium tracking-[0.2em] gold-gradient cursor-pointer" onClick={() => scrollTo("home")}>
            GHRUHAM
          </motion.div>
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollTo(link)} className="text-xs tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300 uppercase">
                {link}
              </button>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo("contact")}
              className="magnetic-btn px-6 py-2.5 text-xs tracking-[0.15em] uppercase font-medium border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#111] transition-all duration-300"
            >
              Book Consultation
            </motion.button>
          </div>
          <button className="lg:hidden text-white/70" onClick={() => setMobileOpen(true)}>
            <Menu size={22} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[9999] flex flex-col"
            style={{ background: "#0D0D0D" }}
          >
            <div className="flex items-center justify-between p-6 border-b border-white/05">
              <div className="cormorant text-2xl tracking-[0.2em] gold-gradient">GHRUHAM</div>
              <button onClick={() => setMobileOpen(false)} className="text-white/50"><X size={22} /></button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-8 gap-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link}
                  initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  onClick={() => scrollTo(link)}
                  className="cormorant text-4xl font-light text-white/70 hover:text-[#C9A96E] transition-colors text-left"
                >
                  {link}
                </motion.button>
              ))}
            </div>
            <div className="p-8">
              <button onClick={() => scrollTo("contact")} className="w-full py-4 border border-[#C9A96E] text-[#C9A96E] text-xs tracking-[0.2em] uppercase">
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <img src={images.hero} alt="Luxury Interior" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(17,17,17,0.55) 0%, rgba(17,17,17,0.3) 40%, rgba(17,17,17,0.75) 100%)" }} />
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-12 lg:right-24 w-px h-32 bg-gradient-to-b from-transparent via-[#C9A96E] to-transparent hidden lg:block"
      />
      <motion.div
        animate={{ y: [0, 15, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 left-12 lg:left-24 w-16 h-px bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent hidden lg:block"
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-4xl">
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-[#C9A96E]" />
            <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">Hyderabad's Premium Studio</span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="cormorant text-6xl lg:text-8xl xl:text-9xl font-light leading-[0.9] mb-8">
            Designing Spaces<br />
            <em className="text-stroke">That Feel</em><br />
            <span className="gold-gradient">Like Home.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-base lg:text-lg text-white/50 leading-relaxed mb-12 max-w-xl font-light">
            Premium interior design for modern homes and commercial spaces. Every project is a singular work of art.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: GOLD, color: "#111" }} whileTap={{ scale: 0.98 }}
              className="magnetic-btn flex items-center gap-3 px-8 py-4 border border-[#C9A96E] text-[#C9A96E] text-xs tracking-[0.2em] uppercase transition-all duration-300"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Book Consultation <ArrowRight size={14} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="magnetic-btn flex items-center gap-3 px-8 py-4 bg-white/05 text-white/70 text-xs tracking-[0.2em] uppercase border border-white/10 hover:bg-white/10 transition-all duration-300"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Projects <MoveRight size={14} />
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 cursor-pointer"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={14} />
      </motion.div>
    </section>
  );
}

// ─── MARQUEE ─────────────────────────────────────────────────────────────────
function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="py-5 border-y border-white/05 overflow-hidden" style={{ background: "#0D0D0D" }}>
      <div className="marquee-container">
        <div className="marquee-track">
          {items.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 mx-8">
              <span className="text-xs tracking-[0.3em] text-white/25 uppercase">{item}</span>
              <span className="text-[#C9A96E] text-lg">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 lg:py-40 max-w-7xl mx-auto px-6 lg:px-12">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A96E]" />
            <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">Our Philosophy</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="cormorant text-5xl lg:text-6xl font-light leading-[1.05] mb-8">
            Where Architecture<br />Meets <em className="gold">Emotion.</em>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/45 leading-relaxed mb-6 font-light">
            At Ghruham, we believe that a home is not merely a structure — it is the physical expression of who you are. Every space we design carries an emotional intelligence: it knows when to inspire, when to comfort, and when to simply let you breathe.
          </motion.p>
          <motion.p variants={fadeUp} className="text-white/45 leading-relaxed mb-10 font-light">
            Our process is rooted in deep listening. Before a single line is drawn, we spend time understanding you — your rituals, your aspirations, the feeling you want to wake up to every morning. What emerges is never a template; it is a singular, irreplaceable space designed for one life: yours.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            {["Craftsmanship", "Timeless Design", "Precision Execution"].map(tag => (
              <span key={tag} className="px-4 py-2 glass-gold text-xs tracking-[0.15em] text-[#C9A96E] uppercase">{tag}</span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 60 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1, delay: 0.3 }} className="relative">
          <div className="img-zoom aspect-[4/5] overflow-hidden">
            <img src={images.about} alt="Interior craftsmanship" className="w-full h-full object-cover" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 }}
            className="absolute -bottom-8 -left-8 p-6 glass-gold max-w-[220px] hidden lg:block"
          >
            <div className="cormorant text-4xl font-light gold mb-1">8+</div>
            <div className="text-xs text-white/40 leading-relaxed">Years of design excellence across Hyderabad</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function StatCounter({ value, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCounter(value, 2200, inView);
  return (
    <div ref={ref} className="text-center">
      <div className="cormorant text-6xl lg:text-7xl font-light gold-gradient mb-2">
        {count}{suffix}
      </div>
      <div className="text-xs tracking-[0.2em] text-white/35 uppercase">{label}</div>
    </div>
  );
}

function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}
          className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6"
        >
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp}>
              <StatCounter {...s} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── SERVICES ────────────────────────────────────────────────────────────────
function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="py-32 lg:py-40 max-w-7xl mx-auto px-6 lg:px-12">
      <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="mb-20">
        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-[#C9A96E]" />
          <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">What We Do</span>
        </motion.div>
        <motion.h2 variants={fadeUp} className="cormorant text-5xl lg:text-6xl font-light leading-[1.05]">
          Every Space,<br />Elevated.
        </motion.h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "rgba(255,255,255,0.04)" }}>
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.06 }}
            whileHover={{ backgroundColor: "rgba(201,169,110,0.04)" }}
            className="p-8 lg:p-10 cursor-pointer group transition-all duration-400"
            style={{ background: "#111111" }}
          >
            <div className="w-10 h-10 flex items-center justify-center mb-6 border border-white/08 group-hover:border-[#C9A96E]/30 transition-all duration-300">
              <s.icon size={18} className="text-white/30 group-hover:text-[#C9A96E] transition-colors duration-300" />
            </div>
            <h3 className="cormorant text-2xl font-medium mb-3 text-white/80 group-hover:text-white transition-colors">{s.title}</h3>
            <p className="text-sm text-white/30 leading-relaxed group-hover:text-white/45 transition-colors">{s.desc}</p>
            <div className="mt-6 flex items-center gap-2 text-[#C9A96E]/0 group-hover:text-[#C9A96E]/60 transition-all duration-300 text-xs tracking-widest uppercase">
              <span>Explore</span><ArrowRight size={12} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────
function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("All");
  const cats = ["All", "Living Room", "Bedroom", "Kitchen", "Villa", "Office"];
  const filtered = filter === "All" ? projects : projects.filter(p => p.cat === filter);

  return (
    <section id="projects" ref={ref} className="py-32 lg:py-40" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="mb-16">
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A96E]" />
            <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">Portfolio</span>
          </motion.div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.h2 variants={fadeUp} className="cormorant text-5xl lg:text-6xl font-light leading-[1.05]">
              Selected<br />Works.
            </motion.h2>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
              {cats.map(cat => (
                <button
                  key={cat} onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${filter === cat ? "bg-[#C9A96E] text-[#111]" : "border border-white/10 text-white/40 hover:border-white/25 hover:text-white/60"}`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filtered.map((p, i) => (
              <motion.div
                key={p.title} layout
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`img-zoom relative group cursor-pointer overflow-hidden ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""} ${i === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
                style={{ aspectRatio: (i === 0 || i === 4) ? "16/9" : "4/5" }}
              >
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                  <div className="text-[10px] tracking-[0.3em] text-[#C9A96E] uppercase mb-2">{p.cat}</div>
                  <h3 className="cormorant text-2xl font-light text-white mb-1">{p.title}</h3>
                  <div className="flex items-center gap-1 text-white/40 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-400 delay-100">
                    <MapPin size={10} /> {p.loc}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ─── PARALLAX SPLIT ──────────────────────────────────────────────────────────
function ParallaxSplit() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={ref} className="relative h-[70vh] overflow-hidden flex items-center justify-center">
      <motion.div className="absolute inset-0" style={{ y }}>
        <img src={images.hero2} alt="Luxury space" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(17,17,17,0.65)" }} />
      </motion.div>
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="cormorant text-5xl lg:text-7xl font-light italic text-white/90 leading-tight">
            "We don't design rooms.<br />
            <span className="gold">We design lives."</span>
          </div>
          <div className="mt-6 text-xs tracking-[0.4em] text-white/30 uppercase">— Ghruham Design Studio</div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── PROCESS ─────────────────────────────────────────────────────────────────
function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" ref={ref} className="py-32 lg:py-40 max-w-7xl mx-auto px-6 lg:px-12">
      <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="mb-20">
        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-[#C9A96E]" />
          <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">How We Work</span>
        </motion.div>
        <motion.h2 variants={fadeUp} className="cormorant text-5xl lg:text-6xl font-light">
          The Journey<br />to Extraordinary.
        </motion.h2>
      </motion.div>

      <div className="space-y-0">
        {processSteps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.1 }}
            className="group flex gap-8 lg:gap-16 py-8 border-b border-white/05 hover:border-[#C9A96E]/20 transition-all duration-400 cursor-pointer"
          >
            <div className="cormorant text-4xl font-light text-white/10 group-hover:text-[#C9A96E]/40 transition-colors duration-400 min-w-[60px] pt-1">
              {step.num}
            </div>
            <div className="flex-1">
              <h3 className="cormorant text-2xl lg:text-3xl font-light text-white/70 group-hover:text-white transition-colors mb-3">{step.title}</h3>
              <p className="text-sm text-white/30 leading-relaxed group-hover:text-white/45 transition-colors max-w-2xl">{step.desc}</p>
            </div>
            <div className="hidden lg:flex items-center text-[#C9A96E]/0 group-hover:text-[#C9A96E]/50 transition-all duration-400">
              <ArrowRight size={20} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" ref={ref} className="py-32 lg:py-40" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="mb-20">
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A96E]" />
            <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">Client Stories</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="cormorant text-5xl lg:text-6xl font-light">
            What Our<br />Clients Say.
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="p-8 lg:p-10 glass transition-all duration-400"
            >
              <div className="flex gap-1 mb-6">
                {Array(t.rating).fill(0).map((_, j) => (
                  <Star key={j} size={12} fill={GOLD} color={GOLD} />
                ))}
              </div>
              <p className="cormorant text-xl font-light text-white/70 leading-relaxed mb-8 italic">"{t.text}"</p>
              <div className="flex items-center gap-4 pt-6 border-t border-white/05">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium text-[#111]" style={{ background: `linear-gradient(135deg, ${GOLD}, #E8C987)` }}>
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm text-white/70 font-medium">{t.name}</div>
                  <div className="text-xs text-white/30">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" ref={ref} className="py-32 lg:py-40 max-w-7xl mx-auto px-6 lg:px-12">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A96E]" />
            <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">Questions</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="cormorant text-5xl lg:text-6xl font-light mb-8">
            Frequently<br />Asked.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/35 leading-relaxed font-light">
            Clarity before commitment. We believe in complete transparency — from pricing to process to timelines. If you don't find your answer here, reach us directly.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="space-y-0">
          {faqs.map((faq, i) => (
            <motion.div key={i} variants={fadeUp} className="border-b border-white/05">
              <button
                className="w-full flex items-center justify-between py-6 text-left gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-sm lg:text-base text-white/65 hover:text-white transition-colors leading-relaxed">{faq.q}</span>
                <div className="flex-shrink-0 w-6 h-6 border border-white/15 flex items-center justify-center text-[#C9A96E]">
                  {open === i ? <Minus size={12} /> : <Plus size={12} />}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-white/35 leading-relaxed pb-6 font-light">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", service: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email) {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      setForm({ name: "", email: "", phone: "", message: "", service: "" });
    }
  };

  return (
    <section id="contact" ref={ref} className="py-32 lg:py-40" style={{ background: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger} className="mb-20">
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A96E]" />
            <span className="text-xs tracking-[0.35em] text-[#C9A96E] uppercase">Get In Touch</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="cormorant text-5xl lg:text-6xl font-light">
            Begin Your<br />Design Journey.
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9 }}>
            <p className="text-white/40 leading-relaxed mb-12 font-light">
              Every great space begins with a conversation. Tell us about your project, your vision, your timeline — and we'll tell you exactly how we can transform it into something extraordinary.
            </p>
            <div className="space-y-6 mb-12">
              {[
                { icon: Phone, label: "Call Us", value: "+91 63012 20281", href: "tel:+916301220281" },
                { icon: MessageCircle, label: "WhatsApp", value: "+91 63012 20281", href: "https://wa.me/916301220281" },
                { icon: Mail, label: "Email", value: "shyyyam3@gmail.com", href: "mailto:shyyyam3@gmail.com" },
                { icon: MapPin, label: "Location", value: "Hyderabad, Telangana", href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 border border-white/08 flex items-center justify-center group-hover:border-[#C9A96E]/30 transition-all">
                    <Icon size={16} className="text-white/30 group-hover:text-[#C9A96E] transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-white/25 tracking-widest uppercase mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-sm text-white/60 hover:text-[#C9A96E] transition-colors">{value}</a>
                    ) : (
                      <div className="text-sm text-white/60">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <a
              href="https://wa.me/916301220281"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-xs tracking-[0.2em] uppercase text-white font-medium transition-all duration-300 hover:opacity-90"
              style={{ background: "#25D366" }}
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </motion.div>

          {/* Right — Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}
            className="p-8 lg:p-10 glass"
          >
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-14 h-14 border border-[#C9A96E] flex items-center justify-center mb-6">
                  <Check size={24} className="text-[#C9A96E]" />
                </div>
                <h3 className="cormorant text-3xl font-light mb-3">Message Received</h3>
                <p className="text-white/35 text-sm">We'll be in touch within 24 hours.</p>
              </motion.div>
            ) : (
              <div className="space-y-5">
                <h3 className="cormorant text-2xl font-light mb-6">Book a Consultation</h3>
                {[
                  { field: "name", placeholder: "Your Full Name", type: "text" },
                  { field: "email", placeholder: "Email Address", type: "email" },
                  { field: "phone", placeholder: "Phone Number", type: "tel" },
                ].map(({ field, placeholder, type }) => (
                  <input
                    key={field} type={type} placeholder={placeholder} value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    className="w-full px-4 py-3.5 text-sm bg-white/03 border border-white/08 text-white/70 placeholder-white/20 focus:outline-none focus:border-[#C9A96E]/40 transition-colors"
                  />
                ))}
                <select
                  value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3.5 text-sm bg-[#111] border border-white/08 text-white/50 focus:outline-none focus:border-[#C9A96E]/40 transition-colors"
                >
                  <option value="">Select a Service</option>
                  {services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
                <textarea
                  placeholder="Tell us about your project..." value={form.message} rows={4}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3.5 text-sm bg-white/03 border border-white/08 text-white/70 placeholder-white/20 focus:outline-none focus:border-[#C9A96E]/40 transition-colors resize-none"
                />
                <motion.button
                  whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                  onClick={handleSubmit}
                  className="w-full py-4 text-xs tracking-[0.2em] uppercase font-medium text-[#111] transition-all"
                  style={{ background: `linear-gradient(135deg, ${GOLD}, #E8C987)` }}
                >
                  Send Message
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const socials = [
    { icon: Instagram, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Youtube, href: "#" },
  ];

  return (
    <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="cormorant text-3xl font-light tracking-[0.2em] gold-gradient mb-4">GHRUHAM</div>
            <p className="text-sm text-white/25 leading-relaxed mb-6 max-w-xs font-light">
              Hyderabad's premier interior design studio — where every space becomes a timeless expression of its inhabitants.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }, i) => (
                <a key={i} href={href} className="w-9 h-9 border border-white/08 flex items-center justify-center text-white/25 hover:border-[#C9A96E]/40 hover:text-[#C9A96E] transition-all duration-300">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] text-white/25 uppercase mb-5">Navigation</div>
            <div className="space-y-3">
              {navLinks.map(link => (
                <button key={link} onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                  className="block text-sm text-white/30 hover:text-[#C9A96E] transition-colors text-left">
                  {link}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] text-white/25 uppercase mb-5">Contact</div>
            <div className="space-y-3 text-sm text-white/30">
              <div>+91 63012 20281</div>
              <div>shyyyam3@gmail.com</div>
              <div className="leading-relaxed">Hyderabad,<br />Telangana, India</div>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/04 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-white/15">© 2025 Ghruham Design Studio. All rights reserved.</div>
          <div className="text-xs text-white/10 tracking-widest">CRAFTING EXCEPTIONAL SPACES</div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <FontLoader />
      <AnimatePresence mode="wait">
        {!loaded && <Loader key="loader" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <ProgressBar />
          <CursorGlow />
          <Navbar />
          <Hero />
          <Marquee />
          <About />
          <Stats />
          <Services />
          <Projects />
          <ParallaxSplit />
          <Process />
          <Testimonials />
          <FAQ />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </>
  );
}

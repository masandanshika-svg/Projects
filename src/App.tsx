import { useState } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Star, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Eye,
  Check,
  X,
  Plus,
  Minus,
  Sparkles,
  Award,
  Sparkle
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

// Curated selection of 8 minimalist, sustainably crafted products
const PRODUCTS = [
  {
    id: 1,
    name: "SÖREN Lounge Chair",
    price: "₹2,999.00",
    category: "furniture",
    rating: 4.8,
    reviews: 145,
    description: "A weightless modern lounger constructed with sustainably sourced white ash frame and tension-stitched raw canvas sling.",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&auto=format&fit=crop&q=80",
    tag: "Best Seller",
    dimensions: "H 84cm × W 68cm × D 72cm",
    material: "Solid European Ash, 100% Unbleached Cotton Canvas, Steel Connectors",
    details: [
      "Ergonomically contoured canvas sling conforms to natural body posture",
      "Matte water-based non-toxic protective lacquer finish",
      "Fully collapsible design with zero-tool rapid setup assembly"
    ],
    colors: [
      { name: "Raw Canvas", value: "#e4e4e7" },
      { name: "Charcoal Black", value: "#18181b" },
      { name: "Forest Moss", value: "#3f6212" }
    ],
    inStock: true
  },
  {
    id: 2,
    name: "KRONA Matte Chronograph",
    price: "₹1,499.00",
    category: "accessories",
    rating: 4.9,
    reviews: 232,
    description: "A stark titanium timepiece featuring an ultra-slim sandblasted casing and robust water-resistant fluoroelastomer strap.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    tag: "Trending",
    dimensions: "Case Diameter: 40mm, Thickness: 8.2mm",
    material: "Grade-2 Aerospace Titanium, Sapphire Crystal, Viton Strap",
    details: [
      "Precision Japanese quartz movement with dual-register stopwatch subdials",
      "Scratch-resistant synthetic sapphire window crystal",
      "Waterproofing rated up to 5 ATM for casual swimming depth resistance"
    ],
    colors: [
      { name: "Space Gray", value: "#27272a" },
      { name: "Stellar Silver", value: "#a1a1aa" }
    ],
    inStock: true
  },
  {
    id: 3,
    name: "VALO Studio ANC Headphones",
    price: "₹1,999.00",
    category: "audio",
    rating: 4.7,
    reviews: 104,
    description: "Immersive over-ear hybrid active noise-cancelling headphones fitted with memory foam earcups covered in breathable knit.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    tag: "Eco-Friendly",
    dimensions: "Weight: 245g, USB-C Charge Cable included",
    material: "Recycled ABS Thermoplastic, Memory Foam, Alcantara Trim",
    details: [
      "Custom 40mm electrodynamic drivers delivering clinical acoustic definition",
      "Up to 45 hours of playback time with active ANC mode fully operational",
      "Integrated dual beamforming microphones isolating vocal signals"
    ],
    colors: [
      { name: "Chalk Off-White", value: "#f4f4f5" },
      { name: "Slate Black", value: "#09090b" }
    ],
    inStock: true
  },
  {
    id: 4,
    name: "SÄRKA Polarized Sunglasses",
    price: "₹699.00",
    category: "accessories",
    rating: 4.6,
    reviews: 91,
    description: "Ultra-flexible biological acetate shades engineered with scratch-defending polarized green lenses and steel pins.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80",
    tag: "Staff Pick",
    dimensions: "Temple Length: 145mm, Frame Width: 140mm",
    material: "Bio-Based Cotton Cellulose Acetate, Hard-Coated Acrylic Lenses",
    details: [
      "100% protection rating against UVA/UVB ultraviolet radiation spectrums",
      "Handmade Italian frame hinges constructed with robust 5-barrel joints",
      "Impact resistant optical clarity lenses that neutralize polarizing glare"
    ],
    colors: [
      { name: "Tortoise Amber", value: "#78350f" },
      { name: "Solid Ash Black", value: "#1e1b4b" }
    ],
    inStock: true
  },
  {
    id: 5,
    name: "KAIKA 360° Fabric Speaker",
    price: "₹1,299.00",
    category: "audio",
    rating: 4.5,
    reviews: 88,
    description: "A cylinder acoustic amplifier wrapped with Kvadrat acoustic wool textiles delivering rich omnidirectional sound waves.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80",
    tag: "New Arrival",
    dimensions: "Diameter: 9.5cm, Height: 18cm",
    material: "Kvadrat Recycled Wool, Hardwood Core Base, Aluminum Tops",
    details: [
      "Omnidirectional spatial acoustic field disperses sound evenly",
      "Bluetooth 5.2 rapid wireless pairing reaching up to 15 meters boundary",
      "IPX5 waterproof rating resisting splashed rain or bathroom vapors"
    ],
    colors: [
      { name: "Nordic Grey", value: "#71717a" },
      { name: "Glacier Blue", value: "#bae6fd" }
    ],
    inStock: true
  },
  {
    id: 6,
    name: "BRUN Full-Grain Backpack",
    price: "₹1,199.00",
    category: "accessories",
    rating: 4.9,
    reviews: 415,
    description: "A vegetable-tanned full grain leather knapsack housing an integrated shockproof 16” laptop compartment.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    tag: "Best Seller",
    dimensions: "Volume: 18L, Fits 16-inch laptops securely",
    material: "Full-Grain Cowhide, Solid Cast Brass Hardware, Felt Strap Liners",
    details: [
      "Natural organic tannin process deepens rich patina and color over time",
      "Secure concealed passport pocket hidden within lumbar support mesh",
      "YKK heavy-duty zippers paired with raw hand-stitched reinforcements"
    ],
    colors: [
      { name: "Cognac Brown", value: "#7c2d12" },
      { name: "Pitch Black", value: "#09090b" }
    ],
    inStock: true
  },
  {
    id: 7,
    name: "LERA Satin Speckled Mug",
    price: "₹199.00",
    category: "kitchen",
    rating: 4.7,
    reviews: 128,
    description: "Double-walled thermal ceramic mug hand-cast with local clay and finished in raw mineral volcanic sand speckles.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80",
    tag: "Trending",
    dimensions: "Volume: 340ml / 12 fl. oz",
    material: "Stoneware Clay, Raw Feldspathic Volcanic Mineral Glaze",
    details: [
      "Excellent thermal mass insulation keeps beverages hot 40% longer",
      "Microwave, conventional baking oven, and automatic dishwasher safe",
      "Individually hand-speckled; no two mugs feature identical patterns"
    ],
    colors: [
      { name: "Satin Cream Speckle", value: "#fef08a" },
      { name: "Basalt Grey Matte", value: "#3f3f46" }
    ],
    inStock: true
  },
  {
    id: 8,
    name: "LYS Adjustable Brass Lamp",
    price: "₹899.00",
    category: "lighting",
    rating: 4.4,
    reviews: 74,
    description: "A heavy-weight tabletop work lamp meticulously crafted in solid hand-spun brass and fitted with linear dimmers.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
    tag: "New Arrival",
    dimensions: "Base: 12cm, Adjustable Height Max: 55cm",
    material: "Spun Solid Brass, Internal Cast-Iron Counterbalance Base",
    details: [
      "Continuously variable step-free brass dial rotary wheel dimmer",
      "Counterbalanced heavy base blocks tipping or vibrating on table",
      "Fitted with zero-flicker dimmable amber warm filament LED bulb"
    ],
    colors: [
      { name: "Spun Brass Golden", value: "#eab308" }
    ],
    inStock: false
  }
];

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [cartCount, setCartCount] = useState<number>(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<string>("all");
  
  // Price filter state
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  
  // Modal customization states
  const [modalColor, setModalColor] = useState<string>("");
  const [modalQty, setModalQty] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Helper to parse currency string (e.g. "₹2,999.00" -> 2999)
  const getNumericPrice = (priceStr: string): number => {
    return parseFloat(priceStr.replace(/[^\d.]/g, ''));
  };

  // Filter products based on selected tab and maximum price
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeTab === "all" || product.category.toLowerCase() === activeTab.toLowerCase();
    const matchesPrice = getNumericPrice(product.price) <= maxPrice;
    return matchesCategory && matchesPrice;
  });

  // Quick view triggers
  const openQuickView = (product: typeof PRODUCTS[0]) => {
    setSelectedProduct(product);
    setModalColor(product.colors[0]?.name || "");
    setModalQty(1);
  };

  // Toast notification engine
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Toggle wishlist state
  const toggleWishlist = (id: number, name: string) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
      triggerToast(`Removed "${name}" from your design wishlist.`);
    } else {
      setWishlist([...wishlist, id]);
      triggerToast(`Saved "${name}" to your design wishlist! 🖤`);
    }
  };

  // Simulate cart addition
  const addToCart = (productName: string, qty: number) => {
    setCartCount(prev => prev + qty);
    triggerToast(`Added ${qty} × "${productName}" to your design bag.`);
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#1a1a1a] font-sans selection:bg-[#1a1a1a] selection:text-white flex flex-col">
      
      {/* 1. Global Announcement Promo Bar */}
      <div className="bg-[#1a1a1a] text-white py-2.5 px-4 text-center text-[10px] sm:text-[11px] tracking-[0.25em] font-medium uppercase font-mono">
        ✦ SUMMER ARCHITECTURE SALE: COMPLIMENTARY BRASS KEYCHAIN ON ORDERS ABOVE ₹2,499 • CODE: CHRONE ✦
      </div>

      {/* 2. Premium Minimalist Header */}
      <header className="sticky top-0 z-40 bg-[#fafaf9]/95 backdrop-blur-md border-b border-zinc-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo and Brand Name */}
            <div className="flex-1 flex items-center">
              <a href="#" className="flex items-center space-x-3 group" id="store-logo-link">
                <span className="w-8 h-8 rounded-none bg-[#1a1a1a] flex items-center justify-center text-white font-mono font-bold text-base tracking-tighter group-hover:bg-zinc-800 transition-colors">
                  A
                </span>
                <div className="flex flex-col text-left">
                  <span className="text-base sm:text-lg tracking-[0.3em] font-light uppercase text-zinc-900 leading-none">
                    AURA
                  </span>
                  <span className="text-[7.5px] tracking-[0.4em] font-bold text-zinc-400 uppercase font-mono mt-1">
                    DESIGN LAB
                  </span>
                </div>
              </a>
            </div>

            {/* Navigation links */}
            <nav className="hidden md:flex space-x-12" id="main-navigation">
              <a 
                href="#" 
                className="text-[11px] font-semibold tracking-[0.2em] uppercase text-zinc-400 hover:text-zinc-900 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300"
              >
                Home
              </a>
              <a 
                href="#catalog" 
                className="text-[11px] font-semibold tracking-[0.2em] uppercase text-zinc-900 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-zinc-900"
              >
                Catalog
              </a>
              <a 
                href="#contact" 
                className="text-[11px] font-semibold tracking-[0.2em] uppercase text-zinc-400 hover:text-zinc-900 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-zinc-900 hover:after:w-full after:transition-all after:duration-300"
              >
                Contact
              </a>
            </nav>

            {/* Header Actions */}
            <div className="flex-1 flex items-center justify-end space-x-4">
              
              {/* Decorative Search bar */}
              <div className="hidden lg:flex items-center space-x-2 border-b border-zinc-200 py-1" id="nav-search-bar">
                <Search className="w-3.5 h-3.5 text-zinc-400" />
                <input 
                  type="text" 
                  placeholder="Find raw elements..." 
                  className="bg-transparent text-xs text-zinc-800 focus:outline-none placeholder-zinc-400 w-32 font-mono"
                />
              </div>

              {/* Wishlist Button */}
              <button 
                onClick={() => triggerToast(wishlist.length === 0 ? "Your catalog wishlist is empty. Explore and tap the heart icon!" : `Your wishlist holds ${wishlist.length} design items.`)}
                className="p-2 text-zinc-700 hover:text-zinc-950 transition-all relative" 
                aria-label="Favorites" 
                id="header-favs-btn"
              >
                <Heart className={`w-[18px] h-[18px] ${wishlist.length > 0 ? 'fill-zinc-950 text-zinc-950' : 'text-zinc-600'}`} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 animate-ping"></span>
                )}
              </button>
              
              {/* Cart Counter */}
              <button 
                onClick={() => triggerToast(`Your design checkout bag holds ${cartCount} items.`)}
                className="p-2 text-zinc-700 hover:text-zinc-950 transition-all relative flex items-center space-x-1.5" 
                aria-label="Cart" 
                id="header-cart-btn"
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                <span className="text-[9px] font-bold bg-zinc-900 text-white px-1.5 py-0.5 rounded-none min-w-[18px] text-center font-mono">
                  {cartCount}
                </span>
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* 3. Hero Section */}
      <section className="relative overflow-hidden bg-zinc-100 border-b border-zinc-200" id="home-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-5 text-left space-y-6 md:space-y-8">
              
              <div className="inline-flex items-center space-x-2 bg-white border border-zinc-200 px-3 py-1">
                <Sparkle className="w-3.5 h-3.5 text-zinc-900 animate-spin" style={{ animationDuration: '8s' }} />
                <span className="text-[9px] tracking-[0.25em] font-semibold text-zinc-800 uppercase font-mono">
                  Sustainably Crafted & Certified
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-zinc-900 tracking-tight leading-[1.05]">
                Aesthetic objects <br />
                <span className="font-semibold italic font-mono text-zinc-800">for your space.</span>
              </h1>
              
              <p className="text-zinc-600 text-sm md:text-base leading-relaxed max-w-md font-light">
                Meticulously engineered, raw organic materials, and industrial geometry paired for everyday utility. High furniture craftsmanship designed without compromise.
              </p>
              
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <a 
                  href="#catalog" 
                  className="inline-flex items-center justify-center bg-zinc-900 text-white text-xs font-semibold tracking-[0.2em] uppercase py-4 px-8 hover:bg-zinc-800 transition-all duration-300 shadow-lg shadow-zinc-900/10 group"
                  id="hero-explore-btn"
                >
                  Explore Collection
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#philosophy" 
                  className="inline-flex items-center justify-center border border-zinc-300 bg-white text-zinc-800 text-xs font-semibold tracking-[0.2em] uppercase py-4 px-8 hover:bg-zinc-50 transition-all duration-300"
                  id="hero-read-more"
                >
                  Sourcing Standards
                </a>
              </div>

              {/* Quality Metrics */}
              <div className="pt-6 border-t border-zinc-200 grid grid-cols-3 gap-4 font-mono">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-zinc-900">100%</p>
                  <p className="text-[8.5px] tracking-wider text-zinc-400 uppercase">Ethical Timber</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-zinc-900">0%</p>
                  <p className="text-[8.5px] tracking-wider text-zinc-400 uppercase">Chemical Glues</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-zinc-900">₹199+</p>
                  <p className="text-[8.5px] tracking-wider text-zinc-400 uppercase">Accessible Premium</p>
                </div>
              </div>

            </div>

            {/* Hero Image */}
            <div className="lg:col-span-7 relative flex justify-center">
              <div className="relative w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[4/3] overflow-hidden bg-zinc-200 group shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000&auto=format&fit=crop&q=80" 
                  alt="Minimalist design interior showroom with aesthetic chairs and clean white space" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms] ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Quote */}
                <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/95 backdrop-blur-xs border border-zinc-200 text-left max-w-sm hidden sm:block">
                  <div className="flex items-center space-x-1.5 mb-1.5">
                    <Award className="w-4 h-4 text-zinc-900" />
                    <span className="text-[9px] tracking-[0.2em] font-bold text-zinc-900 uppercase font-mono">Design Standard</span>
                  </div>
                  <p className="text-xs font-medium text-zinc-800 leading-relaxed mb-1">
                    “An incredible blend of clinical Scandinavian discipline and structural architectural engineering at local accessibility prices.”
                  </p>
                  <p className="text-[10px] text-zinc-500 font-mono">— Copenhagen Interiors</p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Value Propositions */}
      <section className="bg-white border-b border-zinc-200 py-12" id="philosophy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4 p-2">
              <div className="p-3 bg-zinc-100 text-zinc-900 shadow-sm shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-zinc-900 font-mono">Carbon-Neutral Transport</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-light">Dispatched immediately in sustainable cellular paper molds. Zero plastics used.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4 p-2">
              <div className="p-3 bg-zinc-100 text-zinc-900 shadow-sm shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-zinc-900 font-mono">Ethically Certified Sourcing</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-light">Responsibly harvested solid ashwood timber, premium titanium alloys, and local volcanic clays.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4 p-2">
              <div className="p-3 bg-zinc-100 text-zinc-900 shadow-sm shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-zinc-900 font-mono">30-Day Aesthetic Trial</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-light">Try it in your actual room. Return if it doesn't match the interior geometry. Free retrieval.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Product Catalog */}
      <main className="flex-grow py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="catalog">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-[10px] sm:text-[11px] tracking-[0.3em] font-semibold text-zinc-400 uppercase font-mono">
            RHYTHMIC DESIGN GRIDS
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-zinc-900 tracking-tight">
            Minimalist Object Directory
          </h2>
          <div className="w-12 h-[1px] bg-zinc-400 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-sm font-light max-w-lg mx-auto">
            Experience our responsive e-commerce layout where odd and even product card backgrounds alter using pure CSS <code className="bg-zinc-100 text-zinc-900 px-1.5 py-0.5 rounded font-mono text-xs">:nth-child()</code> rules.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14 font-mono" id="catalog-categories">
          {["all", "furniture", "accessories", "audio", "kitchen", "lighting"].map((tab) => {
            const isActive = activeTab === tab;
            const count = tab === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.category.toLowerCase() === tab).length;
            return (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 text-[10px] font-semibold tracking-widest uppercase transition-all duration-300 border ${
                  isActive 
                    ? "bg-[#1a1a1a] text-white border-[#1a1a1a]" 
                    : "bg-white border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-400"
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        {/* Price Slider Controls */}
        <div className="max-w-xl mx-auto mb-16 p-6 bg-white border border-zinc-200/80 shadow-xs" id="price-filter-container">
          <div className="flex flex-col space-y-5 text-left">
            {/* Slider Title and Selected Price Display */}
            <div className="flex items-center justify-between font-mono">
              <span className="text-[10px] tracking-widest font-semibold uppercase text-zinc-400">
                LIMIT BY MAXIMUM PRICE
              </span>
              <span className="text-xs font-bold text-zinc-900 bg-zinc-100 px-2.5 py-1">
                ≤ ₹{maxPrice.toLocaleString('en-IN')}.00
              </span>
            </div>

            {/* Slider Input */}
            <div className="relative group pt-2">
              <input 
                type="range"
                min="199"
                max="3000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-zinc-900 h-1 bg-zinc-200 appearance-none cursor-ew-resize focus:outline-none"
                id="price-range-slider"
              />
              <div className="flex justify-between text-[9px] text-zinc-400 font-mono mt-2">
                <span>Min: ₹199</span>
                <span>Mid: ₹1,600</span>
                <span>Max: ₹3,000</span>
              </div>
            </div>

            {/* Quick Presets & Status */}
            <div className="pt-2 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-mono">
              {/* Presets */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[9px] tracking-wider text-zinc-400 uppercase mr-1">Presets:</span>
                {[500, 1500, 2000, 3000].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setMaxPrice(preset)}
                    className={`px-2 py-1 text-[9px] font-semibold tracking-wider uppercase transition-colors border ${
                      maxPrice === preset
                        ? "bg-zinc-900 text-white border-zinc-900"
                        : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900"
                    }`}
                  >
                    {preset === 3000 ? "All" : `₹${preset}`}
                  </button>
                ))}
              </div>

              {/* Status and Reset */}
              <div className="flex items-center justify-between sm:justify-end gap-3 text-[10px]">
                <span className="text-zinc-500">
                  Matches: <strong className="text-zinc-900 font-bold">{filteredProducts.length}</strong> of {activeTab === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.category.toLowerCase() === activeTab.toLowerCase()).length}
                </span>
                {(maxPrice < 3000 || activeTab !== "all") && (
                  <button 
                    onClick={() => {
                      setMaxPrice(3000);
                      setActiveTab("all");
                      triggerToast("Filter parameters reset to default.");
                    }}
                    className="text-zinc-900 hover:text-zinc-500 hover:underline font-semibold uppercase tracking-wider"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Grid Container with empty state fallback */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8" id="product-grid">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              return (
                <div 
                  key={product.id} 
                  className="product-card group relative flex flex-col justify-between overflow-hidden p-6 text-left"
                  id={`product-${product.id}`}
                >
                  
                  {/* Product Image Panel */}
                  <div className="relative aspect-square w-full overflow-hidden bg-zinc-100 mb-5">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="h-full w-full object-cover object-center scale-[1.01] group-hover:scale-105 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Category Tag Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#1a1a1a] text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 font-mono">
                        {product.tag}
                      </span>
                    </div>

                    {/* Wishlist Action */}
                    <button 
                      onClick={() => toggleWishlist(product.id, product.name)}
                      className="absolute top-3 right-3 p-2 bg-white/95 border border-zinc-200 text-zinc-700 hover:scale-115 transition-all duration-200" 
                      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart className={`w-3.5 h-3.5 transition-colors ${isWishlisted ? 'fill-zinc-950 text-zinc-950' : 'text-zinc-500'}`} />
                    </button>

                    {/* Add to Bag hover button */}
                    <button 
                      onClick={() => addToCart(product.name, 1)}
                      className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-zinc-900/95 py-3 text-center flex items-center justify-center space-x-2 text-white hover:bg-black"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-zinc-300" />
                      <span className="text-[10px] tracking-[0.2em] font-semibold uppercase font-mono">Add to Bag</span>
                    </button>
                  </div>

                  {/* Information Block */}
                  <div className="space-y-2.5 flex-grow flex flex-col justify-between">
                    <div className="space-y-1">
                      
                      <p className="text-[9px] tracking-widest font-semibold uppercase text-zinc-400 font-mono">
                        {product.category}
                      </p>
                      
                      <h3 className="text-base font-semibold text-zinc-900 group-hover:text-zinc-600 tracking-tight transition-colors duration-200">
                        {product.name}
                      </h3>
                      
                      {/* Star ratings */}
                      <div className="flex items-center space-x-1.5 pt-0.5">
                        <div className="flex text-zinc-800">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-zinc-800 text-zinc-800' : 'text-zinc-200'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-medium text-zinc-400 font-mono">
                          ({product.reviews})
                        </span>
                      </div>

                      <p className="text-zinc-500 text-xs font-light leading-relaxed pt-1.5 line-clamp-2">
                        {product.description}
                      </p>

                    </div>

                    {/* Price and Details trigger */}
                    <div className="pt-4 mt-auto flex items-center justify-between border-t border-zinc-200">
                      <span className="text-base font-bold text-zinc-900 font-mono">
                        {product.price}
                      </span>
                      <button 
                        onClick={() => openQuickView(product)}
                        className="text-[10px] tracking-widest font-bold uppercase text-zinc-700 hover:text-zinc-950 hover:underline inline-flex items-center transition-colors font-mono"
                      >
                        Quick View
                        <Eye className="w-3.5 h-3.5 ml-1 text-zinc-400" />
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-zinc-300 bg-zinc-50 max-w-xl mx-auto p-8 space-y-4" id="empty-product-state">
            <Sparkle className="w-8 h-8 text-zinc-400 mx-auto animate-pulse" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-900 font-mono">No Objects Located</h3>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed">
              No minimalist design options match the current maximum price limit of <strong>₹{maxPrice.toLocaleString('en-IN')}.00</strong> in this category.
            </p>
            <button
              onClick={() => {
                setMaxPrice(3000);
                triggerToast("Price limit restored to maximum.");
              }}
              className="mt-2 inline-flex items-center justify-center bg-zinc-900 text-white text-[10px] font-semibold tracking-widest uppercase py-3 px-6 hover:bg-zinc-800 transition-colors font-mono"
            >
              Reset Price Limit
            </button>
          </div>
        )}

      </main>

      {/* Interactive Quick View Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              id="modal-backdrop"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
              className="bg-white text-zinc-900 rounded-none w-full max-w-4xl shadow-2xl relative overflow-hidden z-10 border border-zinc-200"
              id="product-quickview-modal"
            >
              
              {/* Dismiss button */}
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 p-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 transition-all duration-300"
                aria-label="Close product details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Left Column - Image */}
                <div className="md:col-span-6 bg-zinc-100 relative min-h-[300px] md:min-h-[500px]">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-zinc-900 text-white text-[9px] font-bold tracking-widest uppercase px-3 py-1 font-mono">
                      {selectedProduct.tag}
                    </span>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 text-zinc-400 text-[10px] tracking-[0.2em] font-mono uppercase">
                    Sustainable Studio Element
                  </div>
                </div>

                {/* Right Column - Product Specification & Customizer */}
                <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[600px] text-left">
                  
                  <div className="space-y-5">
                    
                    {/* Header */}
                    <div className="space-y-1">
                      <p className="text-[9px] tracking-[0.25em] font-semibold text-zinc-400 uppercase font-mono">
                        {selectedProduct.category}
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-light text-zinc-900 tracking-tight leading-none">
                        {selectedProduct.name}
                      </h2>
                      
                      {/* Ratings */}
                      <div className="flex items-center space-x-2 pt-1 font-mono">
                        <div className="flex text-zinc-800">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < Math.floor(selectedProduct.rating) ? 'fill-zinc-800 text-zinc-800' : 'text-zinc-200'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-zinc-800">
                          {selectedProduct.rating}
                        </span>
                        <span className="text-zinc-300 text-xs">•</span>
                        <span className="text-zinc-500 text-xs underline cursor-pointer">
                          {selectedProduct.reviews} verified orders
                        </span>
                      </div>
                    </div>

                    {/* Price & Stock */}
                    <div className="flex items-baseline justify-between border-y border-zinc-100 py-3 font-mono">
                      <span className="text-2xl font-bold text-zinc-900">
                        {selectedProduct.price}
                      </span>
                      <span className="inline-flex items-center text-[10.5px] font-medium text-zinc-500">
                        <span className={`w-2 h-2 rounded-full mr-2 ${selectedProduct.inStock ? 'bg-zinc-800 animate-pulse' : 'bg-red-400'}`}></span>
                        {selectedProduct.inStock ? 'Ready To Dispatch' : 'Backordering Active'}
                      </span>
                    </div>

                    {/* Description */}
                    <div className="space-y-1">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 font-mono">Industrial Intent</p>
                      <p className="text-zinc-600 text-xs sm:text-sm font-light leading-relaxed">
                        {selectedProduct.description} High-grade materials designed for durable architectural geometry, keeping spaces clean, structured, and timelessly styled.
                      </p>
                    </div>

                    {/* Specs Box */}
                    <div className="grid grid-cols-2 gap-4 bg-zinc-50 p-4 border border-zinc-200 font-mono">
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">Dimensions</p>
                        <p className="text-zinc-800 text-xs font-medium pt-0.5">{selectedProduct.dimensions}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">Raw Composition</p>
                        <p className="text-zinc-800 text-xs font-medium pt-0.5 line-clamp-2">{selectedProduct.material}</p>
                      </div>
                    </div>

                    {/* Dynamic Color Swatches */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                        Finish / Tone: <span className="text-zinc-800 font-bold lowercase first-letter:uppercase">{modalColor}</span>
                      </p>
                      <div className="flex items-center space-x-2.5">
                        {selectedProduct.colors.map((color) => {
                          const isColorSelected = modalColor === color.name;
                          return (
                            <button 
                              key={color.name}
                              onClick={() => setModalColor(color.name)}
                              className={`w-7 h-7 rounded-none p-0.5 transition-all duration-200 flex items-center justify-center ${
                                isColorSelected ? 'ring-2 ring-zinc-900 scale-110' : 'ring-1 ring-zinc-200 hover:scale-105'
                              }`}
                              style={{ backgroundColor: color.value }}
                              title={color.name}
                            >
                              {isColorSelected && (
                                <Check className="w-3 h-3 text-white drop-shadow-sm" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bullet Highlights */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">Aura Lab Certifications</p>
                      <ul className="space-y-1.5 text-xs text-zinc-600 font-light list-none">
                        {selectedProduct.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start">
                            <Sparkles className="w-3.5 h-3.5 text-zinc-400 mr-2 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Quantity and Actions */}
                  <div className="pt-6 border-t border-zinc-200 space-y-4">
                    <div className="flex items-center space-x-4">
                      
                      {/* Qty Counter */}
                      <div className="flex items-center border border-zinc-200 font-mono">
                        <button 
                          onClick={() => setModalQty(prev => Math.max(1, prev - 1))}
                          className="px-3 py-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
                          disabled={modalQty <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium text-zinc-800">
                          {modalQty}
                        </span>
                        <button 
                          onClick={() => setModalQty(prev => prev + 1)}
                          className="px-3 py-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Buy Button */}
                      <button 
                        onClick={() => {
                          addToCart(selectedProduct.name, modalQty);
                          setSelectedProduct(null);
                        }}
                        className="flex-grow bg-zinc-900 text-white py-3 px-6 text-xs font-semibold tracking-widest uppercase hover:bg-black active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2 font-mono"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add To Bag</span>
                      </button>

                    </div>

                    {/* Wishlist Button */}
                    <button 
                      onClick={() => toggleWishlist(selectedProduct.id, selectedProduct.name)}
                      className="w-full border border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 py-2.5 text-xs font-semibold tracking-widest uppercase transition-colors inline-flex items-center justify-center space-x-1.5 font-mono"
                    >
                      <Heart className={`w-3.5 h-3.5 ${wishlist.includes(selectedProduct.id) ? 'fill-zinc-950 text-zinc-950' : ''}`} />
                      <span>{wishlist.includes(selectedProduct.id) ? 'Saved in library' : 'Save in Design Registry'}</span>
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. Newsletter Subscription Column */}
      <section className="bg-zinc-900 text-white py-16 md:py-24 border-t border-zinc-850" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column Text */}
            <div className="space-y-4 text-left">
              <span className="text-[10px] tracking-[0.3em] font-semibold text-zinc-400 uppercase font-mono">
                INTELLECTUAL INVENTORY
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight">
                Subscribe to the <span className="font-semibold italic font-mono text-zinc-300">Design Index</span>
              </h2>
              <p className="text-zinc-400 text-sm font-light leading-relaxed max-w-lg">
                Receive release notifications, priority reservation codes for batch spin-ups, and architectural essays directly to your inbox.
              </p>
            </div>

            {/* Newsletter Input */}
            <div className="w-full">
              <form onSubmit={(e) => { e.preventDefault(); triggerToast("Successfully added your email to our Design Index list!"); }} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-none px-4 py-4 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-400 transition-colors duration-200 font-mono"
                    required
                  />
                  <Mail className="w-4 h-4 text-zinc-400 absolute right-4 top-1/2 -translate-y-1/2" />
                </div>
                <button 
                  type="submit" 
                  className="bg-white text-zinc-900 font-semibold tracking-widest uppercase text-xs px-8 py-4 hover:bg-zinc-200 transition-colors duration-300 font-mono"
                >
                  Join Circle
                </button>
              </form>
              <p className="text-[11px] text-zinc-500 mt-3 text-left font-light">
                Zero telemetry spam. Read-only industrial essays sent once a month.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-zinc-950 text-zinc-400 text-xs py-16 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
            
            {/* Store Information */}
            <div className="space-y-4">
              <div className="flex flex-col text-left">
                <span className="text-lg font-bold tracking-[0.25em] text-white uppercase leading-none font-mono">AURA</span>
                <span className="text-[7.5px] tracking-[0.3em] font-semibold text-zinc-400 uppercase font-mono mt-1">DESIGN LAB</span>
              </div>
              <p className="text-zinc-500 leading-relaxed font-light">
                A collaborative design studio engineering functional, organic, and long-lasting physical accessories for modern workspaces.
              </p>
              <div className="space-y-2 pt-2 text-zinc-500 font-mono">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>Studiestræde 14, 1455 Copenhagen, DK</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>+45 33 12 43 56</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold tracking-wider text-white uppercase font-mono">Active Labs</h4>
              <ul className="space-y-2 font-light">
                <li><a href="#catalog" className="hover:text-white transition-colors">White Ashwood Chairs</a></li>
                <li><a href="#catalog" className="hover:text-white transition-colors">Titanium Timepieces</a></li>
                <li><a href="#catalog" className="hover:text-white transition-colors">Volcanic Stoneware Ceramics</a></li>
                <li><a href="#catalog" className="hover:text-white transition-colors">Kvadrat Wool Sound Cylinders</a></li>
                <li><a href="#catalog" className="hover:text-white transition-colors">Adjustable Table Lighting</a></li>
              </ul>
            </div>

            {/* Help/Services Column */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold tracking-wider text-white uppercase font-mono">Material Research</h4>
              <ul className="space-y-2 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Tension-Stitch Testing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Feldspathic Mineral Analysis</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Anodized Titanium Sandblasting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FSC Sustainable Hardwoods</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Circular Design Pledge</a></li>
              </ul>
            </div>

            {/* Store Hours Column */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold tracking-wider text-white uppercase font-mono">Studio Hours</h4>
              <div className="space-y-2 text-zinc-500 leading-relaxed font-light font-mono">
                <div className="flex justify-between border-b border-zinc-900 pb-1">
                  <span>Mon - Fri Live Desk</span>
                  <span className="text-zinc-400">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between border-b border-zinc-900 pb-1">
                  <span>Saturday Workshop</span>
                  <span className="text-zinc-400">10:00 - 15:00</span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] tracking-wide text-zinc-400 uppercase font-semibold mt-4">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Copenhagen hubs shipping active</span>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-12 mt-12 border-t border-zinc-900 text-center md:flex md:justify-between md:items-center text-zinc-600 font-mono">
            <p className="text-[10px] font-light">
              © 2026 Aura Design Lab. Designed with precision, natural fibers and recyclable metals.
            </p>
            <div className="flex justify-center space-x-6 mt-4 md:mt-0 text-[10px] font-light">
              <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-zinc-400 transition-colors">Sitemap</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Global Toast Alert Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 bg-[#1a1a1a] text-white border border-zinc-700 px-5 py-4 flex items-center space-x-3 shadow-xl"
            id="global-toast-notification"
          >
            <div className="p-1 bg-zinc-800 text-white shrink-0">
              <Sparkle className="w-4 h-4 animate-pulse" />
            </div>
            <p className="text-xs font-semibold tracking-wide font-mono text-left">{toastMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgePercent,
  BarChart3,
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  Camera,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Copy,
  CreditCard,
  Crown,
  Eye,
  EyeOff,
  FileText,
  Globe2,
  HelpCircle,
  Home,
  Landmark,
  Lightbulb,
  Link2,
  LockKeyhole,
  LogOut,
  Mail,
  Megaphone,
  MessageCircle,
  MoreHorizontal,
  Moon,
  MousePointer2,
  Music2,
  Palette,
  Phone,
  Play,
  Plus,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Tags,
  TrendingUp,
  Trophy,
  Tv,
  User,
  UserRound,
  UsersRound,
  WalletCards,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Role = "creator" | "brand";
type Theme = "light" | "dark";
type AuthStep = "role" | "details" | "creator-profile" | "brand-profile" | "signin";
type CreatorScreen =
  | "home"
  | "featured-all"
  | "recommended-all"
  | "campaigns"
  | "campaign-detail"
  | "codes"
  | "code-detail"
  | "earnings"
  | "portfolio"
  | "profile"
  | "notifications";
type BrandScreen = "dashboard" | "insights" | "payments" | "profile" | "notifications";

type Campaign = {
  brand: string;
  title: string;
  description: string;
  image: string;
  payout: string;
  days: string;
  clicks: number;
  orders: number;
  earnings: string;
  status: "active" | "upcoming" | "completed";
  tone: string;
  category: "Beauty" | "Lifestyle" | "Tech" | "Travel";
};

type CampaignFilters = {
  status: "all" | Campaign["status"];
  category: "All" | Campaign["category"];
  payout: "any" | "10" | "15" | "20";
  sort: "recommended" | "payout" | "ending";
};

const defaultCampaignFilters: CampaignFilters = {
  status: "all",
  category: "All",
  payout: "any",
  sort: "recommended",
};

const campaigns: Campaign[] = [
  {
    brand: "SOLARA",
    title: "Daily Glow Sunscreen",
    description: "Clean SPF for everyday glow and protection.",
    image: "/assets/solara.jpg",
    payout: "20%",
    days: "30 days",
    clicks: 128,
    orders: 32,
    earnings: "$96.00",
    status: "active",
    tone: "sun",
    category: "Beauty",
  },
  {
    brand: "VYORA",
    title: "Hydrate Everywhere",
    description: "Leakproof. Stylish. Your everyday hydration hero.",
    image: "/assets/vyora.jpg",
    payout: "15%",
    days: "15 days",
    clicks: 96,
    orders: 24,
    earnings: "$72.00",
    status: "active",
    tone: "mint",
    category: "Lifestyle",
  },
  {
    brand: "LUNAR",
    title: "Noise Cancelling Earbuds",
    description: "Pure sound. Deep focus. Built for balance.",
    image: "/assets/lunar.jpg",
    payout: "10%",
    days: "12 days",
    clicks: 74,
    orders: 18,
    earnings: "$54.00",
    status: "active",
    tone: "night",
    category: "Tech",
  },
  {
    brand: "PU:RA",
    title: "Smart Air Purifier",
    description: "Fresh air, quietly delivered.",
    image: "/assets/pura.jpg",
    payout: "12%",
    days: "10 days",
    clicks: 62,
    orders: 14,
    earnings: "$22.40",
    status: "upcoming",
    tone: "sand",
    category: "Lifestyle",
  },
  {
    brand: "WANDR",
    title: "Travel Backpack",
    description: "One bag for every route.",
    image: "/assets/wandr.jpg",
    payout: "15%",
    days: "12 days",
    clicks: 88,
    orders: 21,
    earnings: "$34.20",
    status: "upcoming",
    tone: "earth",
    category: "Travel",
  },
  {
    brand: "TERRA",
    title: "Vitamin C Serum",
    description: "A bright start for your skin.",
    image: "/assets/terra.jpg",
    payout: "20%",
    days: "Ended",
    clicks: 256,
    orders: 58,
    earnings: "$174.00",
    status: "completed",
    tone: "citrus",
    category: "Beauty",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: "light",
  toggleTheme: () => {},
});

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <motion.button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      onClick={toggleTheme}
      whileTap={{ scale: 0.9, rotate: 8 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ opacity: 0, rotate: -30 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 30 }} transition={{ duration: 0.18 }}>
          {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`logo ${compact ? "logo-compact" : ""}`} aria-label="Affio">
      <span className="logo-mark"><Sparkles size={compact ? 23 : 30} strokeWidth={1.7} /></span>
      <span>Affio</span>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  children,
  badge,
}: {
  label: string;
  onClick?: () => void;
  children: ReactNode;
  badge?: number;
}) {
  return (
    <motion.button
      type="button"
      className="icon-button"
      aria-label={label}
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
    >
      {children}
      {badge ? <span className="icon-badge">{badge}</span> : null}
    </motion.button>
  );
}

function TopHeader({
  role,
  onNotifications,
  onProfile,
  back,
  title,
}: {
  role: Role;
  onNotifications: () => void;
  onProfile: () => void;
  back?: () => void;
  title?: string;
}) {
  return (
    <header className="top-header">
      {back ? (
        <div className="header-back-wrap">
          <IconButton label="Go back" onClick={back}><ArrowLeft size={22} /></IconButton>
          {title ? <h2>{title}</h2> : null}
        </div>
      ) : <Logo compact />}
      <div className="header-actions">
        <ThemeToggle />
        <IconButton label="Notifications" badge={2} onClick={onNotifications}><Bell size={21} /></IconButton>
        <motion.button
          whileTap={{ scale: 0.92 }}
          className="avatar-button"
          type="button"
          aria-label="Open profile"
          onClick={onProfile}
        >
          <img src={role === "creator" ? "/assets/aisha.jpg" : "/assets/brand-studio.jpg"} alt="" />
        </motion.button>
      </div>
    </header>
  );
}

function PrimaryButton({ children, onClick, type = "button", disabled = false }: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <motion.button
      className="primary-button"
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.985 }}
    >
      <span>{children}</span><ArrowRight size={18} />
    </motion.button>
  );
}

function filterCampaigns(list: Campaign[], search: string, filters: CampaignFilters) {
  const query = search.trim().toLowerCase();
  const filtered = list.filter((campaign) => {
    const matchesSearch = !query || `${campaign.brand} ${campaign.title} ${campaign.description} ${campaign.category}`.toLowerCase().includes(query);
    const matchesStatus = filters.status === "all" || campaign.status === filters.status;
    const matchesCategory = filters.category === "All" || campaign.category === filters.category;
    const matchesPayout = filters.payout === "any" || Number.parseInt(campaign.payout, 10) >= Number(filters.payout);
    return matchesSearch && matchesStatus && matchesCategory && matchesPayout;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === "payout") return Number.parseInt(b.payout, 10) - Number.parseInt(a.payout, 10);
    if (filters.sort === "ending") return Number.parseInt(a.days, 10) - Number.parseInt(b.days, 10);
    return campaigns.indexOf(a) - campaigns.indexOf(b);
  });
}

function SearchBox({ value, onChange, filters, onFiltersChange, placeholder = "Search campaigns or brands" }: {
  value: string;
  onChange: (value: string) => void;
  filters: CampaignFilters;
  onFiltersChange: (filters: CampaignFilters) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const applied = JSON.stringify(filters) !== JSON.stringify(defaultCampaignFilters);
  const update = <K extends keyof CampaignFilters>(key: K, value: CampaignFilters[K]) => onFiltersChange({ ...filters, [key]: value });
  return (
    <div className="search-filter-wrap">
      <div className="search-row">
        <label className="search-box">
          <Search size={20} />
          <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        </label>
        <motion.button whileTap={{ scale: 0.92 }} className={`filter-button ${open || applied ? "active" : ""}`} aria-expanded={open} aria-label={open ? "Hide filters" : "Show filters"} onClick={() => setOpen(!open)}><SlidersHorizontal size={20} />{applied ? <i /> : null}</motion.button>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.section className="filter-panel" initial={{ opacity: 0, height: 0, y: -8 }} animate={{ opacity: 1, height: "auto", y: 0 }} exit={{ opacity: 0, height: 0, y: -8 }} transition={{ duration: 0.24, ease }}>
            <div className="filter-panel-head"><b>Filters</b><button type="button" onClick={() => onFiltersChange({ ...defaultCampaignFilters })}>Reset</button></div>
            <div className="filter-group"><span>Status</span><div>{(["all", "active", "upcoming", "completed"] as const).map((item) => <button type="button" className={filters.status === item ? "selected" : ""} key={item} onClick={() => update("status", item)}>{item === "all" ? "All" : item[0].toUpperCase() + item.slice(1)}</button>)}</div></div>
            <div className="filter-group"><span>Category</span><div>{(["All", "Beauty", "Lifestyle", "Tech", "Travel"] as const).map((item) => <button type="button" className={filters.category === item ? "selected" : ""} key={item} onClick={() => update("category", item)}>{item}</button>)}</div></div>
            <div className="filter-group"><span>Minimum payout</span><div>{(["any", "10", "15", "20"] as const).map((item) => <button type="button" className={filters.payout === item ? "selected" : ""} key={item} onClick={() => update("payout", item)}>{item === "any" ? "Any" : `${item}%+`}</button>)}</div></div>
            <label className="sort-select"><span>Sort by</span><select value={filters.sort} onChange={(event) => update("sort", event.target.value as CampaignFilters["sort"])}><option value="recommended">Recommended</option><option value="payout">Highest payout</option><option value="ending">Ending soon</option></select></label>
            <button className="apply-filter" type="button" onClick={() => setOpen(false)}>Show results</button>
          </motion.section>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function TrendChart({ color = "#4a2cff", green = false, compact = false }: { color?: string; green?: boolean; compact?: boolean }) {
  const rawId = useId();
  const id = rawId.replaceAll(":", "");
  const line = compact
    ? "M8 88 C28 82 38 45 58 63 S89 88 106 51 S136 40 151 67 S180 83 197 48 S230 50 252 26 S282 25 312 12"
    : "M8 126 C28 119 45 94 62 98 S91 62 108 86 S140 102 157 72 S187 63 204 80 S236 44 252 61 S282 30 312 18";
  return (
    <div className={`trend-chart ${compact ? "compact" : ""}`}>
      <svg viewBox="0 0 320 145" role="img" aria-label="Performance trend chart">
        <defs>
          <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={green ? "#18c56e" : color} stopOpacity=".24" />
            <stop offset="100%" stopColor={green ? "#18c56e" : color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[28, 60, 92, 124].map((y) => <line key={y} x1="8" x2="312" y1={y} y2={y} className="chart-grid" />)}
        <path d={`${line} L312 135 L8 135 Z`} fill={`url(#fill-${id})`} />
        <path d={line} fill="none" stroke={green ? "#18c56e" : color} strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="chart-labels"><span>May 5</span><span>May 19</span><span>May 26</span><span>Jun 2</span></div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, trend, tone = "violet" }: {
  icon: LucideIcon;
  label: string;
  value: string;
  trend: string;
  tone?: string;
}) {
  return (
    <article className="stat-card">
      <span className={`soft-icon ${tone}`}><Icon size={19} /></span>
      <div><p>{label}</p><strong>{value}</strong><small>{trend}</small></div>
    </article>
  );
}

function Segmented<T extends string>({ items, value, onChange }: {
  items: { value: T; label: string; icon?: LucideIcon }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="segmented" style={{ "--segments": items.length } as CSSProperties}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button key={item.value} className={value === item.value ? "selected" : ""} onClick={() => onChange(item.value)} type="button">
            {value === item.value ? <motion.span className="segment-bg" layoutId={`segment-${items.map((x) => x.value).join("-")}`} transition={{ duration: 0.3, ease }} /> : null}
            <span>{Icon ? <Icon size={17} /> : null}{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function Screen({ screenKey, children }: { screenKey: string; children: ReactNode }) {
  return (
    <motion.main
      key={screenKey}
      className="screen"
      initial={{ opacity: 0, x: 24, filter: "blur(3px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, x: -18, filter: "blur(2px)" }}
      transition={{ duration: 0.28, ease }}
    >
      {children}
    </motion.main>
  );
}

const creatorNav: { id: CreatorScreen; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "campaigns", label: "Campaigns", icon: Tags },
  { id: "codes", label: "Codes", icon: BadgePercent },
  { id: "earnings", label: "Earnings", icon: CircleDollarSign },
  { id: "portfolio", label: "My Portfolio", icon: UserRound },
];

const brandNav: { id: BrandScreen; label: string; icon: LucideIcon }[] = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "insights", label: "Insights", icon: BarChart3 },
  { id: "payments", label: "Payment Methods", icon: CreditCard },
];

function BottomNav({ role, active, onNavigate }: {
  role: Role;
  active: string;
  onNavigate: (id: string) => void;
}) {
  const items = role === "creator" ? creatorNav : brandNav;
  return (
    <nav className={`bottom-nav ${role}`} aria-label="Main navigation">
      {items.map((item) => {
        const Icon = item.icon;
        const selected = active === item.id;
        return (
          <motion.button key={item.id} type="button" onClick={() => onNavigate(item.id)} whileTap={{ scale: 0.93 }} className={selected ? "active" : ""}>
            {selected ? <motion.span className="nav-orb" layoutId={`nav-${role}`} transition={{ type: "spring", stiffness: 420, damping: 35 }} /> : null}
            <span className="nav-content"><Icon size={20} /><small>{item.label}</small></span>
          </motion.button>
        );
      })}
    </nav>
  );
}

function Field({ label, icon: Icon, type = "text", value, onChange, placeholder, required = true }: {
  label?: string;
  icon: LucideIcon;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  return (
    <label className="field">
      {label ? <span>{label}</span> : null}
      <div><Icon size={17} /><input required={required} type={isPassword && visible ? "text" : type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        {isPassword ? <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button> : null}
      </div>
    </label>
  );
}

function AuthProgress({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="auth-progress">
      <b>Step {step} of 3</b>
      <div>{[1, 2, 3].map((n) => <i className={n === step ? "active" : n < step ? "done" : ""} key={n} />)}</div>
    </div>
  );
}

function AuthFlow({ onComplete }: { onComplete: (role: Role) => void }) {
  const [step, setStep] = useState<AuthStep>("role");
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [brandName, setBrandName] = useState("");
  const [legalName, setLegalName] = useState("");
  const [website, setWebsite] = useState("");
  const [brandType, setBrandType] = useState<"product" | "service">("product");
  const [platforms, setPlatforms] = useState<string[]>(["Instagram", "YouTube", "WhatsApp"]);
  const [contentTypes, setContentTypes] = useState<string[]>(["Gaming", "Tech", "Music", "Lifestyle", "Sports"]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [step]);

  const toggle = (value: string, list: string[], setList: (items: string[]) => void) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const signIn = (event: FormEvent) => {
    event.preventDefault();
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("affio-role") as Role | null : null;
    onComplete(saved ?? role ?? "creator");
  };

  const nextFromDetails = (event: FormEvent) => {
    event.preventDefault();
    if (!role) return;
    setStep(role === "creator" ? "creator-profile" : "brand-profile");
  };

  return (
    <div className="auth-shell">
      <div className="auth-theme"><ThemeToggle /></div>
      <AnimatePresence mode="wait" initial={false}>
        {step === "role" ? (
          <Screen screenKey="role">
            <div className="auth-content role-screen">
              <Logo />
              <div className="auth-heading"><h1>Affiliate marketing<br />made simple.</h1><p>Brands launch campaigns. Creators earn<br />with tracked discount codes.</p></div>
              <div className="role-cards">
                <button type="button" onClick={() => { setRole("brand"); setStep("details"); }}>
                  <span className="role-icon brand"><BriefcaseBusiness /></span>
                  <span><b>I’m a Brand</b><small><i><CheckCircle2 /> Launch campaigns in minutes</i><i><CheckCircle2 /> Track sales and performance</i><i><CheckCircle2 /> Pay only for verified results</i></small></span>
                  <ChevronRight />
                </button>
                <button type="button" onClick={() => { setRole("creator"); setStep("details"); }}>
                  <span className="role-icon creator"><UserRound /></span>
                  <span><b>I’m a Creator</b><small><i><CheckCircle2 /> Discover great brands</i><i><CheckCircle2 /> Share your unique code</i><i><CheckCircle2 /> Earn on every order</i></small></span>
                  <ChevronRight />
                </button>
              </div>
              <AuthProgress step={1} />
              <p className="auth-switch">Already have an account? <button type="button" onClick={() => setStep("signin")}>Sign in</button></p>
            </div>
          </Screen>
        ) : null}

        {step === "details" ? (
          <Screen screenKey="details">
            <form className="auth-content" onSubmit={nextFromDetails}>
              <button className="auth-back" type="button" onClick={() => setStep("role")} aria-label="Back"><ArrowLeft /></button>
              <Logo compact />
              <div className="auth-heading"><h1>Create your account</h1><p>Tell us a little about yourself to continue.</p></div>
              <div className="fields-card">
                <Field icon={User} value={name} onChange={setName} placeholder="Name" />
                <Field icon={CalendarDays} type="date" value={dob} onChange={setDob} placeholder="Date of Birth" />
                <Field icon={Phone} value={contact} onChange={setContact} placeholder="Email / Phone Number" />
                <Field icon={LockKeyhole} type="password" value={password} onChange={setPassword} placeholder="Password" />
                <Field icon={LockKeyhole} type="password" value={confirm} onChange={setConfirm} placeholder="Re-enter Password" />
              </div>
              <AuthProgress step={2} />
              <PrimaryButton type="submit">Continue</PrimaryButton>
              <p className="auth-switch">Already have an account? <button type="button" onClick={() => setStep("signin")}>Sign in</button></p>
            </form>
          </Screen>
        ) : null}

        {step === "creator-profile" ? (
          <Screen screenKey="creator-profile">
            <div className="auth-content dense-auth">
              <button className="auth-back" type="button" onClick={() => setStep("details")} aria-label="Back"><ArrowLeft /></button>
              <Logo compact />
              <div className="auth-heading"><h1>Tell us about your<br />creator profile</h1><p>Choose your platforms and content niche.</p></div>
              <section className="selector-section"><b>Platforms</b><div className="platform-grid">
                {[
                  ["Instagram", Camera], ["YouTube", Play], ["TikTok", Music2], ["Twitch", Tv],
                  ["WhatsApp", MessageCircle], ["Snapchat", MessageCircle], ["Moj", Music2], ["Josh", Music2],
                  ["ShareChat", MessageCircle], ["X", X], ["Pinterest", Bookmark], ["UGC", UserRound],
                ].map(([label, Icon]) => {
                  const I = Icon as LucideIcon;
                  return <button className={platforms.includes(label as string) ? "selected" : ""} key={label as string} type="button" onClick={() => toggle(label as string, platforms, setPlatforms)}><I /><small>{label as string}</small></button>;
                })}
              </div></section>
              <section className="selector-section"><b>Content Type</b><div className="chip-grid">
                {["Gaming", "Fashion", "Tech", "Beauty", "Comedy", "Music", "Fitness", "Education", "Lifestyle", "Food", "Travel", "Vlogs", "Sports", "Art", "Dance", "Finance", "Memes", "DIY"].map((item) => <button className={contentTypes.includes(item) ? "selected" : ""} type="button" key={item} onClick={() => toggle(item, contentTypes, setContentTypes)}>{item}</button>)}
              </div></section>
              <AuthProgress step={3} />
              <PrimaryButton onClick={() => onComplete("creator")}>Create account</PrimaryButton>
              <p className="auth-switch">Already have an account? <button type="button" onClick={() => setStep("signin")}>Sign in</button></p>
            </div>
          </Screen>
        ) : null}

        {step === "brand-profile" ? (
          <Screen screenKey="brand-profile">
            <div className="auth-content">
              <button className="auth-back" type="button" onClick={() => setStep("details")} aria-label="Back"><ArrowLeft /></button>
              <Logo compact />
              <div className="auth-heading"><h1>Tell us about your brand</h1><p>Add a few business details to complete your account.</p></div>
              <section className="brand-form-card">
                <b>Brand Type</b>
                <div className="brand-type">
                  <button className={brandType === "product" ? "selected" : ""} type="button" onClick={() => setBrandType("product")}><ShoppingBag /><span>Product</span></button>
                  <button className={brandType === "service" ? "selected" : ""} type="button" onClick={() => setBrandType("service")}><BriefcaseBusiness /><span>Service</span></button>
                </div>
                <Field label="Display Name" icon={Tags} value={brandName} onChange={setBrandName} placeholder="Enter how your brand will appear" />
                <Field label="Legal Brand Name" icon={Building2} value={legalName} onChange={setLegalName} placeholder="Enter your registered brand name" />
                <Field label="Brand Website" icon={Globe2} value={website} onChange={setWebsite} placeholder="Enter your brand website" />
                <small>This information will be used for verification and billing.</small>
              </section>
              <AuthProgress step={3} />
              <PrimaryButton onClick={() => onComplete("brand")}>Create account</PrimaryButton>
              <p className="auth-switch">Already have an account? <button type="button" onClick={() => setStep("signin")}>Sign in</button></p>
            </div>
          </Screen>
        ) : null}

        {step === "signin" ? (
          <Screen screenKey="signin">
            <form className="auth-content signin-screen" onSubmit={signIn}>
              <button className="auth-back" type="button" onClick={() => setStep("role")} aria-label="Back"><ArrowLeft /></button>
              <Logo />
              <div className="auth-heading"><h1>Welcome back</h1><p>Sign in to your account and continue</p></div>
              <div className="fields-card signin-fields">
                <Field label="Email / Phone Number" icon={Mail} value={contact} onChange={setContact} placeholder="Enter email or phone number" />
                <Field label="Password" icon={LockKeyhole} type="password" value={password} onChange={setPassword} placeholder="Enter your password" />
                <button type="button" className="forgot" onClick={() => alert("Password reset is disabled in this UI prototype.")}>Forgot password?</button>
              </div>
              <PrimaryButton type="submit">Sign in</PrimaryButton>
              <div className="or"><span>or continue with</span></div>
              <button className="google-button" type="button" onClick={() => onComplete(role ?? "creator")}><b>G</b> Continue with Google</button>
              <p className="prototype-note">Prototype mode — details stay on this device.</p>
              <p className="auth-switch">Don’t have an account? <button type="button" onClick={() => setStep("role")}>Sign up</button></p>
            </form>
          </Screen>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function CampaignCard({ campaign, compact = false, onOpen, onSave }: { campaign: Campaign; compact?: boolean; onOpen: () => void; onSave?: () => void }) {
  return (
    <motion.article className={`campaign-card ${compact ? "compact" : ""}`} layout whileHover={{ y: -2 }}>
      <div className="campaign-brand"><span>{campaign.brand}</span><button aria-label="Save campaign" type="button" onClick={onSave}><Bookmark size={17} /></button></div>
      <button className="campaign-image" type="button" onClick={onOpen}><img src={campaign.image} alt="" /></button>
      <h3>{campaign.title}</h3>
      {!compact ? <p>{campaign.description}</p> : null}
      <div className="campaign-metrics"><span><small>Payout</small><b>{campaign.payout}</b></span><span><small>Days Left</small><b>{campaign.days}</b></span><span><small>Clicks</small><b>{campaign.clicks}</b></span></div>
      {!compact ? <PrimaryButton onClick={onOpen}>View Brief</PrimaryButton> : null}
    </motion.article>
  );
}

function CreatorHome({ onOpen, onNavigate, onNotifications, onProfile, notify }: {
  onOpen: (campaign: Campaign) => void;
  onNavigate: (screen: CreatorScreen) => void;
  onNotifications: () => void;
  onProfile: () => void;
  notify: (message: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<CampaignFilters>({ ...defaultCampaignFilters });
  const visible = filterCampaigns(campaigns, search, filters);
  const featured = visible.filter((campaign) => campaign.status === "active");
  const recommended = visible.filter((campaign) => campaigns.indexOf(campaign) >= 3);
  return (
    <Screen screenKey="creator-home">
      <TopHeader role="creator" onNotifications={onNotifications} onProfile={onProfile} />
      <section className="welcome"><h1>Hi, Aisha <span>👋</span></h1><p>Discover brands. Promote. Earn.</p></section>
      <SearchBox value={search} onChange={setSearch} filters={filters} onFiltersChange={setFilters} />
      <div className="stats-row three home-stats"><StatCard icon={Tags} label="Active Codes" value="12" trend="↑ 2 this week" tone="green" /><StatCard icon={ShoppingBag} label="Pending" value="$320" trend="3 in review" tone="orange" /><StatCard icon={CircleDollarSign} label="Earnings" value="$1,246" trend="↑ 9% this month" /></div>
      <SectionTitle title="Featured Campaigns" action="View all" onAction={() => onNavigate("featured-all")} />
      {featured.length ? <div className="horizontal-cards">{featured.map((campaign) => <CampaignCard campaign={campaign} key={campaign.brand} onOpen={() => onOpen(campaign)} onSave={() => notify(`${campaign.brand} saved`)} />)}</div> : <EmptyCampaigns />}
      <SectionTitle title="Recommended for you" action="View all" onAction={() => onNavigate("recommended-all")} />
      {recommended.length ? <div className="horizontal-cards compact-cards">{recommended.map((campaign) => <CampaignCard compact campaign={campaign} key={campaign.brand} onOpen={() => onOpen(campaign)} onSave={() => notify(`${campaign.brand} saved`)} />)}</div> : <EmptyCampaigns />}
    </Screen>
  );
}

function EmptyCampaigns() {
  return <div className="empty-state"><Search /><b>No matching campaigns</b><small>Try changing your search or filters.</small></div>;
}

function CampaignCollection({ kind, onBack, onOpen, onNotifications, onProfile }: {
  kind: "featured" | "recommended";
  onBack: () => void;
  onOpen: (campaign: Campaign) => void;
  onNotifications: () => void;
  onProfile: () => void;
}) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<CampaignFilters>({ ...defaultCampaignFilters });
  const base = kind === "featured" ? campaigns.filter((campaign) => campaign.status === "active") : campaigns.slice(1);
  const list = filterCampaigns(base, search, filters);
  const title = kind === "featured" ? "Featured Campaigns" : "Recommended for You";
  return (
    <Screen screenKey={`home-${kind}`}>
      <TopHeader role="creator" back={onBack} title="Home" onNotifications={onNotifications} onProfile={onProfile} />
      <div className="page-heading collection-heading"><h1>{title}</h1><p>{kind === "featured" ? "Hand-picked opportunities with strong creator potential." : "Campaigns matched to your audience and content style."}</p></div>
      <SearchBox value={search} onChange={setSearch} filters={filters} onFiltersChange={setFilters} placeholder={`Search ${kind} campaigns`} />
      <div className="results-summary"><span>{list.length} campaign{list.length === 1 ? "" : "s"}</span><small>{filters.sort === "payout" ? "Highest payout first" : filters.sort === "ending" ? "Ending soon first" : "Recommended order"}</small></div>
      {list.length ? <motion.div className="campaign-list" layout>{list.map((campaign) => <button className="list-campaign collection-card" type="button" key={`${kind}-${campaign.brand}`} onClick={() => onOpen(campaign)}><img src={campaign.image} alt="" /><span className="list-copy"><small>{campaign.brand} · {campaign.category}</small><b>{campaign.title}</b><i>{campaign.payout} payout · {campaign.days}</i></span><span className={`status-pill ${campaign.status}`}>{campaign.status}</span></button>)}</motion.div> : <EmptyCampaigns />}
    </Screen>
  );
}

function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return <div className="section-title"><h2>{title}</h2>{action ? onAction ? <button type="button" aria-label={`${action} ${title}`} onClick={onAction}>{action}</button> : <span className="section-action">{action}</span> : null}</div>;
}

function CreatorCampaigns({ onOpen, onNotifications, onProfile }: { onOpen: (campaign: Campaign) => void; onNotifications: () => void; onProfile: () => void }) {
  const [filter, setFilter] = useState<"all" | Campaign["status"]>("active");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<CampaignFilters>({ ...defaultCampaignFilters });
  const list = filterCampaigns(campaigns, search, filters).filter((campaign) => filter === "all" || campaign.status === filter);
  return (
    <Screen screenKey="creator-campaigns">
      <TopHeader role="creator" onNotifications={onNotifications} onProfile={onProfile} />
      <div className="page-heading"><h1>Campaigns</h1></div>
      <SearchBox value={search} onChange={setSearch} filters={filters} onFiltersChange={setFilters} placeholder="Search campaigns" />
      <Segmented value={filter} onChange={setFilter} items={[{ value: "all", label: "All" }, { value: "active", label: "Active" }, { value: "upcoming", label: "Upcoming" }, { value: "completed", label: "Completed" }]} />
      {list.length ? <motion.div className="campaign-list" layout>{list.map((campaign) => <button className="list-campaign" type="button" key={`${campaign.brand}-${campaign.status}`} onClick={() => onOpen(campaign)}><img src={campaign.image} alt="" /><span className="list-copy"><small>{campaign.brand} · {campaign.category}</small><b>{campaign.title}</b><i>{campaign.payout} discount · {campaign.clicks} clicks</i></span><span className={`status-pill ${campaign.status}`}>{campaign.status}</span></button>)}</motion.div> : <EmptyCampaigns />}
    </Screen>
  );
}

function CampaignDetail({ campaign, onBack, onGetCode, onNotifications, onProfile }: { campaign: Campaign; onBack: () => void; onGetCode: () => void; onNotifications: () => void; onProfile: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [guide, setGuide] = useState<string | null>(null);
  return (
    <Screen screenKey={`campaign-${campaign.brand}`}>
      <TopHeader role="creator" back={onBack} onNotifications={onNotifications} onProfile={onProfile} />
      <img className="detail-hero" src={campaign.brand === "SOLARA" ? "/assets/solara-hero.jpg" : campaign.image} alt={`${campaign.title} campaign`} />
      <section className="campaign-detail-title"><p>{campaign.brand}</p><h1>{campaign.title}</h1><span className="status-pill active">Active</span><small>{campaign.description}</small><div className="tag-row"><i>SPF 50</i><i>No White Cast</i><i>For All Skin Types</i></div></section>
      <section className="info-card key-values"><span>Follower Discount <b>{campaign.payout}</b></span><span>You Earn (Commission) <b>15%</b></span><span>Cookie Duration <b>30 Days</b></span><span>Campaign Ends <b>30 Jun 2025</b></span></section>
      <section className="content-section"><h2>About the Product</h2><p>A lightweight, non-greasy product designed to fit naturally into your audience’s everyday routine. {expanded ? "Share an honest experience, demonstrate the product clearly, and keep all claims grounded in the supplied brief." : ""}</p><button className="text-action" type="button" onClick={() => setExpanded(!expanded)}>{expanded ? "View less" : "View more"}</button></section>
      <section className="content-section"><h2>Brand Guidelines</h2><div className="menu-card"><button type="button" onClick={() => setGuide("Show the product in your real routine and lead with a clear, honest benefit.")}><FileText /> Content Ideas <ChevronRight /></button><button type="button" onClick={() => setGuide("Do demonstrate real use. Don’t make unsupported claims or hide the partnership.")}><Megaphone /> Do’s & Don’ts <ChevronRight /></button><button type="button" onClick={() => setGuide("Use the supplied partnership label and include #ad where the platform requires it.")}><Palette /> Required Disclosures <ChevronRight /></button></div>{guide ? <motion.p className="guide-note" initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}}>{guide}</motion.p> : null}</section>
      <PrimaryButton onClick={onGetCode}>Get Your Code</PrimaryButton>
    </Screen>
  );
}

function CreatorCodes({ onOpen, onNotifications, onProfile }: { onOpen: (campaign: Campaign) => void; onNotifications: () => void; onProfile: () => void }) {
  const [tab, setTab] = useState<"active" | "expired">("active");
  const list = tab === "active" ? campaigns.slice(0, 3) : campaigns.slice(3, 6);
  const activeDays = [30, 15, 12];
  const expiredDates = ["15 May 2025", "02 May 2025", "24 Apr 2025"];
  return (
    <Screen screenKey={`codes-${tab}`}>
      <TopHeader role="creator" onNotifications={onNotifications} onProfile={onProfile} />
      <div className="page-heading"><h1>My Codes</h1><p>{tab === "active" ? "Share your codes or link and start earning!" : "These codes have expired and are no longer earning."}</p></div>
      <div className="codes-tabs"><Segmented value={tab} onChange={setTab} items={[{ value: "active", label: "Active Codes" }, { value: "expired", label: "Expired Codes" }]} /></div>
      <div className="code-list">{list.map((campaign, index) => <button type="button" className="code-card" onClick={() => onOpen(campaign)} key={campaign.brand}><div className="code-card-top"><img src={campaign.image} alt="" /><span className="code-copy"><small>{campaign.brand}</small><b>{campaign.title}</b><i>{campaign.payout} OFF</i></span></div><div className="code-status-row"><em className={`status-pill code-card-status ${tab === "active" ? "active" : "expired"}`}><span>{tab === "active" ? "Active" : "Expired"}</span><i aria-hidden="true">•</i><b>{tab === "active" ? `${activeDays[index]} days left` : expiredDates[index]}</b></em></div><div className="code-grid"><span><small>Code</small><b>AFFIOAISHA{20 - index * 5}</b></span><span><small>Clicks</small><b>{campaign.clicks}</b></span><span><small>Orders</small><b>{campaign.orders}</b></span><span><small>Earnings</small><b>{campaign.earnings}</b></span></div></button>)}</div>
    </Screen>
  );
}

function CodeDetail({ campaign, onBack, onNotifications, onProfile, notify }: { campaign: Campaign; onBack: () => void; onNotifications: () => void; onProfile: () => void; notify: (message: string) => void }) {
  const [range, setRange] = useState<"Last 30 days" | "Last 7 days">("Last 30 days");
  const copy = (value: string) => {
    if (navigator.clipboard) void navigator.clipboard.writeText(value);
    notify("Copied to clipboard");
  };
  return (
    <Screen screenKey={`code-detail-${campaign.brand}`}>
      <TopHeader role="creator" back={onBack} title="Code Details" onNotifications={onNotifications} onProfile={onProfile} />
      <section className="info-card code-detail-card"><div className="code-product"><img src={campaign.image} alt="" /><div><small>{campaign.brand}</small><h2>{campaign.title}</h2><b>{campaign.payout} OFF</b></div><span className="status-pill active">Active</span></div><div className="copy-row"><span>Code <b>AFFIOAISHA20</b></span><button aria-label="Copy code" type="button" onClick={() => copy("AFFIOAISHA20")}><Copy /></button></div><div className="copy-row"><span>Link <b>affio.com/{campaign.brand.toLowerCase()}/ais20</b></span><button aria-label="Copy tracking link" type="button" onClick={() => copy(`affio.com/${campaign.brand.toLowerCase()}/ais20`)}><Copy /></button></div><div className="triple-metrics"><span>Clicks<b>{campaign.clicks}</b></span><span>Orders<b>{campaign.orders}</b></span><span>Earnings<b>{campaign.earnings}</b></span></div></section>
      <section className="info-card"><div className="section-title"><h2>Performance Overview</h2><button type="button" onClick={() => setRange(range === "Last 30 days" ? "Last 7 days" : "Last 30 days")}>{range}</button></div><div className="stats-row three mini"><StatCard icon={MousePointer2} label="Clicks" value={`${campaign.clicks}`} trend="↑ 18%" tone="green" /><StatCard icon={ShoppingBag} label="Orders" value={`${campaign.orders}`} trend="↑ 22%" tone="orange" /><StatCard icon={BadgePercent} label="Earnings" value={campaign.earnings} trend="↑ 20%" /></div><TrendChart green /></section>
      <section className="info-card"><h2>Share Your Code</h2><p>Share your code or link and start earning more!</p><div className="share-row">{[[Link2,"Copy Link"],[Camera,"Instagram"],[MessageCircle,"WhatsApp"],[Music2,"TikTok"],[Send,"Facebook"],[MoreHorizontal,"More"]].map(([Icon,label]) => { const I=Icon as LucideIcon; return <button type="button" key={label as string} onClick={() => notify(`Ready to share on ${label}`)}><I /><small>{label as string}</small></button>; })}</div></section>
    </Screen>
  );
}

function Earnings({ onNotifications, onProfile, notify, onNavigate }: { onNotifications: () => void; onProfile: () => void; notify: (message: string) => void; onNavigate: (screen: CreatorScreen) => void }) {
  const [tab, setTab] = useState<"overview" | "withdrawals">("overview");
  return (
    <Screen screenKey={`earnings-${tab}`}>
      <TopHeader role="creator" onNotifications={onNotifications} onProfile={onProfile} />
      <div className="page-heading"><h1>Earnings</h1><p>Track your earnings and withdrawals</p></div>
      <Segmented value={tab} onChange={setTab} items={[{ value: "overview", label: "Overview", icon: TrendingUp }, { value: "withdrawals", label: "Withdrawals", icon: WalletCards }]} />
      {tab === "overview" ? <EarningsOverview onViewCampaigns={() => onNavigate("campaigns")} /> : <Withdrawals notify={notify} />}
    </Screen>
  );
}

function EarningsOverview({ onViewCampaigns }: { onViewCampaigns: () => void }) {
  const [range, setRange] = useState<"Last 30 days" | "Last 7 days">("Last 30 days");
  return <div className="stack"><section className="info-card earnings-chart"><div className="section-title"><div><small>Total Earnings</small><h1>$1,245.50</h1><b className="positive">↑ 20% <i>vs last 30 days</i></b></div><button type="button" onClick={() => setRange(range === "Last 30 days" ? "Last 7 days" : "Last 30 days")}>{range}</button></div><TrendChart /></section><div className="stats-row three"><StatCard icon={WalletCards} label="Available" value="$320.00" trend="Ready to withdraw" /><StatCard icon={Clock3} label="Pending" value="$520.00" trend="During review" tone="orange" /><StatCard icon={CheckCircle2} label="Paid" value="$405.50" trend="Already paid" tone="green" /></div><section className="info-card breakdown"><div><h2>Earnings Breakdown</h2><p><i className="dot violet" /> Campaign Earnings <b>$1,120.50</b></p><p><i className="dot orange" /> Referral Bonus <b>$85.00</b></p><p><i className="dot green" /> Performance Bonus <b>$40.00</b></p></div><div className="donut"><span>Total<b>$1,245.50</b></span></div></section><SectionTitle title="Top Campaigns" action="View all" onAction={onViewCampaigns} /><div className="simple-list">{campaigns.slice(0,3).map(c => <button type="button" key={c.brand} onClick={onViewCampaigns}><img src={c.image} alt="" /><span><b>{c.brand}</b><small>{c.title}</small></span><em>{c.payout} OFF<strong>{c.earnings}</strong></em><ChevronRight /></button>)}</div></div>;
}

function Withdrawals({ notify }: { notify: (message: string) => void }) {
  return <div className="stack"><section className="balance-card"><div><small>Available Balance</small><h1>$320.00</h1><p>Minimum withdrawal amount is $20</p></div><WalletCards /></section><SectionTitle title="Withdraw to" /><div className="simple-list payment-list"><button type="button" onClick={() => notify("Bank account selected")}><Landmark /><span><b>Bank Account</b><small>•••• 5213</small></span><em className="status-pill active">Primary</em></button><button type="button" onClick={() => notify("UPI selected")}><CircleDollarSign /><span><b>UPI</b><small>yourname@upi</small></span><ChevronRight /></button><button type="button" onClick={() => notify("PayPal selected")}><WalletCards /><span><b>PayPal</b><small>hello@example.com</small></span><ChevronRight /></button><button type="button" className="add-method" onClick={() => notify("New withdrawal method ready to add")}><Plus /> Add New Method</button></div><SectionTitle title="Withdrawal History" /><section className="history-card">{[["May 28, 2025","$120.00"],["May 14, 2025","$100.00"],["Apr 30, 2025","$80.00"]].map(([date,amount]) => <div key={date}><span>{date}</span><b>{amount}</b><em>Paid</em></div>)}</section></div>;
}

function Portfolio({ onNotifications, onProfile, notify }: { onNotifications: () => void; onProfile: () => void; notify: (message: string) => void }) {
  const [tab, setTab] = useState<"overview" | "rewards" | "leaderboard">("overview");
  const [handles, setHandles] = useState<[LucideIcon, string, string][]>([[Camera,"Instagram","82K"],[Play,"YouTube","46K"],[Bookmark,"Pinterest","23K"],[UserRound,"UGC","12K"]]);
  const addHandle = () => {
    const next: [LucideIcon, string, string][] = [[Music2,"TikTok","18K"],[MessageCircle,"ShareChat","9K"],[Tv,"Twitch","6K"]];
    const item = next.find((candidate) => !handles.some((handle) => handle[1] === candidate[1]));
    if (!item) return notify("All sample handles are connected");
    setHandles([...handles, item]);
    notify(`${item[1]} connected`);
  };
  return (
    <Screen screenKey={`portfolio-${tab}`}>
      <TopHeader role="creator" onNotifications={onNotifications} onProfile={onProfile} />
      <div className="page-heading"><h1>My Portfolio</h1><p>Your creator identity, connected handles,<br />and performance at a glance.</p></div>
      <PortfolioIdentity />
      <Segmented value={tab} onChange={setTab} items={[{ value: "overview", label: "Overview" }, { value: "rewards", label: "Rewards" }, { value: "leaderboard", label: "Leaderboard" }]} />
      {tab === "overview" ? <PortfolioOverview handles={handles} onAddHandle={addHandle} /> : tab === "rewards" ? <Rewards /> : <Leaderboard />}
    </Screen>
  );
}

function PortfolioIdentity() {
  return <section className="portfolio-identity"><img src="/assets/aisha.jpg" alt="Aisha Rahman" /><div><h2>Aisha Rahman</h2><p>@aishacreates</p><small>Creator • Lifestyle • Beauty</small></div><span><b>3,480</b><small>Total Points</small></span><span><b>8</b><small>Connected Handles</small></span></section>;
}

function PortfolioOverview({ handles, onAddHandle }: { handles: [LucideIcon, string, string][]; onAddHandle: () => void }) {
  return <div className="stack"><SectionTitle title="Connected Social Handles" action="Add handle" onAction={onAddHandle} /><div className="social-grid">{handles.map(([Icon,label,count]) => { const I=Icon as LucideIcon; return <article key={label}><I /><b>{label}</b><small>Aisha Creates</small><em><UsersRound /> {count}</em></article>; })}</div><SectionTitle title="Performance Snapshot" /><div className="stats-row three"><StatCard icon={Megaphone} label="Active Campaigns" value="12" trend="Live and ongoing" /><StatCard icon={CheckCircle2} label="Completed Campaigns" value="28" trend="Successfully completed" tone="orange" /><StatCard icon={TrendingUp} label="Engagement Score" value="92.4" trend="Out of 100" /></div><SectionTitle title="Recent Achievements" /><div className="achievement-row"><article><Award /><div><b>5 Campaign Streak</b><small>Completed 5 campaigns in a row</small></div></article><article><Star /><div><b>Top 20 Creator</b><small>Ranked in top creators this month</small></div></article></div><section className="level-banner"><Crown /><span><b>Level: Gold Creator</b><small>Keep creating amazing content!</small></span><em>+240<small>points this month</small></em></section></div>;
}

function Rewards() {
  return <div className="stack"><SectionTitle title="Rewards & Milestones" /><div className="reward-grid">{[[Award,"Bronze Creator","Unlocked"],[Trophy,"Silver Creator","7 / 10"],[Crown,"Gold Creator","8 / 10"],[Star,"Top 20 Creator","Locked"],[Zap,"5 Campaign Streak","Unlocked"],[Award,"10 Campaign Streak","6 / 10"]].map(([Icon,title,status], index) => { const I=Icon as LucideIcon; return <article className={index > 2 ? "muted" : ""} key={title as string}><I /><b>{title as string}</b><small>{status as string}</small><div><i style={{ width: `${index % 3 === 0 ? 100 : 70}%` }} /></div></article>; })}</div><SectionTitle title="Current Progress" /><section className="progress-card"><div><b>Gold Creator</b><span>8 / 10 campaigns</span></div><div className="progress"><i style={{ width: "80%" }} /></div><p>2 more campaigns to unlock your next milestone.</p></section></div>;
}

function Leaderboard() {
  const [filter, setFilter] = useState("All");
  const names = ["Sara Khan", "Mehar Ali", "Ananya Sharma", "Rida Fatima", "Ibrahim Ali", "Aisha Rahman"];
  return <div className="stack"><section className="leader-summary"><span><Trophy /><b>12</b><small>Your Rank</small></span><span><Star /><b>3,480</b><small>Total Points</small></span><span><Award /><b>620</b><small>Points to #10</small></span></section><div className="leader-filters">{["All","Lifestyle","Beauty","This Month"].map(item => <button className={filter === item ? "active" : ""} type="button" key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="leader-list">{names.map((name,index) => <div className={name === "Aisha Rahman" ? "me" : ""} key={name}><b>{index === 5 ? 12 : index + 1}</b><span className="mini-avatar">{name.slice(0,1)}</span><span>{name}<small>{filter === "Beauty" ? "Beauty" : "Lifestyle"}</small></span><em>{index === 5 ? "3,480" : `${6900-index*610}`}</em><TrendingUp /></div>)}</div></div>;
}

function CreatorProfile({ onBack, onLogout, openModal, onNotifications }: { onBack: () => void; onLogout: () => void; openModal: (title: string) => void; onNotifications: () => void }) {
  const items: [LucideIcon,string][] = [[User,"Personal Information"],[LockKeyhole,"Security"],[ShieldCheck,"Privacy & Security"],[HelpCircle,"Help & Support"],[FileText,"Terms & Policies"]];
  return <Screen screenKey="creator-profile-screen"><TopHeader role="creator" back={onBack} title="Profile" onNotifications={onNotifications} onProfile={() => {}} /><section className="profile-hero"><img src="/assets/aisha.jpg" alt="Aisha Rahman" /><div><h2>Aisha Rahman</h2><p>Affiliate Creator • @aisha.creates</p><small>Building trust. Sharing brands. Earning together.</small><button type="button" onClick={() => openModal("Edit Profile")}>Edit Profile</button></div></section><div className="stats-row two"><StatCard icon={Megaphone} label="Active Campaigns" value="12" trend="" tone="green" /><StatCard icon={CircleDollarSign} label="Total Earnings" value="$1,245.50" trend="" /></div><div className="menu-card profile-menu">{items.map(([Icon,label]) => <button type="button" key={label} onClick={() => openModal(label)}><Icon />{label}<ChevronRight /></button>)}</div><button className="suggestion-button" type="button" onClick={() => openModal("Leave a Suggestion")}><MessageCircle /> Leave a Suggestion</button><button className="logout-button" type="button" onClick={onLogout}><LogOut /> Log Out</button></Screen>;
}

function CreatorNotifications({ onBack, onProfile }: { onBack: () => void; onProfile: () => void }) {
  const [tab,setTab] = useState<"all"|"unread">("all");
  const notes = [[ShoppingBag,"New sale recorded! 🎉","You earned $12.00 from SOLARA."],[WalletCards,"Payout is on the way! 🎊","$52.00 has been sent to your bank account."],[TrendingUp,"Your code is performing well! 🔥","You’re in the top 5% performers for VYORA."],[Megaphone,"Campaign update","LUNAR campaign details updated."],[BriefcaseBusiness,"New campaign available","Check out the new campaign from Pura."],[Bell,"Reminder","Add a few codes to your content as per brand guidelines."]];
  return <Screen screenKey={`creator-notifications-${tab}`}><TopHeader role="creator" back={onBack} title="Notifications" onNotifications={() => {}} onProfile={onProfile} /><Segmented value={tab} onChange={setTab} items={[{value:"all",label:"All"},{value:"unread",label:"Unread"}]} /><div className="notification-list">{notes.slice(0,tab === "unread" ? 3 : notes.length).map(([Icon,title,body],index) => { const I=Icon as LucideIcon; return <article key={title as string}><span><I /></span><div><b>{title as string}</b><p>{body as string}</p><small>{index+1}h ago</small></div>{index<3?<i/>:null}</article>; })}</div></Screen>;
}

function BrandDashboard({ onNotifications, onProfile, onNavigate }: { onNotifications: () => void; onProfile: () => void; onNavigate: (screen: BrandScreen) => void }) {
  return <Screen screenKey="brand-dashboard"><TopHeader role="brand" onNotifications={onNotifications} onProfile={onProfile} /><section className="welcome brand-welcome"><p>Welcome back,</p><h1>Brand Studio 👋</h1><small>Here’s what’s happening with your campaigns.</small></section><section className="info-card brand-chart"><div className="section-title"><div><small>Total Spend</small><h1>$12,540.00</h1><b className="positive">↑ 18% <i>vs last 30 days</i></b></div><button>Last 30 days</button></div><TrendChart /></section><div className="brand-stat-grid"><StatCard icon={Send} label="Active Campaigns" value="8" trend="↑ 2 vs last 7 days" /><StatCard icon={ShoppingBag} label="Total Orders" value="1,248" trend="↑ 15% vs last 30 days" tone="green" /><StatCard icon={ShoppingBag} label="Total Sales" value="$35,620.00" trend="↑ 20% vs last 30 days" tone="orange" /><StatCard icon={BarChart3} label="ROI (Return on Invest)" value="2.84x" trend="↑ 12% vs last 30 days" tone="blue" /></div><SectionTitle title="Recent Campaigns" action="View all" onAction={() => onNavigate("insights")} /><div className="brand-campaign"><img src="/assets/solara.jpg" alt="" /><span><small>SOLARA</small><b>Daily Glow Sunscreen</b></span><i className="status-pill active">Active</i><div><span>Spent<b>$2,450.00</b></span><span>Orders<b>245</b></span><span>Sales<b>$7,350.00</b></span><span>ROI<b>3.00x</b></span></div></div></Screen>;
}

function BrandInsights({ onNotifications, onProfile }: { onNotifications: () => void; onProfile: () => void }) {
  const [range,setRange] = useState<"7 Days"|"30 Days"|"90 Days">("30 Days");
  return <Screen screenKey={`brand-insights-${range}`}><TopHeader role="brand" onNotifications={onNotifications} onProfile={onProfile} /><div className="page-heading"><h1>Insights</h1><p>Track performance and discover what works best.</p></div><div className="pill-tabs">{["7 Days","30 Days","90 Days"].map(v=><button className={range===v?"active":""} type="button" key={v} onClick={()=>setRange(v as typeof range)}>{v}</button>)}<button><CalendarDays /> Custom</button></div><SectionTitle title="Performance Overview" /><div className="brand-stat-grid"><StatCard icon={Eye} label="Impressions" value="1.2M" trend="↑ 16%" /><StatCard icon={MousePointer2} label="Clicks" value="45.6K" trend="↑ 12%" tone="blue" /><StatCard icon={ShoppingBag} label="Conversions" value="1,248" trend="↑ 18%" tone="green" /><StatCard icon={TrendingUp} label="Conversion Rate" value="2.74%" trend="↑ 6%" /></div><section className="info-card"><TrendChart /></section><SectionTitle title="Campaign Performance" action="View all" /><div className="simple-list">{campaigns.slice(0,3).map(c=><div key={c.brand}><img src={c.image} alt=""/><span><b>{c.brand}</b><small>{c.title}</small></span><em>Spent<strong>$2,450.00</strong></em><em>ROI<strong>3.00x</strong></em></div>)}</div><SectionTitle title="Top Performing Creators" action="View all" /><div className="creator-result"><img src="/assets/aisha.jpg" alt=""/><span><b>@glowwithme</b><small>125K Followers</small></span><em>Sales<b>$6,250.00</b></em><em>ROI<b>4.20x</b></em></div></Screen>;
}

function BrandPayments({ onNotifications, onProfile, openModal }: { onNotifications: () => void; onProfile: () => void; openModal: (title: string) => void }) {
  const [cards,setCards] = useState(["Visa •••• 4242","Mastercard •••• 8888"]);
  return <Screen screenKey="brand-payments"><TopHeader role="brand" onNotifications={onNotifications} onProfile={onProfile} /><div className="page-heading"><h1>Payment Methods</h1><p>Manage your payment methods and billing details.</p></div><SectionTitle title="Saved Payment Methods" /><div className="saved-cards">{cards.map((card,index)=><article className={index===0?"primary":""} key={card}><span className={index===0?"visa":"master"}>{index===0?"VISA":"●●"}</span><div><b>{card}</b><small>Expires {index===0?"06/28":"11/27"}</small></div>{index===0?<em>Primary</em>:null}<button aria-label="Card menu"><MoreHorizontal /></button></article>)}<button className="add-payment" type="button" onClick={()=>{setCards([...cards,`Visa •••• ${Math.floor(1000+Math.random()*8999)}`]); openModal("Payment method added");}}><Plus /> Add New Payment Method</button></div><SectionTitle title="Billing Information" /><div className="menu-card billing-menu">{[[User,"Billing Name","Brand Studio Pvt. Ltd."],[Mail,"Billing Email","hello@brandstudio.com"],[Landmark,"Billing Address","123 Business Park, Noida, India"],[FileText,"GST Number","27ABCDE1234F1Z5"]].map(([Icon,title,sub])=>{const I=Icon as LucideIcon;return <button type="button" key={title as string} onClick={()=>openModal(title as string)}><I/><span>{title as string}<small>{sub as string}</small></span><ChevronRight/></button>})}</div></Screen>;
}

function BrandProfile({ onBack, onLogout, openModal, onNotifications }: { onBack:()=>void; onLogout:()=>void; openModal:(title:string)=>void; onNotifications:()=>void }) {
  const items: [LucideIcon,string,string][] = [[User,"Brand Profile","View and edit your brand information"],[UsersRound,"Team Members","Manage your team and permissions"],[Bell,"Notification Preferences","Customize what you want to receive"],[Link2,"Linked Accounts","Manage connected social platforms"],[HelpCircle,"Help & Support","Get help and find answers"],[FileText,"Terms & Conditions","Read our terms and policies"],[ShieldCheck,"Privacy Policy","Learn how we protect your data"],[Lightbulb,"Leave a Suggestion","Share your ideas to help us improve"]];
  return <Screen screenKey="brand-profile"><TopHeader role="brand" back={onBack} onNotifications={onNotifications} onProfile={()=>{}} /><section className="brand-profile-card"><img src="/assets/brand-studio.jpg" alt="Brand Studio"/><div><h2>Brand Studio <ShieldCheck /></h2><p>hello@brandstudio.com</p><small><CheckCircle2 /> Verified Brand</small></div><div><span><Award/> Brand Level <b>Platinum</b></span><span><Star/> Rating <b>4.8/5</b></span></div></section><div className="menu-card profile-menu">{items.map(([Icon,title,sub])=><button type="button" key={title} onClick={()=>openModal(title)}><Icon/><span>{title}<small>{sub}</small></span><ChevronRight/></button>)}</div><button className="logout-button" type="button" onClick={onLogout}><LogOut/>Log out</button></Screen>;
}

function BrandNotifications({ onBack, onProfile }: { onBack:()=>void; onProfile:()=>void }) {
  const [filter,setFilter]=useState<"all"|"campaigns"|"payments"|"system">("all");
  const notes=[[CheckCircle2,"New Campaign Approved! 🎉","Your campaign ‘SOLARA Sunscreen’ has been approved and is now live."],[BarChart3,"You earned a commission!","You earned ₹320.00 from the campaign."],[WalletCards,"Payment of ₹1,980.00 processed","Your payment has been successfully processed."],[Send,"New campaign invite","VYORA invited you to collaborate."],[Trophy,"Milestone unlocked! 🏆","You’ve completed 10 campaigns."],[Bell,"Profile update successful","Your profile information has been updated successfully."]];
  return <Screen screenKey={`brand-notifications-${filter}`}><TopHeader role="brand" back={onBack} title="Notifications" onNotifications={()=>{}} onProfile={onProfile}/><Segmented value={filter} onChange={setFilter} items={[{value:"all",label:"All"},{value:"campaigns",label:"Campaigns"},{value:"payments",label:"Payments"},{value:"system",label:"System"}]}/><div className="notification-list brand-notes">{notes.filter((_,i)=>filter==="all"||(filter==="campaigns"&&[0,3,4].includes(i))||(filter==="payments"&&[1,2].includes(i))||(filter==="system"&&i===5)).map(([Icon,title,body],index)=>{const I=Icon as LucideIcon;return <article key={title as string}><span><I/></span><div><b>{title as string}</b><p>{body as string}</p><small>{index<2?`${index*13+2}m ago`:"Yesterday"}</small></div><i/></article>})}</div></Screen>;
}

function BottomSheet({ title, onClose }: { title: string | null; onClose: () => void }) {
  return <AnimatePresence>{title ? <><motion.button aria-label="Close dialog" className="sheet-backdrop" onClick={onClose} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/><motion.section role="dialog" aria-modal="true" className="bottom-sheet" initial={{y:"100%"}} animate={{y:0}} exit={{y:"100%"}} transition={{duration:.34,ease}}><div className="sheet-handle"/><button className="sheet-close" type="button" onClick={onClose}><X/></button><span className="sheet-icon"><Sparkles/></span><h2>{title}</h2><p>This interactive prototype has this action mapped. The production app can connect it to your backend or native service later.</p><PrimaryButton onClick={onClose}>Done</PrimaryButton></motion.section></>:null}</AnimatePresence>;
}

function Toast({ message }: { message: string | null }) {
  return <AnimatePresence>{message ? <motion.div className="toast" initial={{opacity:0,y:18,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8}}><Check/> {message}</motion.div>:null}</AnimatePresence>;
}

function CreatorApp({ onLogout }: { onLogout: () => void }) {
  const [screen,setScreen]=useState<CreatorScreen>("home");
  const [selected,setSelected]=useState<Campaign>(campaigns[0]);
  const [previous,setPrevious]=useState<CreatorScreen>("home");
  const [modal,setModal]=useState<string|null>(null);
  const [toast,setToast]=useState<string|null>(null);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [screen]);
  const notify=(message:string)=>{setToast(message);window.setTimeout(()=>setToast(null),1800)};
  const navigate=(next:CreatorScreen)=>{setPrevious(screen);setScreen(next);window.scrollTo({top:0,behavior:"smooth"})};
  const openCampaign=(campaign:Campaign)=>{setSelected(campaign);setPrevious(screen);setScreen("campaign-detail")};
  const openCode=(campaign:Campaign)=>{setSelected(campaign);setPrevious("codes");setScreen("code-detail")};
  const navActive = screen === "featured-all" || screen === "recommended-all" ? "home" : screen === "campaign-detail" ? (previous === "home" || previous === "featured-all" || previous === "recommended-all" ? "home" : "campaigns") : screen === "code-detail" ? "codes" : screen === "profile" || screen === "notifications" ? (previous === "profile" || previous === "notifications" ? "home" : previous) : screen;
  const notifications=()=>navigate("notifications");
  const profile=()=>navigate("profile");
  return <div className="phone-shell"><div className="app-scroll"><AnimatePresence mode="wait" initial={false}>{screen==="home"?<CreatorHome onOpen={openCampaign} onNavigate={navigate} onNotifications={notifications} onProfile={profile} notify={notify}/>:screen==="featured-all"?<CampaignCollection kind="featured" onBack={()=>setScreen("home")} onOpen={openCampaign} onNotifications={notifications} onProfile={profile}/>:screen==="recommended-all"?<CampaignCollection kind="recommended" onBack={()=>setScreen("home")} onOpen={openCampaign} onNotifications={notifications} onProfile={profile}/>:screen==="campaigns"?<CreatorCampaigns onOpen={openCampaign} onNotifications={notifications} onProfile={profile}/>:screen==="campaign-detail"?<CampaignDetail campaign={selected} onBack={()=>setScreen(previous)} onGetCode={()=>{notify("Your code is ready");openCode(selected)}} onNotifications={notifications} onProfile={profile}/>:screen==="codes"?<CreatorCodes onOpen={openCode} onNotifications={notifications} onProfile={profile}/>:screen==="code-detail"?<CodeDetail campaign={selected} onBack={()=>setScreen("codes")} onNotifications={notifications} onProfile={profile} notify={notify}/>:screen==="earnings"?<Earnings onNotifications={notifications} onProfile={profile} notify={notify} onNavigate={navigate}/>:screen==="portfolio"?<Portfolio onNotifications={notifications} onProfile={profile} notify={notify}/>:screen==="profile"?<CreatorProfile onBack={()=>setScreen(previous==="profile"?"home":previous)} onLogout={onLogout} openModal={setModal} onNotifications={notifications}/>:<CreatorNotifications onBack={()=>setScreen(previous==="notifications"?"home":previous)} onProfile={profile}/>}</AnimatePresence><BottomNav role="creator" active={navActive} onNavigate={(id)=>navigate(id as CreatorScreen)}/></div><BottomSheet title={modal} onClose={()=>setModal(null)}/><Toast message={toast}/></div>;
}

function BrandApp({ onLogout }: { onLogout:()=>void }) {
  const [screen,setScreen]=useState<BrandScreen>("dashboard");
  const [previous,setPrevious]=useState<BrandScreen>("dashboard");
  const [modal,setModal]=useState<string|null>(null);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [screen]);
  const navigate=(next:BrandScreen)=>{setPrevious(screen);setScreen(next);window.scrollTo({top:0,behavior:"smooth"})};
  const navActive=screen==="profile"||screen==="notifications"?(previous==="profile"||previous==="notifications"?"dashboard":previous):screen;
  return <div className="phone-shell"><div className="app-scroll"><AnimatePresence mode="wait" initial={false}>{screen==="dashboard"?<BrandDashboard onNotifications={()=>navigate("notifications")} onProfile={()=>navigate("profile")} onNavigate={navigate}/>:screen==="insights"?<BrandInsights onNotifications={()=>navigate("notifications")} onProfile={()=>navigate("profile")}/>:screen==="payments"?<BrandPayments onNotifications={()=>navigate("notifications")} onProfile={()=>navigate("profile")} openModal={setModal}/>:screen==="profile"?<BrandProfile onBack={()=>setScreen(previous)} onLogout={onLogout} openModal={setModal} onNotifications={()=>navigate("notifications")}/>:<BrandNotifications onBack={()=>setScreen(previous)} onProfile={()=>navigate("profile")}/>}</AnimatePresence><BottomNav role="brand" active={navActive} onNavigate={(id)=>navigate(id as BrandScreen)}/></div><BottomSheet title={modal} onClose={()=>setModal(null)}/></div>;
}

export default function HomePage() {
  const [role,setRole]=useState<Role|null>(null);
  const [theme,setTheme]=useState<Theme>("light");
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const restore = window.setTimeout(() => {
      const session=window.localStorage.getItem("affio-session");
      const saved=window.localStorage.getItem("affio-role") as Role|null;
      const savedTheme=window.localStorage.getItem("affio-theme") as Theme|null;
      if(session==="active"&&saved)setRole(saved);
      setTheme(savedTheme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
      setReady(true);
    }, 0);
    return () => window.clearTimeout(restore);
  },[]);
  const complete=(next:Role)=>{window.localStorage.setItem("affio-role",next);window.localStorage.setItem("affio-session","active");setRole(next)};
  const logout=()=>{window.localStorage.removeItem("affio-session");setRole(null)};
  const toggleTheme=()=>setTheme((current)=>{const next=current==="light"?"dark":"light";window.localStorage.setItem("affio-theme",next);return next});
  if(!ready)return <div className="site-stage" data-theme={theme}><div className="loading-screen"><Logo/><span/></div></div>;
  return <ThemeContext.Provider value={{theme,toggleTheme}}><div className="site-stage" data-theme={theme}>{role==="creator"?<CreatorApp onLogout={logout}/>:role==="brand"?<BrandApp onLogout={logout}/>:<AuthFlow onComplete={complete}/>}</div></ThemeContext.Provider>;
}

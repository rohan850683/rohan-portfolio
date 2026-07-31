import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  FileText,
  Gauge,
  Layers3,
  Loader2,
  LogOut,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "../utils/api";
import { useAdminAuth } from "../context/AdminAuthContext";
import { usePortfolio } from "../context/PortfolioContext";
import {
  ANIMATION_DEFAULTS,
  getAnimationDefinition,
  normalizeAnimationSettings,
} from "../utils/animationSettings";

const revealOptions = [
  { value: "fade-up", label: "Fade Up", description: "Content softly moves upward" },
  { value: "fade", label: "Fade", description: "Clean opacity transition" },
  { value: "slide-left", label: "Slide Left", description: "Content enters from the left" },
  { value: "scale", label: "Scale", description: "Content gently zooms in" },
];

const speedOptions = [
  { value: "fast", label: "Fast", description: "Quick and responsive" },
  { value: "normal", label: "Normal", description: "Balanced timing" },
  { value: "slow", label: "Slow", description: "Smooth and cinematic" },
];

const intensityOptions = [
  { value: "subtle", label: "Subtle", description: "Minimal movement" },
  { value: "balanced", label: "Balanced", description: "Professional default" },
  { value: "bold", label: "Bold", description: "More visible movement" },
];

const Toggle = ({ label, description, checked, onChange, disabled = false }) => (
  <label className={`flex items-center justify-between gap-5 rounded-lg border border-white/10 p-4 ${disabled ? "opacity-45" : "cursor-pointer hover:border-emerald-400/30"}`}>
    <span>
      <span className="block text-sm font-semibold text-slate-200">{label}</span>
      <span className="block text-xs text-slate-500 mt-1">{description}</span>
    </span>
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      disabled={disabled}
      className="peer sr-only"
    />
    <span className="relative h-6 w-11 shrink-0 rounded-full bg-slate-700 transition-colors peer-checked:bg-emerald-500 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-base-950 after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
  </label>
);

const ChoiceGroup = ({ title, description, value, options, onChange, disabled }) => (
  <section className={`glass rounded-xl p-5 md:p-6 ${disabled ? "opacity-45" : ""}`}>
    <h2 className="font-display font-semibold text-lg text-slate-100">{title}</h2>
    <p className="text-xs text-slate-500 mt-1 mb-5">{description}</p>
    <div className={`grid gap-3 ${options.length === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-3"}`}>
      {options.map((option) => (
        <button
          type="button"
          key={option.value}
          onClick={() => onChange(option.value)}
          disabled={disabled}
          className={`text-left rounded-lg border p-4 transition-all ${value === option.value ? "border-emerald-400 bg-emerald-500/10 shadow-glow" : "border-white/10 bg-white/[0.02] hover:border-white/20"}`}
        >
          <span className={`block text-sm font-semibold ${value === option.value ? "text-emerald-400" : "text-slate-200"}`}>{option.label}</span>
          <span className="block text-xs text-slate-500 mt-1">{option.description}</span>
        </button>
      ))}
    </div>
  </section>
);

const AnimationSettings = () => {
  const { admin, logout } = useAdminAuth();
  const { setContent } = usePortfolio();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(ANIMATION_DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get("/portfolio");
      setSettings(normalizeAnimationSettings(response.data.data.animations));
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load animation settings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const set = (key, value) => setSettings((previous) => ({ ...previous, [key]: value }));

  const saveSettings = async () => {
    setSaving(true);
    try {
      const response = await api.patch("/portfolio/animations", { settings });
      setSettings(normalizeAnimationSettings(response.data.data.animations));
      setContent(response.data.data);
      toast.success("Animation settings saved");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save animation settings");
    } finally {
      setSaving(false);
    }
  };

  const preview = useMemo(
    () => getAnimationDefinition(settings, 0, settings.enabled),
    [settings]
  );
  const previewKey = JSON.stringify(settings);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  if (loading) {
    return <div className="min-h-screen bg-base-950 flex items-center justify-center text-emerald-400"><Loader2 className="animate-spin" size={28} /></div>;
  }

  return (
    <div className="min-h-screen bg-base-950 px-4 md:px-8 py-6 md:py-8">
      <Toaster position="top-right" toastOptions={{ style: { background: "#111716", color: "#e2e8f0" } }} />
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <p className="section-label">admin --animation-settings</p>
            <h1 className="font-display font-bold text-2xl text-slate-100 mt-1">Portfolio Animations</h1>
            <p className="text-xs text-slate-500 mt-1">Control public-site motion without editing code · {admin?.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/admin/dashboard" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><ArrowLeft size={16} /> Dashboard</Link>
            <Link to="/admin/editor" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><Layers3 size={16} /> Portfolio Editor</Link>
            <Link to="/admin/resume" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><FileText size={16} /> Resume</Link>
            <button type="button" onClick={loadSettings} disabled={saving} className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><RefreshCw size={16} /> Reload</button>
            <button type="button" onClick={saveSettings} disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 text-base-950 text-sm font-semibold hover:bg-emerald-400 disabled:opacity-60">
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} {saving ? "Saving..." : "Save Settings"}
            </button>
            <button type="button" onClick={handleLogout} className="p-2 rounded-md glass text-slate-400 hover:text-red-400" aria-label="Sign out"><LogOut size={17} /></button>
          </div>
        </header>

        <div className="grid xl:grid-cols-[1fr_360px] gap-5 items-start">
          <div className="space-y-5">
            <section className="glass rounded-xl p-5 md:p-6">
              <Toggle
                label="Enable portfolio animations"
                description="Master switch for reveals, background movement, loader and custom cursor."
                checked={settings.enabled}
                onChange={(value) => set("enabled", value)}
              />
            </section>

            <ChoiceGroup title="Reveal Style" description="Choose how sections and cards enter the screen." value={settings.revealStyle} options={revealOptions} onChange={(value) => set("revealStyle", value)} disabled={!settings.enabled} />

            <div className="grid lg:grid-cols-2 gap-5">
              <ChoiceGroup title="Animation Speed" description="Sets the duration of each reveal." value={settings.speed} options={speedOptions} onChange={(value) => set("speed", value)} disabled={!settings.enabled} />
              <ChoiceGroup title="Motion Intensity" description="Sets movement distance and scale." value={settings.intensity} options={intensityOptions} onChange={(value) => set("intensity", value)} disabled={!settings.enabled} />
            </div>

            <section className={`glass rounded-xl p-5 md:p-6 ${!settings.enabled ? "opacity-45" : ""}`}>
              <div className="flex items-center gap-2 mb-1"><Gauge size={18} className="text-emerald-400" /><h2 className="font-display font-semibold text-lg text-slate-100">Effects</h2></div>
              <p className="text-xs text-slate-500 mb-5">Turn individual effects on or off.</p>
              <div className="grid md:grid-cols-2 gap-3">
                <Toggle label="Staggered reveals" description="Cards enter one after another." checked={settings.staggerChildren} onChange={(value) => set("staggerChildren", value)} disabled={!settings.enabled} />
                <Toggle label="Card hover motion" description="Cards lift slightly on hover." checked={settings.cardHover} onChange={(value) => set("cardHover", value)} disabled={!settings.enabled} />
                <Toggle label="Ambient background" description="Animate the background glow shapes." checked={settings.ambientMotion} onChange={(value) => set("ambientMotion", value)} disabled={!settings.enabled} />
                <Toggle label="Custom desktop cursor" description="Use the emerald cursor on desktop." checked={settings.customCursor} onChange={(value) => set("customCursor", value)} disabled={!settings.enabled} />
                <Toggle label="Opening loader" description="Show the terminal-style intro loader." checked={settings.pageLoader} onChange={(value) => set("pageLoader", value)} disabled={!settings.enabled} />
                <Toggle label="Respect reduced motion" description="Follow the visitor's accessibility preference." checked={settings.respectReducedMotion} onChange={(value) => set("respectReducedMotion", value)} disabled={!settings.enabled} />
              </div>
            </section>
          </div>

          <aside className="xl:sticky xl:top-6 space-y-5">
            <section className="glass rounded-xl p-5 overflow-hidden">
              <div className="flex items-center gap-2 mb-1"><WandSparkles size={18} className="text-emerald-400" /><h2 className="font-display font-semibold text-lg text-slate-100">Live Preview</h2></div>
              <p className="text-xs text-slate-500 mb-6">Every change replays automatically.</p>
              <div className="relative min-h-64 rounded-xl border border-white/10 bg-base-900 p-5 flex items-center justify-center overflow-hidden">
                <div className="absolute -top-14 -right-14 h-36 w-36 rounded-full bg-emerald-500/10 blur-3xl" />
                <motion.div
                  key={previewKey}
                  initial={preview.hidden}
                  animate={preview.visible}
                  transition={preview.transition}
                  className="relative w-full rounded-xl border border-emerald-400/20 bg-white/[0.04] p-5 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400"><Sparkles size={20} /></span>
                    <div>
                      <p className="font-display font-semibold text-slate-100">Project Card</p>
                      <p className="text-xs text-slate-500 mt-0.5">React · Node · MongoDB</p>
                    </div>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-white/5 overflow-hidden"><div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" /></div>
                </motion.div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-mono">
                <span className="rounded-md bg-white/[0.03] p-2 text-slate-500">style: <b className="text-emerald-400 font-normal">{settings.revealStyle}</b></span>
                <span className="rounded-md bg-white/[0.03] p-2 text-slate-500">speed: <b className="text-cyan-400 font-normal">{settings.speed}</b></span>
              </div>
            </section>

            <button type="button" onClick={() => setSettings({ ...ANIMATION_DEFAULTS })} className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md glass text-sm text-slate-300 hover:text-emerald-400">
              <RotateCcw size={16} /> Restore Recommended Defaults
            </button>
            <button type="button" onClick={saveSettings} disabled={saving} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-emerald-500 text-base-950 text-sm font-semibold shadow-glow hover:bg-emerald-400 disabled:opacity-60">
              {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />} {saving ? "Saving..." : "Save Animation Settings"}
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default AnimationSettings;

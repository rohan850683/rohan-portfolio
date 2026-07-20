const AmbientBackground = ({ animated = true }) => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
    <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] opacity-40" />
    <div className={`absolute top-1/3 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] ${animated ? "animate-float" : ""}`} />
    <div className={`absolute top-2/3 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] ${animated ? "animate-float" : ""}`} style={{ animationDelay: "2s" }} />
  </div>
);

export default AmbientBackground;

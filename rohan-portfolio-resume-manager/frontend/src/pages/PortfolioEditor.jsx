import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, FileText, ImagePlus, Loader2, LogOut, Plus, RefreshCw, Save, Trash2, WandSparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "../utils/api";
import { useAdminAuth } from "../context/AdminAuthContext";
import { usePortfolio } from "../context/PortfolioContext";

const clone = (value) => JSON.parse(JSON.stringify(value));
const inputClass = "w-full px-3 py-2.5 rounded-md bg-white/[0.03] border border-white/10 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60";

const Field = ({ label, value = "", onChange, type = "text", placeholder = "", rows = 3 }) => (
  <label className="block">
    <span className="block text-xs font-mono text-slate-400 mb-1.5">{label}</span>
    {type === "textarea" ? (
      <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={rows} className={`${inputClass} resize-y`} />
    ) : (
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={inputClass} />
    )}
  </label>
);

const Panel = ({ title, description, action, children }) => (
  <section className="glass rounded-xl p-5 md:p-6">
    <div className="flex items-start justify-between gap-4 mb-5">
      <div>
        <h2 className="font-display font-semibold text-lg text-slate-100">{title}</h2>
        {description && <p className="text-xs text-slate-500 mt-1">{description}</p>}
      </div>
      {action}
    </div>
    {children}
  </section>
);

const AddButton = ({ children, onClick }) => (
  <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-colors">
    <Plus size={14} /> {children}
  </button>
);

const RemoveButton = ({ onClick, label = "Remove" }) => (
  <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-400 transition-colors">
    <Trash2 size={14} /> {label}
  </button>
);

const commaList = (value) => value.split(",").map((item) => item.trim());
const lineList = (value) => value.split("\n").map((item) => item.trim());

const ProjectFields = ({ project, onChange, onRemove, featured = false }) => {
  const set = (key, value) => onChange({ ...project, [key]: value });
  const architectureText = (project.architecture || []).map((item) => `${item.layer} | ${item.detail}`).join("\n");

  const setArchitecture = (value) => {
    set("architecture", value.split("\n").map((line) => {
      const [layer, ...detail] = line.split("|");
      return { layer: layer.trim(), detail: detail.join("|").trim() };
    }));
  };

  return (
    <div className="rounded-lg border border-white/10 p-4 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="section-label">{featured ? "featured project" : project.name || "new project"}</p>
        {!featured && <RemoveButton onClick={onRemove} />}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Project name" value={project.name} onChange={(value) => set("name", value)} />
        <Field label="Screenshot URL" value={project.image} onChange={(value) => set("image", value)} placeholder="https://..." />
      </div>
      <Field label="Short description" type="textarea" value={project.tagline} onChange={(value) => set("tagline", value)} />
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Live demo URL" value={project.demo} onChange={(value) => set("demo", value)} />
        <Field label="GitHub URL" value={project.github} onChange={(value) => set("github", value)} />
      </div>
      <Field label="Technologies (comma separated)" value={(project.tech || []).join(", ")} onChange={(value) => set("tech", commaList(value))} />
      <Field label="Features (one per line)" type="textarea" rows={6} value={(project.features || []).join("\n")} onChange={(value) => set("features", lineList(value))} />
      {featured && (
        <Field label="Architecture (one per line: Layer | Detail)" type="textarea" rows={5} value={architectureText} onChange={setArchitecture} />
      )}
    </div>
  );
};

const tabs = ["Profile", "About", "Skills", "Projects", "Education", "Certificates", "Journey", "Services"];

const PortfolioEditor = () => {
  const { admin, logout } = useAdminAuth();
  const { setContent } = usePortfolio();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Profile");
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadPortfolio = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get("/portfolio");
      setForm(clone(response.data.data));
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load portfolio");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  const mutate = (updater) => {
    setForm((previous) => {
      const next = clone(previous);
      updater(next);
      return next;
    });
  };

  const updateListItem = (key, index, field, value) => mutate((next) => {
    next[key][index][field] = value;
  });

  const removeListItem = (key, index) => mutate((next) => {
    next[key].splice(index, 1);
  });

  const addListItem = (key, item) => mutate((next) => {
    next[key].push(item);
  });

  const savePortfolio = async () => {
    setSaving(true);
    try {
      const response = await api.put("/portfolio", { content: form });
      setForm(clone(response.data.data));
      setContent(response.data.data);
      toast.success("Portfolio updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save changes");
    } finally {
      setSaving(false);
    }
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Please select an image file");
    if (file.size > 1024 * 1024) return toast.error("Image must be smaller than 1 MB");
    const reader = new FileReader();
    reader.onload = () => mutate((next) => { next.profile.image = reader.result; });
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  if (loading || !form) {
    return <div className="min-h-screen bg-base-950 flex items-center justify-center text-emerald-400"><Loader2 className="animate-spin" size={28} /></div>;
  }

  const setProfile = (key, value) => mutate((next) => { next.profile[key] = value; });
  const setProfileEducation = (key, value) => mutate((next) => { next.profile.education[key] = value; });

  return (
    <div className="min-h-screen bg-base-950 px-4 md:px-8 py-6 md:py-8">
      <Toaster position="top-right" toastOptions={{ style: { background: "#111716", color: "#e2e8f0" } }} />
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <p className="section-label">admin --portfolio-editor</p>
            <h1 className="font-display font-bold text-2xl text-slate-100 mt-1">Edit Portfolio</h1>
            <p className="text-xs text-slate-500 mt-1">Signed in as {admin?.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/admin/dashboard" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><ArrowLeft size={16} /> Enquiries</Link>
            <Link to="/admin/resume" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><FileText size={16} /> Resume</Link>
            <Link to="/admin/animations" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><WandSparkles size={16} /> Animations</Link>
            <button onClick={loadPortfolio} disabled={saving} className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><RefreshCw size={16} /> Reload</button>
            <button onClick={savePortfolio} disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 text-base-950 text-sm font-semibold hover:bg-emerald-400 disabled:opacity-60">
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} {saving ? "Saving..." : "Save Changes"}
            </button>
            <button onClick={handleLogout} className="p-2 rounded-md glass text-slate-400 hover:text-red-400" aria-label="Sign out"><LogOut size={17} /></button>
          </div>
        </header>

        <nav className="flex gap-2 overflow-x-auto pb-3 mb-5">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`whitespace-nowrap px-4 py-2 rounded-md text-sm font-semibold transition-colors ${activeTab === tab ? "bg-emerald-500 text-base-950" : "glass text-slate-400 hover:text-slate-100"}`}>
              {tab}
            </button>
          ))}
        </nav>

        <div className="space-y-5">
          {activeTab === "Profile" && (
            <>
              <Panel
                title="Resume"
                description="Upload or replace the PDF used by every Resume button on the public portfolio."
                action={(
                  <Link to="/admin/resume" className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20">
                    <FileText size={15} /> Open Resume Manager
                  </Link>
                )}
              />
              <Panel title="Profile photo" description="Upload a JPG, PNG or WebP image smaller than 1 MB.">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <div className="w-32 h-32 rounded-full overflow-hidden bg-base-800 border border-white/10 flex items-center justify-center">
                    {form.profile.image ? <img src={form.profile.image} alt="Profile preview" className="w-full h-full object-cover" /> : <ImagePlus size={30} className="text-slate-600" />}
                  </div>
                  <div className="space-y-3 flex-1">
                    <input type="file" accept="image/*" onChange={handleImage} className="block w-full text-xs text-slate-400 file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-emerald-500 file:text-base-950 file:font-semibold" />
                    <Field label="Or paste image URL" value={form.profile.image?.startsWith("data:") ? "" : form.profile.image} onChange={(value) => setProfile("image", value)} placeholder="https://..." />
                    {form.profile.image && <RemoveButton label="Remove photo" onClick={() => setProfile("image", "")} />}
                  </div>
                </div>
              </Panel>
              <Panel title="Main profile" description="These details appear in the hero, About, navigation and footer.">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    ["Name", "name"], ["Primary title", "title"], ["Secondary title", "secondaryTitle"], ["Availability", "availability"],
                    ["Location", "location"], ["Email", "email"], ["Phone", "phone"],
                    ["WhatsApp URL", "whatsapp"], ["GitHub URL", "github"], ["LinkedIn URL", "linkedin"], ["Instagram URL", "instagram"],
                  ].map(([label, key]) => <Field key={key} label={label} value={form.profile[key]} onChange={(value) => setProfile(key, value)} />)}
                </div>
                <div className="mt-4"><Field label="Tagline" type="textarea" value={form.profile.tagline} onChange={(value) => setProfile("tagline", value)} /></div>
                <div className="mt-4"><Field label="Interests (comma separated)" value={(form.profile.interests || []).join(", ")} onChange={(value) => setProfile("interests", commaList(value))} /></div>
              </Panel>
              <Panel title="Education summary" description="Shown in the hero terminal and About information cards.">
                <div className="grid md:grid-cols-3 gap-4">
                  <Field label="Degree" value={form.profile.education.degree} onChange={(value) => setProfileEducation("degree", value)} />
                  <Field label="College" value={form.profile.education.college} onChange={(value) => setProfileEducation("college", value)} />
                  <Field label="Graduation year" value={form.profile.education.graduation} onChange={(value) => setProfileEducation("graduation", value)} />
                </div>
              </Panel>
            </>
          )}

          {activeTab === "About" && (
            <Panel title="About paragraphs" description="Keep each paragraph focused and recruiter-friendly." action={<AddButton onClick={() => mutate((next) => next.about.push(""))}>Add paragraph</AddButton>}>
              <div className="space-y-4">
                {form.about.map((paragraph, index) => (
                  <div key={index} className="rounded-lg border border-white/10 p-4">
                    <Field label={`Paragraph ${index + 1}`} type="textarea" rows={5} value={paragraph} onChange={(value) => mutate((next) => { next.about[index] = value; })} />
                    <div className="mt-2"><RemoveButton onClick={() => mutate((next) => next.about.splice(index, 1))} /></div>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "Skills" && (
            <Panel title="Skill categories" action={<AddButton onClick={() => mutate((next) => next.skillCategories.push({ category: "New Category", skills: [] }))}>Add category</AddButton>}>
              <div className="grid lg:grid-cols-2 gap-4">
                {form.skillCategories.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="rounded-lg border border-white/10 p-4 space-y-3">
                    <div className="flex items-end gap-3">
                      <div className="flex-1"><Field label="Category" value={category.category} onChange={(value) => mutate((next) => { next.skillCategories[categoryIndex].category = value; })} /></div>
                      <RemoveButton onClick={() => mutate((next) => next.skillCategories.splice(categoryIndex, 1))} />
                    </div>
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="grid grid-cols-[1fr_auto_auto] gap-2 items-center">
                        <input value={skill.name} onChange={(event) => mutate((next) => { next.skillCategories[categoryIndex].skills[skillIndex].name = event.target.value; })} className={inputClass} placeholder="Skill name" />
                        <select value={skill.level} onChange={(event) => mutate((next) => { next.skillCategories[categoryIndex].skills[skillIndex].level = event.target.value; })} className={`${inputClass} w-32`}>
                          <option>Strong</option><option>Intermediate</option><option>Familiar</option>
                        </select>
                        <button type="button" onClick={() => mutate((next) => next.skillCategories[categoryIndex].skills.splice(skillIndex, 1))} className="p-2 text-slate-500 hover:text-red-400"><Trash2 size={15} /></button>
                      </div>
                    ))}
                    <AddButton onClick={() => mutate((next) => next.skillCategories[categoryIndex].skills.push({ name: "", level: "Familiar" }))}>Add skill</AddButton>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "Projects" && (
            <Panel title="Projects" description="Use direct image URLs for project screenshots." action={<AddButton onClick={() => mutate((next) => next.projects.others.push({ name: "", tagline: "", image: "", tech: [], features: [], github: "", demo: "", architecture: [] }))}>Add project</AddButton>}>
              <div className="space-y-5">
                <ProjectFields featured project={form.projects.featured} onChange={(project) => mutate((next) => { next.projects.featured = project; })} />
                {form.projects.others.map((project, index) => (
                  <ProjectFields key={index} project={project} onChange={(value) => mutate((next) => { next.projects.others[index] = value; })} onRemove={() => mutate((next) => next.projects.others.splice(index, 1))} />
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "Education" && (
            <Panel title="Education entries" action={<AddButton onClick={() => addListItem("educationEntries", { degree: "", institution: "", period: "" })}>Add education</AddButton>}>
              <div className="space-y-4">
                {form.educationEntries.map((item, index) => (
                  <div key={index} className="rounded-lg border border-white/10 p-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <Field label="Degree / class" value={item.degree} onChange={(value) => updateListItem("educationEntries", index, "degree", value)} />
                      <Field label="Institution / score" value={item.institution} onChange={(value) => updateListItem("educationEntries", index, "institution", value)} />
                      <Field label="Period" value={item.period} onChange={(value) => updateListItem("educationEntries", index, "period", value)} />
                    </div>
                    <div className="mt-3"><RemoveButton onClick={() => removeListItem("educationEntries", index)} /></div>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "Certificates" && (
            <Panel title="Certifications" description="Image can be a public path like /certs/file.jpg or a full URL." action={<AddButton onClick={() => addListItem("certifications", { title: "", issuer: "", date: "", image: "", credentialUrl: "" })}>Add certificate</AddButton>}>
              <div className="grid lg:grid-cols-2 gap-4">
                {form.certifications.map((item, index) => (
                  <div key={index} className="rounded-lg border border-white/10 p-4 space-y-3">
                    <Field label="Title" value={item.title} onChange={(value) => updateListItem("certifications", index, "title", value)} />
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Issuer" value={item.issuer} onChange={(value) => updateListItem("certifications", index, "issuer", value)} />
                      <Field label="Date" value={item.date} onChange={(value) => updateListItem("certifications", index, "date", value)} />
                    </div>
                    <Field label="Image URL" value={item.image} onChange={(value) => updateListItem("certifications", index, "image", value)} />
                    <Field label="Credential URL" value={item.credentialUrl} onChange={(value) => updateListItem("certifications", index, "credentialUrl", value)} />
                    <RemoveButton onClick={() => removeListItem("certifications", index)} />
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "Journey" && (
            <Panel title="Learning journey" action={<AddButton onClick={() => addListItem("journey", { period: "", title: "", description: "" })}>Add milestone</AddButton>}>
              <div className="space-y-4">
                {form.journey.map((item, index) => (
                  <div key={index} className="rounded-lg border border-white/10 p-4 space-y-3">
                    <div className="grid md:grid-cols-[180px_1fr] gap-3">
                      <Field label="Period" value={item.period} onChange={(value) => updateListItem("journey", index, "period", value)} />
                      <Field label="Title" value={item.title} onChange={(value) => updateListItem("journey", index, "title", value)} />
                    </div>
                    <Field label="Description" type="textarea" value={item.description} onChange={(value) => updateListItem("journey", index, "description", value)} />
                    <RemoveButton onClick={() => removeListItem("journey", index)} />
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {activeTab === "Services" && (
            <Panel title="Services" action={<AddButton onClick={() => addListItem("services", { title: "", description: "" })}>Add service</AddButton>}>
              <div className="grid lg:grid-cols-2 gap-4">
                {form.services.map((item, index) => (
                  <div key={index} className="rounded-lg border border-white/10 p-4 space-y-3">
                    <Field label="Title" value={item.title} onChange={(value) => updateListItem("services", index, "title", value)} />
                    <Field label="Description" type="textarea" value={item.description} onChange={(value) => updateListItem("services", index, "description", value)} />
                    <RemoveButton onClick={() => removeListItem("services", index)} />
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>

        <div className="sticky bottom-4 mt-6 flex justify-end pointer-events-none">
          <button onClick={savePortfolio} disabled={saving} className="pointer-events-auto inline-flex items-center gap-2 px-5 py-3 rounded-md bg-emerald-500 text-base-950 text-sm font-semibold shadow-glow hover:bg-emerald-400 disabled:opacity-60">
            {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />} {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioEditor;

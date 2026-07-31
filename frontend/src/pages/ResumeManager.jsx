import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers3,
  Loader2,
  LogOut,
  RefreshCw,
  Upload,
  WandSparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "../utils/api";
import { useAdminAuth } from "../context/AdminAuthContext";
import { usePortfolio } from "../context/PortfolioContext";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const formatSize = (bytes) => {
  if (!bytes) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const ResumeManager = () => {
  const { admin, logout } = useAdminAuth();
  const { refreshPortfolio } = usePortfolio();
  const navigate = useNavigate();
  const [metadata, setMetadata] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [inputKey, setInputKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const loadMetadata = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get("/portfolio/resume/meta");
      setMetadata(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not load resume details");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMetadata();
  }, [loadMetadata]);

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      event.target.value = "";
      return toast.error("Please select a PDF file");
    }
    if (file.size > MAX_FILE_SIZE) {
      event.target.value = "";
      return toast.error("Resume must be smaller than 5 MB");
    }

    setSelectedFile(file);
  };

  const uploadResume = async () => {
    if (!selectedFile) return toast.error("Select a PDF resume first");

    setUploading(true);
    try {
      const response = await api.put("/portfolio/resume", selectedFile, {
        headers: {
          "Content-Type": "application/pdf",
          "X-Resume-Filename": encodeURIComponent(selectedFile.name),
        },
      });
      setMetadata(response.data.data);
      setSelectedFile(null);
      setInputKey((key) => key + 1);
      await refreshPortfolio();
      toast.success("Resume replaced successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not upload resume");
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-base-950 px-4 md:px-8 py-6 md:py-8">
      <Toaster position="top-right" toastOptions={{ style: { background: "#111716", color: "#e2e8f0" } }} />
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <p className="section-label">admin --resume-manager</p>
            <h1 className="font-display font-bold text-2xl text-slate-100 mt-1">Resume Manager</h1>
            <p className="text-xs text-slate-500 mt-1">Upload or replace the live portfolio resume · {admin?.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/admin/dashboard" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><ArrowLeft size={16} /> Dashboard</Link>
            <Link to="/admin/editor" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><Layers3 size={16} /> Portfolio Editor</Link>
            <Link to="/admin/animations" className="inline-flex items-center gap-2 px-3 py-2 rounded-md glass text-sm text-slate-300 hover:text-emerald-400"><WandSparkles size={16} /> Animations</Link>
            <button type="button" onClick={handleLogout} className="p-2 rounded-md glass text-slate-400 hover:text-red-400" aria-label="Sign out"><LogOut size={17} /></button>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-5 items-start">
          <section className="glass rounded-xl p-5 md:p-6">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display font-semibold text-lg text-slate-100">Current Resume</h2>
                <p className="text-xs text-slate-500 mt-1">The PDF visitors receive from every Resume button.</p>
              </div>
              <button type="button" onClick={loadMetadata} disabled={loading || uploading} className="p-2 rounded-md text-slate-400 hover:text-emerald-400 disabled:opacity-50" aria-label="Reload resume details">
                <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              </button>
            </div>

            {loading ? (
              <div className="min-h-48 grid place-items-center text-emerald-400"><Loader2 className="animate-spin" size={28} /></div>
            ) : metadata?.exists ? (
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.06] p-5">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400"><FileText size={24} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold"><CheckCircle2 size={15} /> Live on portfolio</div>
                    <p className="text-slate-100 font-semibold mt-2 break-all">{metadata.filename}</p>
                    <p className="text-xs text-slate-500 mt-1">{formatSize(metadata.size)} · Updated {new Date(metadata.updatedAt).toLocaleString("en-IN")}</p>
                  </div>
                </div>
                <a href={metadata.url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md glass text-sm font-semibold text-slate-200 hover:text-emerald-400">
                  <ExternalLink size={16} /> Preview Current Resume
                </a>
              </div>
            ) : (
              <div className="min-h-48 rounded-xl border border-dashed border-white/10 grid place-items-center p-6 text-center">
                <div>
                  <FileText size={30} className="mx-auto text-slate-600" />
                  <p className="text-slate-300 font-semibold mt-3">No admin-uploaded resume yet</p>
                  <p className="text-xs text-slate-500 mt-1">The bundled fallback resume remains unchanged until your first upload.</p>
                </div>
              </div>
            )}
          </section>

          <section className="glass rounded-xl p-5 md:p-6">
            <h2 className="font-display font-semibold text-lg text-slate-100">{metadata?.exists ? "Replace Resume" : "Upload Resume"}</h2>
            <p className="text-xs text-slate-500 mt-1 mb-6">PDF only, maximum 5 MB. Uploading a new file safely replaces the old one.</p>

            <label className="block rounded-xl border-2 border-dashed border-white/10 hover:border-emerald-400/40 bg-white/[0.02] p-8 text-center cursor-pointer transition-colors">
              <input key={inputKey} type="file" accept="application/pdf,.pdf" onChange={handleFile} disabled={uploading} className="sr-only" />
              <Upload size={30} className="mx-auto text-emerald-400" />
              <p className="text-sm font-semibold text-slate-200 mt-3">Choose PDF from your device</p>
              <p className="text-xs text-slate-500 mt-1">Phone and computer uploads are supported</p>
            </label>

            {selectedFile && (
              <div className="mt-4 rounded-lg border border-white/10 p-4 flex items-center gap-3">
                <FileText size={20} className="text-emerald-400 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-200 truncate">{selectedFile.name}</p>
                  <p className="text-xs text-slate-500">{formatSize(selectedFile.size)}</p>
                </div>
                <button type="button" onClick={() => { setSelectedFile(null); setInputKey((key) => key + 1); }} disabled={uploading} className="text-xs text-slate-500 hover:text-red-400">Remove</button>
              </div>
            )}

            <button type="button" onClick={uploadResume} disabled={!selectedFile || uploading} className="mt-5 inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-md bg-emerald-500 text-base-950 text-sm font-semibold hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed">
              {uploading ? <Loader2 size={17} className="animate-spin" /> : <Upload size={17} />}
              {uploading ? "Replacing Resume..." : metadata?.exists ? "Replace Live Resume" : "Upload Live Resume"}
            </button>

            <p className="text-xs text-slate-500 leading-relaxed mt-4">After upload, the Navbar and Hero Resume buttons automatically use this PDF. No source-code edit or manual redeploy is needed.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumeManager;

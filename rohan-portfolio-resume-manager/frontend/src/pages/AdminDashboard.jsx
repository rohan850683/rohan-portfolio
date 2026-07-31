import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FilePenLine, FileText, LogOut, WandSparkles } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import api from "../utils/api";
import { useAdminAuth } from "../context/AdminAuthContext";
import StatsCards from "../components/admin/StatsCards";
import EnquiryTable from "../components/admin/EnquiryTable";
import Modal from "../components/ui/Modal";

const AdminDashboard = () => {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState(null);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/contact", { params: { search: search || undefined, status: filter } });
      setContacts(res.data.data);
    } catch (err) {
      toast.error("Failed to load enquiries");
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.get("/admin/stats");
      setStats(res.data.data);
    } catch {
      // stats are non-critical; fail silently
    }
  }, []);

  useEffect(() => {
    const debounce = setTimeout(fetchContacts, 300);
    return () => clearTimeout(debounce);
  }, [fetchContacts]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/contact/${id}`, { status });
      setContacts((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)));
      toast.success("Status updated");
      fetchStats();
    } catch {
      toast.error("Could not update status");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/contact/${id}`);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      toast.success("Enquiry deleted");
      fetchStats();
    } catch {
      toast.error("Could not delete enquiry");
    }
  };

  const handleView = (contact) => {
    setViewing(contact);
    if (contact.status === "unread") handleStatusChange(contact._id, "read");
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-base-950 px-5 md:px-8 py-8">
      <Toaster position="top-right" toastOptions={{ style: { background: "#111716", color: "#e2e8f0" } }} />
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="section-label">admin --dashboard</p>
            <h1 className="font-display font-bold text-2xl text-slate-100 mt-1">Welcome, {admin?.name || "Admin"}</h1>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Link
              to="/admin/resume"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass text-slate-300 text-sm font-semibold hover:text-emerald-400 transition-colors"
            >
              <FileText size={16} /> Resume Manager
            </Link>
            <Link
              to="/admin/animations"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass text-slate-300 text-sm font-semibold hover:text-emerald-400 transition-colors"
            >
              <WandSparkles size={16} /> Animation Settings
            </Link>
            <Link
              to="/admin/editor"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-emerald-500 text-base-950 text-sm font-semibold hover:bg-emerald-400 transition-colors"
            >
              <FilePenLine size={16} /> Portfolio Editor
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass text-sm text-slate-300 hover:text-red-400 transition-colors"
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>

        <div className="mb-8">
          <StatsCards stats={stats} />
        </div>

        {loading ? (
          <div className="glass rounded-xl p-10 text-center text-slate-500 font-mono text-sm">loading enquiries...</div>
        ) : (
          <EnquiryTable
            contacts={contacts}
            search={search}
            onSearch={setSearch}
            filter={filter}
            onFilter={setFilter}
            onView={handleView}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        )}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.subject || "Enquiry"}>
        {viewing && (
          <div className="space-y-3 text-sm">
            <p><span className="text-slate-500 font-mono text-xs">from:</span> <span className="text-slate-200">{viewing.fullName}</span></p>
            <p><span className="text-slate-500 font-mono text-xs">email:</span> <span className="text-slate-200">{viewing.email}</span></p>
            {viewing.phone && <p><span className="text-slate-500 font-mono text-xs">phone:</span> <span className="text-slate-200">{viewing.phone}</span></p>}
            <p><span className="text-slate-500 font-mono text-xs">preferred:</span> <span className="text-slate-200">{viewing.preferredContact}</span></p>
            <p><span className="text-slate-500 font-mono text-xs">received:</span> <span className="text-slate-200">{new Date(viewing.createdAt).toLocaleString()}</span></p>
            <div className="pt-2 border-t border-white/5">
              <p className="text-slate-400 whitespace-pre-wrap">{viewing.message}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminDashboard;

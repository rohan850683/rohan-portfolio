import { useState } from "react";
import { Search, Trash2, Eye, Mail, Phone } from "lucide-react";
import Modal from "../ui/Modal";

const statusColor = {
  unread: "bg-amber-500/15 text-amber-400",
  read: "bg-cyan-500/15 text-cyan-400",
  responded: "bg-emerald-500/15 text-emerald-400",
  archived: "bg-slate-500/15 text-slate-400",
};

const EnquiryTable = ({ contacts, onSearch, search, filter, onFilter, onView, onStatusChange, onDelete }) => {
  const [confirmId, setConfirmId] = useState(null);

  const handleDeleteConfirmed = () => {
    onDelete(confirmId);
    setConfirmId(null);
  };

  return (
    <div className="glass rounded-xl overflow-hidden">
      <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search name, email, subject..."
            className="w-full pl-9 pr-3 py-2 rounded-md bg-white/[0.03] border border-white/10 text-sm text-slate-200 focus:outline-none focus:border-emerald-400/60"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => onFilter(e.target.value)}
          className="px-3 py-2 rounded-md bg-white/[0.03] border border-white/10 text-sm text-slate-200 focus:outline-none focus:border-emerald-400/60"
        >
          <option value="all">All statuses</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
          <option value="responded">Responded</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs font-mono text-slate-500 border-b border-white/5">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3 hidden md:table-cell">Subject</th>
              <th className="px-4 py-3 hidden lg:table-cell">Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500 font-mono text-xs">
                  no enquiries match this view
                </td>
              </tr>
            )}
            {contacts.map((c) => (
              <tr key={c._id} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-4 py-3">
                  <p className="text-slate-200">{c.fullName}</p>
                  <p className="text-xs text-slate-500">{c.email}</p>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-slate-400 max-w-xs truncate">{c.subject}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-slate-500 text-xs font-mono">
                  {new Date(c.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={c.status}
                    onChange={(e) => onStatusChange(c._id, e.target.value)}
                    className={`text-xs font-mono px-2 py-1 rounded-md border-0 ${statusColor[c.status]}`}
                  >
                    <option value="unread">unread</option>
                    <option value="read">read</option>
                    <option value="responded">responded</option>
                    <option value="archived">archived</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => onView(c)} aria-label="View details" className="p-1.5 rounded-md text-slate-400 hover:text-emerald-400 hover:bg-white/5">
                      <Eye size={15} />
                    </button>
                    <a href={`mailto:${c.email}`} aria-label="Email" className="p-1.5 rounded-md text-slate-400 hover:text-emerald-400 hover:bg-white/5">
                      <Mail size={15} />
                    </a>
                    {c.phone && (
                      <a href={`tel:${c.phone}`} aria-label="Call" className="p-1.5 rounded-md text-slate-400 hover:text-emerald-400 hover:bg-white/5">
                        <Phone size={15} />
                      </a>
                    )}
                    <button onClick={() => setConfirmId(c._id)} aria-label="Delete" className="p-1.5 rounded-md text-slate-400 hover:text-red-400 hover:bg-white/5">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!confirmId} onClose={() => setConfirmId(null)} title="Delete enquiry?">
        <p className="text-sm text-slate-400">
          This will permanently delete this enquiry. This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={() => setConfirmId(null)} className="px-4 py-2 rounded-md text-sm text-slate-300 hover:bg-white/5">
            Cancel
          </button>
          <button onClick={handleDeleteConfirmed} className="px-4 py-2 rounded-md text-sm bg-red-500 text-white font-semibold hover:bg-red-400">
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default EnquiryTable;

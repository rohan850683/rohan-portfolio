import { Inbox, MailOpen, CalendarDays, MessageSquare } from "lucide-react";

const StatsCards = ({ stats }) => {
  const cards = [
    { label: "Total Enquiries", value: stats?.total ?? 0, icon: Inbox },
    { label: "Unread", value: stats?.unread ?? 0, icon: MailOpen },
    { label: "This Week", value: stats?.thisWeek ?? 0, icon: CalendarDays },
    { label: "Responded", value: stats?.byStatus?.responded ?? 0, icon: MessageSquare },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(({ label, value, icon: Icon }) => (
        <div key={label} className="glass rounded-xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono text-slate-500 uppercase">{label}</p>
            <Icon size={16} className="text-emerald-400" />
          </div>
          <p className="font-display text-3xl font-bold text-slate-100 mt-2">{value}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;

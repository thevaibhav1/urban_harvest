const StatsCard = ({ title, value }) => (
  <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6">
    <p className="text-slate-400">{title}</p>
    <p className="text-4xl font-bold mt-3">{value}</p>
  </div>
);

export default StatsCard;

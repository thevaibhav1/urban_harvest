import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-64 bg-slate-900 border-r border-slate-700 flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-3xl font-bold text-emerald-500">🌾 Urban Harvest</h1>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <NavLink to="/" className="block px-4 py-3 rounded-2xl hover:bg-slate-800 text-slate-300">
          Dashboard
        </NavLink>
        <NavLink to="/products" className="block px-4 py-3 rounded-2xl hover:bg-slate-800 text-slate-300">
          Products
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;

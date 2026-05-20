import { useSelector } from "react-redux";
import { FiEdit3, FiLogOut } from "react-icons/fi";

const UserProfile = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 sticky top-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center text-5xl mb-4">
          👨‍💼
        </div>

        <h3 className="text-2xl font-semibold">
          {user?.name || "Vaibhav Sharma"}
        </h3>
        <p className="text-slate-400">
          {user?.email || "admin@urbanharvest.com"}
        </p>
        <p className="text-emerald-500 text-sm mt-1 font-medium">
          {user?.role || "Administrator"}
        </p>

        <div className="w-full h-px bg-slate-700 my-6"></div>

        <div className="space-y-4 w-full">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Total Sales</span>
            <span className="font-medium">₹2,84,590</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">This Month</span>
            <span className="font-medium text-emerald-500">+18.4%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Avg. Order Value</span>
            <span className="font-medium">₹1,245</span>
          </div>
        </div>

        <div className="flex gap-3 mt-8 w-full">
          <button className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 py-3 rounded-2xl transition">
            <FiEdit3 /> Edit Profile
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 py-3 rounded-2xl transition">
            <FiLogOut /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

import { useSelector } from "react-redux";
import { FiShoppingBag, FiDollarSign, FiUsers, FiTruck } from "react-icons/fi";
import StatsCard from "../components/dashboard/StatsCard";
import RecentOrders from "../components/dashboard/RecentOrders";
import UserProfile from "../components/dashboard/UserProfile";

const Dashboard = () => {
  const { stats } = useSelector((state) => state.dashboard);

  const statCards = [
    {
      title: "Total Orders",
      value: stats.totalOrders.toLocaleString(),
      icon: <FiShoppingBag />,
      color: "#3b82f6",
      trend: "+12%",
    },
    {
      title: "Revenue",
      value: `₹${stats.revenue.toLocaleString()}`,
      icon: <FiDollarSign />,
      color: "#10b981",
      trend: "+8%",
    },
    {
      title: "Active Users",
      value: stats.activeUsers.toLocaleString(),
      icon: <FiUsers />,
      color: "#f59e0b",
      trend: "+15%",
    },
    {
      title: "Pending Deliveries",
      value: stats.pendingDeliveries,
      icon: <FiTruck />,
      color: "#ef4444",
      trend: "-5%",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-slate-400">Welcome back, Vaibhav 👋</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, i) => (
          <StatsCard key={i} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders Table - Takes 2 columns */}
        <div className="lg:col-span-2">
          <RecentOrders />
        </div>

        {/* User Profile Section */}
        <div>
          <UserProfile />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

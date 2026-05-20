import { useSelector } from "react-redux";

const RecentOrders = () => {
  const { recentOrders } = useSelector((state) => state.dashboard);

  const getStatusClass = (status) => {
    if (status === "delivered") return "bg-emerald-500 text-white";
    if (status === "pending") return "bg-amber-500 text-white";
    if (status === "processing") return "bg-blue-500 text-white";
    return "bg-slate-500 text-white";
  };

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6">
      <h2 className="text-xl font-semibold mb-6">Recent Orders</h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-full">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 text-sm">
              <th className="text-left pb-4 font-medium">Order ID</th>
              <th className="text-left pb-4 font-medium">Customer</th>
              <th className="text-left pb-4 font-medium">Items</th>
              <th className="text-right pb-4 font-medium">Amount</th>
              <th className="text-center pb-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-800/50">
                <td className="py-4 font-medium">{order.id}</td>
                <td className="py-4">{order.customer}</td>
                <td className="py-4 text-slate-400 text-sm">{order.items}</td>
                <td className="py-4 text-right font-semibold">
                  ₹{order.amount}
                </td>
                <td className="py-4 text-center">
                  <span
                    className={`inline-block px-4 py-1 rounded-full text-xs font-medium ${getStatusClass(order.status)}`}
                  >
                    {order.status.charAt(0).toUpperCase() +
                      order.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;

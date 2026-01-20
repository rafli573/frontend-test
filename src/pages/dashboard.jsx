import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { users, items, transactions } from "../data/dummy";

export default function Dashboard() {
  // Hitung statistik
  const today = new Date().toISOString().split("T")[0];

  const todayTransactions = transactions.filter((t) => t.date === today && t.status === "Paid").length;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthRevenue = transactions
    .filter((t) => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear && t.status === "Paid";
    })
    .reduce((sum, t) => sum + t.total, 0);

  const totalUsers = users.filter((u) => u.status === "Active").length;
  const totalItems = items.filter((i) => i.status === "Active").length;

  const formatRupiah = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const stats = [
    {
      title: "Transaksi Hari Ini",
      value: todayTransactions,
      icon: ShoppingCart,
      color: "bg-blue-500",
    },
    {
      title: "Omzet Bulan Ini",
      value: formatRupiah(monthRevenue),
      icon: DollarSign,
      color: "bg-green-500",
    },
    {
      title: "Total User Aktif",
      value: totalUsers,
      icon: Users,
      color: "bg-purple-500",
    },
    {
      title: "Total Item Aktif",
      value: totalItems,
      icon: Package,
      color: "bg-orange-500",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Selamat datang di dashboard admin</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                <div className={`${stat.color} p-2 rounded-lg`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Transaksi Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.slice(0, 5).map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div>
                  <p className="font-medium text-gray-900">{transaction.transactionNo}</p>
                  <p className="text-sm text-gray-600">{transaction.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{formatRupiah(transaction.total)}</p>
                  <p className="text-sm text-gray-600">{transaction.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

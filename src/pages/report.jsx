import { useState } from "react";
import { Download } from "lucide-react";
import { transactions as initialTransactions } from "../data/dummy";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

export default function Report() {
  const [transactions] = useState(initialTransactions);
  const [filterStatus, setFilterStatus] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const formatRupiah = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case "Paid":
        return "success";
      case "Unpaid":
        return "warning";
      case "Cancel":
        return "danger";
      default:
        return "default";
    }
  };

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    const matchStatus = filterStatus === "All" || transaction.status === filterStatus;
    const matchDateFrom = !dateFrom || transaction.date >= dateFrom;
    const matchDateTo = !dateTo || transaction.date <= dateTo;

    return matchStatus && matchDateFrom && matchDateTo;
  });

  // Calculate summary
  const totalTransactions = filteredTransactions.length;
  const totalRevenue = filteredTransactions.filter((t) => t.status === "Paid").reduce((sum, t) => sum + t.total, 0);

  // Export to CSV
  const handleExportCSV = () => {
    const headers = ["No Transaksi", "Tanggal", "Customer", "Total", "Status"];
    const csvData = filteredTransactions.map((t) => [t.transactionNo, t.date, t.customer, t.total, t.status]);

    const csvContent = [headers.join(","), ...csvData.map((row) => row.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute("download", `report_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Report Transaksi</h1>
        <p className="text-gray-600">Laporan transaksi penjualan</p>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Dari Tanggal</label>
            <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Sampai Tanggal</label>
            <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Status</label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="All">Semua Status</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Cancel">Cancel</option>
            </select>
          </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t">
          <Button
            variant="outline"
            onClick={() => {
              setDateFrom("");
              setDateTo("");
              setFilterStatus("All");
            }}
          >
            Reset Filter
          </Button>

          <Button onClick={handleExportCSV}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Transaksi</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">{totalTransactions}</p>
            <p className="text-sm text-gray-600 mt-2">Transaksi dalam periode yang dipilih</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Omzet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">{formatRupiah(totalRevenue)}</p>
            <p className="text-sm text-gray-600 mt-2">Dari transaksi dengan status Paid</p>
          </CardContent>
        </Card>
      </div>

      {/* Report Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold">Detail Transaksi</h2>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No Transaksi</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  Tidak ada data untuk ditampilkan
                </TableCell>
              </TableRow>
            ) : (
              filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.transactionNo}</TableCell>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell>{transaction.customer}</TableCell>
                  <TableCell>{formatRupiah(transaction.total)}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(transaction.status)}>{transaction.status}</Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

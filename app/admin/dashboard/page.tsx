'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LogOut, 
  Plus, 
  Trash2, 
  Edit2,
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar
} from 'lucide-react';
import { storage, type Sheep, type Transaction, type Expense } from '@/lib/storage';
import { formatPrice } from '@/lib/utils';

export default function FinanceDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  // Data
  const [sheep, setSheep] = useState<Sheep[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  
  // Expense form
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  
  // Date filter
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (!storage.checkAdminAuth()) {
      router.push('/admin');
      return;
    }
    
    loadData();
  }, [router]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [sheepData, expensesData] = await Promise.all([
        storage.getSheep(),
        storage.getExpenses(startDate || undefined, endDate || undefined)
      ]);
      
      setSheep(sheepData);
      setExpenses(expensesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    storage.setAdminAuth(false);
    router.push('/admin');
  };

  // Calculate financial metrics
  const calculateMetrics = () => {
    // Pendapatan dari domba terjual/lunas
    const revenue = sheep
      .filter(s => s.status === 'Terjual' || s.status === 'Sudah Kirim')
      .reduce((sum, s) => sum + s.price, 0);
    
    // Modal domba
    const sheepCost = sheep.reduce((sum, s) => sum + (s.cost_price || 0), 0);
    
    // Total pengeluaran operasional
    const operationalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    
    // Total biaya = modal domba + operasional
    const totalExpenses = sheepCost + operationalExpenses;
    
    // Laba kotor = pendapatan - total biaya
    const grossProfit = revenue - totalExpenses;
    
    // Domba masih tersedia (inventory value)
    const inventoryValue = sheep
      .filter(s => s.status === 'Tersedia')
      .reduce((sum, s) => sum + (s.cost_price || 0), 0);
    
    return {
      revenue,
      sheepCost,
      operationalExpenses,
      totalExpenses,
      grossProfit,
      inventoryValue
    };
  };

  const metrics = calculateMetrics();

  // Export to Excel (CSV format)
  const exportToExcel = () => {
    const rows = [];
    
    // Header
    rows.push(['Laporan Keuangan Meeva Jaya Qurban']);
    rows.push(['Tanggal Export:', new Date().toLocaleDateString('id-ID')]);
    rows.push([]);
    
    // Summary
    rows.push(['RINGKASAN KEUANGAN']);
    rows.push(['Pendapatan (Penjualan)', metrics.revenue]);
    rows.push(['Modal Domba', metrics.sheepCost]);
    rows.push(['Pengeluaran Operasional', metrics.operationalExpenses]);
    rows.push(['Total Biaya', metrics.totalExpenses]);
    rows.push(['Laba Kotor', metrics.grossProfit]);
    rows.push(['Nilai Inventory', metrics.inventoryValue]);
    rows.push([]);
    
    // Sheep data
    rows.push(['DATA DOMBA']);
    rows.push(['Nama', 'Jenis', 'Berat (kg)', 'Harga Jual', 'Harga Modal', 'Status']);
    sheep.forEach(s => {
      rows.push([s.name, s.breed, s.weight, s.price, s.cost_price || 0, s.status]);
    });
    rows.push([]);
    
    // Expenses data
    rows.push(['PENGELUARAN OPERASIONAL']);
    rows.push(['Tanggal', 'Kategori', 'Deskripsi', 'Jumlah', 'Catatan']);
    expenses.forEach(e => {
      rows.push([e.date, e.category, e.description, e.amount, e.notes || '']);
    });
    
    // Convert to CSV
    const csv = rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    
    // Download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `laporan-keuangan-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  // Expense handlers
  const handleSaveExpense = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const expenseData = {
      date: formData.get('date') as string,
      category: formData.get('category') as string,
      description: formData.get('description') as string,
      amount: Number(formData.get('amount')),
      notes: formData.get('notes') as string || undefined,
    };

    try {
      if (editingExpense) {
        await storage.updateExpense(editingExpense.id, expenseData);
        alert('Pengeluaran berhasil diupdate! ✅');
      } else {
        await storage.addExpense(expenseData);
        alert('Pengeluaran berhasil ditambahkan! ✅');
      }
      
      setShowExpenseForm(false);
      setEditingExpense(null);
      loadData();
    } catch (error) {
      console.error('Error saving expense:', error);
      alert('Error menyimpan pengeluaran. Check console.');
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (confirm('Yakin ingin menghapus pengeluaran ini?')) {
      try {
        const success = await storage.deleteExpense(id);
        if (success) {
          alert('Pengeluaran berhasil dihapus!');
          loadData();
        }
      } catch (error) {
        console.error('Error deleting expense:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Dashboard Pembukuan</h1>
              <p className="text-sm text-gray-600">Meeva Jaya Qurban - Laporan Keuangan</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => router.push('/')}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
              >
                ← Ke Homepage
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Financial Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-semibold">Pendapatan</h3>
              <TrendingUp className="text-green-500" size={24} />
            </div>
            <p className="text-3xl font-bold text-green-600">{formatPrice(metrics.revenue)}</p>
            <p className="text-xs text-gray-500 mt-2">Dari penjualan domba</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-semibold">Total Biaya</h3>
              <TrendingDown className="text-red-500" size={24} />
            </div>
            <p className="text-3xl font-bold text-red-600">{formatPrice(metrics.totalExpenses)}</p>
            <p className="text-xs text-gray-500 mt-2">Modal + Operasional</p>
          </div>

          <div className={`bg-white rounded-xl shadow-lg p-6 ${metrics.grossProfit >= 0 ? 'border-l-4 border-green-500' : 'border-l-4 border-red-500'}`}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 font-semibold">Laba Kotor</h3>
              <DollarSign className={metrics.grossProfit >= 0 ? 'text-green-500' : 'text-red-500'} size={24} />
            </div>
            <p className={`text-3xl font-bold ${metrics.grossProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatPrice(metrics.grossProfit)}
            </p>
            <p className="text-xs text-gray-500 mt-2">Pendapatan - Biaya</p>
          </div>
        </div>

        {/* Detail Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <p className="text-sm text-blue-600 font-semibold">Modal Domba</p>
            <p className="text-2xl font-bold text-blue-800">{formatPrice(metrics.sheepCost)}</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
            <p className="text-sm text-orange-600 font-semibold">Pengeluaran Operasional</p>
            <p className="text-2xl font-bold text-orange-800">{formatPrice(metrics.operationalExpenses)}</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <p className="text-sm text-purple-600 font-semibold">Nilai Inventory</p>
            <p className="text-2xl font-bold text-purple-800">{formatPrice(metrics.inventoryValue)}</p>
          </div>
        </div>

        {/* Export Button */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">Export Laporan</h2>
              <p className="text-gray-600 text-sm">Download laporan lengkap ke Excel (CSV format)</p>
            </div>
            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold"
            >
              <Download size={20} />
              Export ke Excel
            </button>
          </div>
        </div>

        {/* Expenses Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Pengeluaran Operasional</h2>
            <button
              onClick={() => {
                setEditingExpense(null);
                setShowExpenseForm(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-gray-800 rounded-lg hover:bg-primary-dark transition font-semibold"
            >
              <Plus size={20} />
              Tambah Pengeluaran
            </button>
          </div>

          {/* Date Filter */}
          <div className="mb-6 flex gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dari Tanggal
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sampai Tanggal
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <button
              onClick={loadData}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Filter
            </button>
            {(startDate || endDate) && (
              <button
                onClick={() => {
                  setStartDate('');
                  setEndDate('');
                  setTimeout(loadData, 100);
                }}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
              >
                Reset
              </button>
            )}
          </div>

          {/* Expense Form */}
          {showExpenseForm && (
            <div className="mb-6 bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-bold mb-4">
                {editingExpense ? 'Edit Pengeluaran' : 'Tambah Pengeluaran Baru'}
              </h3>
              <form onSubmit={handleSaveExpense} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tanggal *
                    </label>
                    <input
                      type="date"
                      name="date"
                      defaultValue={editingExpense?.date || new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Kategori *
                    </label>
                    <select
                      name="category"
                      defaultValue={editingExpense?.category}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      required
                    >
                      <option value="Upah Pekerja">Upah Pekerja</option>
                      <option value="Pembelian Barang">Pembelian Barang</option>
                      <option value="Transport">Transport</option>
                      <option value="Pakan">Pakan</option>
                      <option value="Obat/Vitamin">Obat/Vitamin</option>
                      <option value="Lain-lain">Lain-lain</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deskripsi *
                  </label>
                  <input
                    type="text"
                    name="description"
                    defaultValue={editingExpense?.description}
                    placeholder="Contoh: Upah mandor, Beli pakan, dll"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jumlah (Rp) *
                  </label>
                  <input
                    type="number"
                    name="amount"
                    defaultValue={editingExpense?.amount}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catatan (Opsional)
                  </label>
                  <textarea
                    name="notes"
                    defaultValue={editingExpense?.notes}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowExpenseForm(false);
                      setEditingExpense(null);
                    }}
                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Expenses Table */}
          {expenses.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tanggal</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Kategori</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Deskripsi</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Jumlah</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Catatan</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {expenses.map((expense) => (
                    <tr key={expense.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {new Date(expense.date).toLocaleDateString('id-ID')}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                          {expense.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{expense.description}</td>
                      <td className="px-4 py-3 text-sm text-right font-semibold text-red-600">
                        {formatPrice(expense.amount)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{expense.notes || '-'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => {
                              setEditingExpense(expense);
                              setShowExpenseForm(true);
                            }}
                            className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteExpense(expense.id)}
                            className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-100">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-sm font-bold text-gray-800 text-right">
                      Total Pengeluaran:
                    </td>
                    <td className="px-4 py-3 text-sm font-bold text-right text-red-600">
                      {formatPrice(metrics.operationalExpenses)}
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Belum ada data pengeluaran.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

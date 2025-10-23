'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import type { Transaction } from '@/types';
import ImageUploader from './ImageUploader';
import TransactionList from './TransactionList';
import type { User } from '@supabase/supabase-js';

interface DashboardClientProps {
  user: User;
  initialTransactions: Transaction[];
}

export default function DashboardClient({ user, initialTransactions }: DashboardClientProps) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const handleNewTransaction = (transaction: Transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Finance Tracker
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Çıkış Yap
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              Toplam Harcama
            </h3>
            <p className="text-3xl font-bold text-blue-600">
              {totalAmount.toFixed(2)} ₺
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              İşlem Sayısı
            </h3>
            <p className="text-3xl font-bold text-indigo-600">{transactions.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              Ortalama
            </h3>
            <p className="text-3xl font-bold text-purple-600">
              {transactions.length > 0 ? (totalAmount / transactions.length).toFixed(2) : 0} ₺
            </p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="mb-8">
          <ImageUploader userId={user.id} onSuccess={handleNewTransaction} />
        </div>

        {/* Transactions List */}
        <TransactionList transactions={transactions} />
      </main>
    </div>
  );
}

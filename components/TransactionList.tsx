'use client';

import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import type { Transaction } from '@/types';

interface TransactionListProps {
  transactions: Transaction[];
}

const categoryColors: Record<string, string> = {
  'Gıda & Market': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Ulaşım: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Eğlence & Hobi': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  Sağlık: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  Faturalar: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'Restoran & Cafe': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  Alışveriş: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  Eğitim: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
  Diğer: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
};

export default function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow text-center">
        <p className="text-gray-600 dark:text-gray-400">
          Henüz işlem yok. Yukarıdan bir makbuz yükleyerek başlayın!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
      <div className="p-6 border-b dark:border-gray-700">
        <h2 className="text-xl font-bold">İşlemler</h2>
      </div>

      <div className="divide-y dark:divide-gray-700">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-lg">{transaction.merchant}</h3>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      categoryColors[transaction.category] || categoryColors['Diğer']
                    }`}
                  >
                    {transaction.category}
                  </span>
                </div>

                {transaction.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {transaction.description}
                  </p>
                )}

                <p className="text-sm text-gray-500">
                  {format(new Date(transaction.date), 'dd MMMM yyyy', { locale: tr })}
                </p>
              </div>

              <div className="text-right ml-4">
                <p className="text-2xl font-bold text-red-600">
                  {transaction.amount.toFixed(2)} ₺
                </p>
              </div>
            </div>

            {transaction.image_url && (
              <div className="mt-4">
                <a
                  href={transaction.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Görüntüyü Aç →
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

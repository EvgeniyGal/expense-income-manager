'use client'

import { Transaction } from '@/lib/supabase'
import { format } from 'date-fns'
import { useI18n } from '@/lib/i18n'

interface TransactionListProps {
  transactions: Transaction[]
  onDelete: (id: string) => void
  onEdit: (transaction: Transaction) => void
  loading: boolean
}

const getCategoryKey = (cat: string) => {
  const categoryMap: { [key: string]: string } = {
    'Salary': 'category.salary',
    'Freelance': 'category.freelance',
    'Investment': 'category.investment',
    'Gift': 'category.gift',
    'Food': 'category.food',
    'Transport': 'category.transport',
    'Shopping': 'category.shopping',
    'Bills': 'category.bills',
    'Entertainment': 'category.entertainment',
    'Health': 'category.health',
    'Other': 'category.other',
  }
  return categoryMap[cat] || cat
}

export default function TransactionList({
  transactions,
  onDelete,
  onEdit,
  loading,
}: TransactionListProps) {
  const { t } = useI18n()

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          {t('transactions.title')}
        </h2>
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          Loading...
        </div>
      </div>
    )
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          {t('transactions.title')}
        </h2>
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          {t('transactions.empty')}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        {t('transactions.title')}
      </h2>
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className={`flex items-center justify-between p-4 rounded-lg border-l-4 ${
              transaction.type === 'income'
                ? 'bg-green-50 dark:bg-green-900/20 border-green-500'
                : 'bg-red-50 dark:bg-red-900/20 border-red-500'
            }`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {transaction.description}
                </h3>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    transaction.type === 'income'
                      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  }`}
                >
                  {transaction.type === 'income' ? t('transactions.typeIncome') : t('transactions.typeExpense')}
                </span>
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                  {t(getCategoryKey(transaction.category))}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {format(new Date(transaction.date), 'MMM dd, yyyy')}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`text-lg font-bold ${
                  transaction.type === 'income'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}
                ${transaction.amount.toFixed(2)}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onEdit(transaction)}
                  className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                  title={t('transactions.edit')}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    if (confirm(t('transactions.deleteConfirm'))) {
                      onDelete(transaction.id!)
                    }
                  }}
                  className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                  title={t('transactions.delete')}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

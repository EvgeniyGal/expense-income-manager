'use client'

import { useEffect } from 'react'
import { Transaction } from '@/lib/supabase'
import TransactionForm from './TransactionForm'
import { useI18n } from '@/lib/i18n'

interface EditTransactionModalProps {
  transaction: Transaction | null
  isOpen: boolean
  onClose: () => void
  onSubmit: (transaction: Omit<Transaction, 'id' | 'created_at'>) => void
}

export default function EditTransactionModal({
  transaction,
  isOpen,
  onClose,
  onSubmit,
}: EditTransactionModalProps) {
  const { t } = useI18n()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen || !transaction) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('form.editTransaction')}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="p-6">
          <TransactionForm
            onSubmit={(data) => {
              onSubmit(data)
              // Modal will be closed by parent component on successful update
            }}
            onCancel={onClose}
            initialData={transaction}
            isEditMode={true}
          />
        </div>
      </div>
    </div>
  )
}

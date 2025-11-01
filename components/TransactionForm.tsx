'use client'

import { useState, useEffect } from 'react'
import { Transaction } from '@/lib/supabase'
import { useI18n } from '@/lib/i18n'

interface TransactionFormProps {
  onSubmit: (transaction: Omit<Transaction, 'id' | 'created_at' | 'user_id'>) => void
  onCancel?: () => void
  initialData?: Transaction | null
  isEditMode?: boolean
}

const categories = {
  income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'],
  expense: ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'],
}

export default function TransactionForm({ 
  onSubmit, 
  onCancel,
  initialData,
  isEditMode = false 
}: TransactionFormProps) {
  const { t } = useI18n()
  const [type, setType] = useState<'expense' | 'income'>(initialData?.type || 'expense')
  const [amount, setAmount] = useState(initialData?.amount.toString() || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [category, setCategory] = useState(initialData?.category || '')
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0])

  useEffect(() => {
    if (initialData) {
      setType(initialData.type)
      setAmount(initialData.amount.toString())
      setDescription(initialData.description)
      setCategory(initialData.category)
      setDate(initialData.date)
    }
  }, [initialData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || !description || !category || !date) {
      alert(t('error.fillAllFields'))
      return
    }

    onSubmit({
      type,
      amount: parseFloat(amount),
      description,
      category,
      date,
    })

    // Reset form only if not in edit mode
    if (!isEditMode) {
      setAmount('')
      setDescription('')
      setCategory('')
      setDate(new Date().toISOString().split('T')[0])
      setType('expense')
    }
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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        {isEditMode ? t('form.editTransaction') : t('form.addTransaction')}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t('form.type')}
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => {
                setType('expense')
                setCategory('')
              }}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                type === 'expense'
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {t('form.expense')}
            </button>
            <button
              type="button"
              onClick={() => {
                setType('income')
                setCategory('')
              }}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                type === 'income'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {t('form.income')}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t('form.amount')}
          </label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="0.00"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t('form.description')}
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder={t('form.descriptionPlaceholder')}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t('form.category')}
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            required
          >
            <option value="">{t('form.selectCategory')}</option>
            {categories[type].map((cat) => (
              <option key={cat} value={cat}>
                {t(getCategoryKey(cat))}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t('form.date')}
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            required
          />
        </div>

        <div className="flex gap-2">
          {isEditMode && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              {t('form.cancel')}
            </button>
          )}
          <button
            type="submit"
            className={`${isEditMode && onCancel ? 'flex-1' : 'w-full'} bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors`}
          >
            {isEditMode ? t('form.update') : t('form.submit')}
          </button>
        </div>
      </form>
    </div>
  )
}

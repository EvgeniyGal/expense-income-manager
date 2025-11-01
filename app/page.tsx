'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, Transaction, TransactionSummary } from '@/lib/supabase'
import TransactionForm from '@/components/TransactionForm'
import TransactionList from '@/components/TransactionList'
import SummaryCard from '@/components/SummaryCard'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import EditTransactionModal from '@/components/EditTransactionModal'
import UserProfile from '@/components/UserProfile'
import { useI18n } from '@/lib/i18n'
import { useAuth } from '@/lib/auth'

export default function Home() {
  const { t } = useI18n()
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [summary, setSummary] = useState<TransactionSummary>({
    total_income: 0,
    total_expense: 0,
    balance: 0,
  })
  const [loading, setLoading] = useState(true)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push('/login')
      } else {
        fetchTransactions()
      }
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (user) {
      fetchTransactions()
    }
  }, [user])

  const fetchTransactions = async () => {
    if (!user) return
    
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .order('created_at', { ascending: false })

      if (error) throw error

      if (data) {
        setTransactions(data)
        calculateSummary(data)
      }
    } catch (error: any) {
      console.error('Error fetching transactions:', error)
      if (error.message?.includes('Failed to fetch') || error.message?.includes('your-project-id')) {
        alert(t('error.loadingTransactions'))
      } else {
        alert(`${t('error.loadingTransactions')}: ${error.message || 'Unknown error'}`)
      }
    } finally {
      setLoading(false)
    }
  }

  const calculateSummary = (transactions: Transaction[]) => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    setSummary({
      total_income: income,
      total_expense: expense,
      balance: income - expense,
    })
  }

  const handleAddTransaction = async (transaction: Omit<Transaction, 'id' | 'created_at' | 'user_id'>) => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert([{ ...transaction, user_id: user.id }])
        .select()
        .single()

      if (error) throw error

      if (data) {
        setTransactions([data, ...transactions])
        calculateSummary([data, ...transactions])
      }
    } catch (error: any) {
      console.error('Error adding transaction:', error)
      if (error.message?.includes('Failed to fetch') || error.message?.includes('your-project-id')) {
        alert(t('error.addingTransaction'))
      } else {
        alert(`${t('error.addingTransaction')}: ${error.message || 'Unknown error'}`)
      }
    }
  }

  const handleUpdateTransaction = async (transaction: Omit<Transaction, 'id' | 'created_at'>) => {
    if (!editingTransaction?.id) return

    try {
      const { data, error } = await supabase
        .from('transactions')
        .update(transaction)
        .eq('id', editingTransaction.id)
        .select()
        .single()

      if (error) throw error

      if (data) {
        const updatedTransactions = transactions.map((t) =>
          t.id === editingTransaction.id ? data : t
        )
        setTransactions(updatedTransactions)
        calculateSummary(updatedTransactions)
        setEditingTransaction(null)
        setIsModalOpen(false)
      }
    } catch (error: any) {
      console.error('Error updating transaction:', error)
      if (error.message?.includes('Failed to fetch') || error.message?.includes('your-project-id')) {
        alert(t('error.updatingTransaction'))
      } else {
        alert(`${t('error.updatingTransaction')}: ${error.message || 'Unknown error'}`)
      }
    }
  }

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  const handleDeleteTransaction = async (id: string) => {
    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id)

      if (error) throw error

      const updatedTransactions = transactions.filter((t) => t.id !== id)
      setTransactions(updatedTransactions)
      calculateSummary(updatedTransactions)
    } catch (error: any) {
      console.error('Error deleting transaction:', error)
      alert(t('error.deletingTransaction'))
    }
  }

  if (authLoading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </main>
    )
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {t('app.title')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              {t('app.subtitle')}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <UserProfile />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <SummaryCard
            title={t('summary.totalIncome')}
            amount={summary.total_income}
            type="income"
            loading={loading}
          />
          <SummaryCard
            title={t('summary.totalExpense')}
            amount={summary.total_expense}
            type="expense"
            loading={loading}
          />
          <SummaryCard
            title={t('summary.balance')}
            amount={summary.balance}
            type="balance"
            loading={loading}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <TransactionForm onSubmit={handleAddTransaction} />
          </div>
          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions}
              onDelete={handleDeleteTransaction}
              onEdit={handleEditTransaction}
              loading={loading}
            />
          </div>
        </div>
      </div>

      <EditTransactionModal
        transaction={editingTransaction}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleUpdateTransaction}
      />
    </main>
  )
}

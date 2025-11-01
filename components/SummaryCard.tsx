'use client'

interface SummaryCardProps {
  title: string
  amount: number
  type: 'income' | 'expense' | 'balance'
  loading: boolean
}

export default function SummaryCard({
  title,
  amount,
  type,
  loading,
}: SummaryCardProps) {
  const getColor = () => {
    switch (type) {
      case 'income':
        return 'bg-green-500'
      case 'expense':
        return 'bg-red-500'
      case 'balance':
        return amount >= 0 ? 'bg-blue-500' : 'bg-orange-500'
    }
  }

  const formatAmount = () => {
    if (type === 'balance') {
      // For balance, show negative sign if amount is negative
      return amount < 0 ? `-$${Math.abs(amount).toFixed(2)}` : `$${amount.toFixed(2)}`
    } else {
      // For income and expense, always show positive
      return `$${Math.abs(amount).toFixed(2)}`
    }
  }

  return (
    <div className={`${getColor()} rounded-lg shadow-lg p-6 text-white`}>
      <h3 className="text-sm font-medium opacity-90 mb-2">{title}</h3>
      {loading ? (
        <div className="text-3xl font-bold">...</div>
      ) : (
        <div className="text-3xl font-bold">
          {formatAmount()}
        </div>
      )}
    </div>
  )
}

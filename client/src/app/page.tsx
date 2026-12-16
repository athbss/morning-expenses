'use client'

import { useEffect, useState } from 'react'
import { ExpenseTableRow } from '@shared/types/expense'
import { RefreshCw, Plus, Download } from 'lucide-react'

// Mock data for testing until we connect to the server
const mockExpenses: ExpenseTableRow[] = [
  {
    id: '1',
    status: 10,
    creationDate: Date.now(),
    lastUpdateDate: Date.now(),
    expense: {
      currency: 'ILS',
      currencyRate: 1,
      vat: 540,
      amount: 3540,
      date: '2025-04-30T00:00:00',
      reportingDate: '2025-04-01T00:00:00',
      documentType: 305,
      number: '50157',
      description: 'שעות שוטף אפריל 2025',
      tags: [],
      labels: [],
      texts: [],
      supplier: {
        name: 'מיכל אדם',
        active: true,
        send: true,
        paymentTerms: 0,
        emails: [],
        labels: [],
        incomeAmount: 0,
        paymentAmount: 0,
        balanceAmount: 0
      },
      accountingClassification: {
        title: 'מיקור חוץ'
      },
      active: true,
      confirmFromEdit: false,
      addRecipient: false
    },
    reportingPeriod: '04/2025',
    hasDefaultValues: false,
    url: 'https://example.com/document1.pdf',
    thumbnail: 'https://example.com/thumb1.jpg',
    isEditing: {},
    editValues: {},
    hasChanges: false,
    isSelected: false
  }
]

export default function HomePage() {
  const [expenses, setExpenses] = useState<ExpenseTableRow[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedExpenses, setSelectedExpenses] = useState<string[]>([])

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setExpenses(mockExpenses)
      setLoading(false)
    }, 1000)
  }, [])

  const refreshExpenses = async () => {
    setLoading(true)
    // TODO: Call API to refresh expenses
    setTimeout(() => {
      setExpenses(mockExpenses)
      setLoading(false)
    }, 1000)
  }

  const toggleExpenseSelection = (id: string) => {
    setSelectedExpenses(prev => 
      prev.includes(id) 
        ? prev.filter(expenseId => expenseId !== id)
        : [...prev, id]
    )
  }

  const toggleAllSelection = () => {
    if (selectedExpenses.length === expenses.length) {
      setSelectedExpenses([])
    } else {
      setSelectedExpenses(expenses.map(e => e.id))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <span className="mr-2">טוען נתונים...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">רשימת הוצאות</h2>
          <span className="text-sm text-muted-foreground">
            ({expenses.length} הוצאות)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={refreshExpenses}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            רענן
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90">
            <Plus className="h-4 w-4" />
            הוסף הוצאה
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90">
            <Download className="h-4 w-4" />
            ייצא
          </button>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedExpenses.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              נבחרו {selectedExpenses.length} הוצאות
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                אשר הכל
              </button>
              <button className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700">
                דחה הכל
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Expenses Table */}
      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="w-12 p-3">
                  <input
                    type="checkbox"
                    checked={selectedExpenses.length === expenses.length && expenses.length > 0}
                    onChange={toggleAllSelection}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="text-right p-3 font-medium text-gray-900">תמונה</th>
                <th className="text-right p-3 font-medium text-gray-900">ספק</th>
                <th className="text-right p-3 font-medium text-gray-900">מס׳ מסמך</th>
                <th className="text-right p-3 font-medium text-gray-900">סכום לפני מע״מ</th>
                <th className="text-right p-3 font-medium text-gray-900">מע״מ</th>
                <th className="text-right p-3 font-medium text-gray-900">סכום סופי</th>
                <th className="text-right p-3 font-medium text-gray-900">מטבע</th>
                <th className="text-right p-3 font-medium text-gray-900">סוג הוצאה</th>
                <th className="text-right p-3 font-medium text-gray-900">תקופת דיווח</th>
                <th className="text-right p-3 font-medium text-gray-900">סטטוס</th>
                <th className="text-right p-3 font-medium text-gray-900">פעולות</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {expenses.map((expense) => (
                <tr key={expense.id} className="hover:bg-gray-50">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedExpenses.includes(expense.id)}
                      onChange={() => toggleExpenseSelection(expense.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="p-3">
                    {expense.thumbnail && (
                      <img 
                        src={expense.thumbnail} 
                        alt="תמונה קטנה" 
                        className="w-8 h-8 rounded object-cover"
                      />
                    )}
                  </td>
                  <td className="p-3 text-sm">{expense.expense.supplier.name}</td>
                  <td className="p-3 text-sm">{expense.expense.number || '-'}</td>
                  <td className="p-3 text-sm">
                    ₪{(expense.expense.amount - expense.expense.vat).toLocaleString()}
                  </td>
                  <td className="p-3 text-sm">₪{expense.expense.vat.toLocaleString()}</td>
                  <td className="p-3 text-sm font-medium">
                    ₪{expense.expense.amount.toLocaleString()}
                  </td>
                  <td className="p-3 text-sm">{expense.expense.currency}</td>
                  <td className="p-3 text-sm">{expense.expense.accountingClassification.title}</td>
                  <td className="p-3 text-sm">{expense.reportingPeriod}</td>
                  <td className="p-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      ממתין לאישור
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <button className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">
                        עריכה
                      </button>
                      <button className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700">
                        AI
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {expenses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">לא נמצאו הוצאות</p>
        </div>
      )}
    </div>
  )
} 
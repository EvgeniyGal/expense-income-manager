'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'uk'

interface Translations {
  [key: string]: string
}

const translations: Record<Language, Translations> = {
  en: {
    // App title
    'app.title': 'Expense & Income Manager',
    'app.subtitle': 'Track and manage your finances easily',
    
    // Summary cards
    'summary.totalIncome': 'Total Income',
    'summary.totalExpense': 'Total Expense',
    'summary.balance': 'Balance',
    
    // Transaction form
    'form.addTransaction': 'Add Transaction',
    'form.editTransaction': 'Edit Transaction',
    'form.type': 'Type',
    'form.expense': 'Expense',
    'form.income': 'Income',
    'form.amount': 'Amount',
    'form.description': 'Description',
    'form.descriptionPlaceholder': 'Enter description',
    'form.category': 'Category',
    'form.selectCategory': 'Select category',
    'form.date': 'Date',
    'form.submit': 'Add Transaction',
    'form.update': 'Update Transaction',
    'form.cancel': 'Cancel',
    
    // Categories
    'category.food': 'Food',
    'category.transport': 'Transport',
    'category.shopping': 'Shopping',
    'category.bills': 'Bills',
    'category.entertainment': 'Entertainment',
    'category.health': 'Health',
    'category.other': 'Other',
    'category.salary': 'Salary',
    'category.freelance': 'Freelance',
    'category.investment': 'Investment',
    'category.gift': 'Gift',
    
    // Transaction list
    'transactions.title': 'Transactions',
    'transactions.empty': 'No transactions yet. Add your first transaction to get started!',
    'transactions.edit': 'Edit',
    'transactions.delete': 'Delete',
    'transactions.deleteConfirm': 'Are you sure you want to delete this transaction?',
    'transactions.typeExpense': 'Expense',
    'transactions.typeIncome': 'Income',
    
    // Errors
    'error.fillAllFields': 'Please fill in all fields',
    'error.loadingTransactions': 'Error loading transactions. Please check your Supabase configuration.',
    'error.addingTransaction': 'Error adding transaction. Please try again.',
    'error.updatingTransaction': 'Error updating transaction. Please try again.',
    'error.deletingTransaction': 'Error deleting transaction. Please try again.',
    
    // Language switcher
    'language.en': 'English',
    'language.uk': 'Українська',
    
    // 404 Page
    '404.title': 'Page Not Found',
    '404.message': "Oops! The page you're looking for doesn't exist.",
    '404.description': 'It might have been moved, deleted, or you entered the wrong URL.',
    '404.goHome': 'Go to Homepage',
    '404.goBack': 'Go Back',
    
    // Authentication
    'auth.login': 'Sign In',
    'auth.loginSubtitle': 'Welcome back! Please sign in to your account.',
    'auth.signUp': 'Sign Up',
    'auth.signUpSubtitle': 'Create a new account to get started.',
    'auth.email': 'Email',
    'auth.emailPlaceholder': 'Enter your email',
    'auth.password': 'Password',
    'auth.passwordPlaceholder': 'Enter your password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.confirmPasswordPlaceholder': 'Confirm your password',
    'auth.passwordMismatch': 'Passwords do not match',
    'auth.passwordTooShort': 'Password must be at least 6 characters',
    'auth.passwordMinLength': 'Minimum 6 characters',
    'auth.loading': 'Loading...',
    'auth.noAccount': "Don't have an account?",
    'auth.haveAccount': 'Already have an account?',
    'auth.signUpSuccess': 'Account Created!',
    'auth.checkEmail': 'Please check your email to confirm your account.',
    'auth.redirecting': 'Redirecting to login...',
    'auth.logout': 'Logout',
    'auth.pleaseLogin': 'Please sign in to continue',
    'auth.goToLogin': 'Go to Login',
  },
  uk: {
    // App title
    'app.title': 'Менеджер Витрат та Дохідів',
    'app.subtitle': 'Легко відстежуйте та керуйте своїми фінансами',
    
    // Summary cards
    'summary.totalIncome': 'Загальний Доход',
    'summary.totalExpense': 'Загальні Витрати',
    'summary.balance': 'Баланс',
    
    // Transaction form
    'form.addTransaction': 'Додати Транзакцію',
    'form.editTransaction': 'Редагувати Транзакцію',
    'form.type': 'Тип',
    'form.expense': 'Витрата',
    'form.income': 'Доход',
    'form.amount': 'Сума',
    'form.description': 'Опис',
    'form.descriptionPlaceholder': 'Введіть опис',
    'form.category': 'Категорія',
    'form.selectCategory': 'Виберіть категорію',
    'form.date': 'Дата',
    'form.submit': 'Додати Транзакцію',
    'form.update': 'Оновити Транзакцію',
    'form.cancel': 'Скасувати',
    
    // Categories
    'category.food': 'Їжа',
    'category.transport': 'Транспорт',
    'category.shopping': 'Покупки',
    'category.bills': 'Рахунки',
    'category.entertainment': 'Розваги',
    'category.health': 'Здоров\'я',
    'category.other': 'Інше',
    'category.salary': 'Зарплата',
    'category.freelance': 'Фріланс',
    'category.investment': 'Інвестиції',
    'category.gift': 'Подарунок',
    
    // Transaction list
    'transactions.title': 'Транзакції',
    'transactions.empty': 'Транзакцій поки немає. Додайте свою першу транзакцію, щоб почати!',
    'transactions.edit': 'Редагувати',
    'transactions.delete': 'Видалити',
    'transactions.deleteConfirm': 'Ви впевнені, що хочете видалити цю транзакцію?',
    'transactions.typeExpense': 'Витрата',
    'transactions.typeIncome': 'Доход',
    
    // Errors
    'error.fillAllFields': 'Будь ласка, заповніть всі поля',
    'error.loadingTransactions': 'Помилка завантаження транзакцій. Перевірте налаштування Supabase.',
    'error.addingTransaction': 'Помилка додавання транзакції. Спробуйте ще раз.',
    'error.updatingTransaction': 'Помилка оновлення транзакції. Спробуйте ще раз.',
    'error.deletingTransaction': 'Помилка видалення транзакції. Спробуйте ще раз.',
    
    // Language switcher
    'language.en': 'English',
    'language.uk': 'Українська',
    
    // 404 Page
    '404.title': 'Сторінку Не Знайдено',
    '404.message': 'Упс! Сторінку, яку ви шукаєте, не знайдено.',
    '404.description': 'Можливо, її було переміщено, видалено або ви ввели неправильну адресу.',
    '404.goHome': 'На Головну',
    '404.goBack': 'Повернутися',
    
    // Authentication
    'auth.login': 'Увійти',
    'auth.loginSubtitle': 'Ласкаво просимо назад! Будь ласка, увійдіть у свій обліковий запис.',
    'auth.signUp': 'Реєстрація',
    'auth.signUpSubtitle': 'Створіть новий обліковий запис, щоб почати.',
    'auth.email': 'Електронна пошта',
    'auth.emailPlaceholder': 'Введіть вашу електронну пошту',
    'auth.password': 'Пароль',
    'auth.passwordPlaceholder': 'Введіть ваш пароль',
    'auth.confirmPassword': 'Підтвердити Пароль',
    'auth.confirmPasswordPlaceholder': 'Підтвердіть ваш пароль',
    'auth.passwordMismatch': 'Паролі не збігаються',
    'auth.passwordTooShort': 'Пароль повинен містити щонайменше 6 символів',
    'auth.passwordMinLength': 'Мінімум 6 символів',
    'auth.loading': 'Завантаження...',
    'auth.noAccount': 'Немає облікового запису?',
    'auth.haveAccount': 'Вже маєте обліковий запис?',
    'auth.signUpSuccess': 'Обліковий Запис Створено!',
    'auth.checkEmail': 'Будь ласка, перевірте свою електронну пошту для підтвердження облікового запису.',
    'auth.redirecting': 'Перенаправлення на вхід...',
    'auth.logout': 'Вийти',
    'auth.pleaseLogin': 'Будь ласка, увійдіть, щоб продовжити',
    'auth.goToLogin': 'Перейти до Входу',
  },
}

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    // Load language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'uk')) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return context
}

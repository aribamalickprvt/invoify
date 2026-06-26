import { useState, useCallback } from 'react'

const generateId = () => Math.random().toString(36).substr(2, 9)

const defaultItem = () => ({
  id: generateId(),
  description: '',
  quantity: 1,
  rate: 0,
})

const initialState = {
  // Sender info
  fromName: 'Your Name / Studio',
  fromEmail: 'hello@yourstudio.com',
  fromAddress: '123 Creative Lane, City, Country',

  // Client info
  clientName: '',
  clientEmail: '',
  clientAddress: '',

  // Invoice meta
  invoiceNumber: 'INV-001',
  issueDate: new Date().toISOString().split('T')[0],
  dueDate: '',
  currency: 'USD',

  // Line items
  items: [defaultItem()],

  // Tax & notes
  taxRate: 0,
  notes: 'Thank you for your business! Payment is due within the terms stated above.',
}

export function useInvoice() {
  const [invoice, setInvoice] = useState(initialState)

  // Generic field updater
  const updateField = useCallback((field, value) => {
    setInvoice(prev => ({ ...prev, [field]: value }))
  }, [])

  // Line item updater
  const updateItem = useCallback((id, field, value) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }))
  }, [])

  // Add a new empty line item
  const addItem = useCallback(() => {
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, defaultItem()],
    }))
  }, [])

  // Remove a line item by id
  const removeItem = useCallback((id) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }))
  }, [])

  // Calculated values (derived — never stored)
  const subtotal = invoice.items.reduce(
    (sum, item) => sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0),
    0
  )
  const taxAmount = subtotal * ((parseFloat(invoice.taxRate) || 0) / 100)
  const total = subtotal + taxAmount

  // Currency symbol helper
  const currencySymbol = { USD: '$', EUR: '€', GBP: '£', PKR: '₨' }[invoice.currency] || '$'

  const formatMoney = (amount) =>
    `${currencySymbol}${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`

  return {
    invoice,
    updateField,
    updateItem,
    addItem,
    removeItem,
    subtotal,
    taxAmount,
    total,
    formatMoney,
    currencySymbol,
  }
}

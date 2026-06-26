import { useState } from 'react'
import { Download, FileText, Loader2 } from 'lucide-react'
import { useInvoice } from './hooks/useInvoice'
import { downloadPDF } from './utils/downloadPDF'
import InvoiceForm from './components/InvoiceForm'
import InvoicePreview from './components/InvoicePreview'

export default function App() {
  const [downloading, setDownloading] = useState(false)
  const {
    invoice,
    updateField,
    updateItem,
    addItem,
    removeItem,
    subtotal,
    taxAmount,
    total,
    formatMoney,
  } = useInvoice()

  const handleDownload = async () => {
    setDownloading(true)
    try {
      const filename = `${invoice.invoiceNumber || 'invoice'}-${invoice.clientName || 'client'}.pdf`
        .replace(/\s+/g, '-')
        .toLowerCase()
      await downloadPDF('invoice-preview', filename)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">

      {/* TOP NAV */}
      <header className="flex-shrink-0 h-14 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center">
            <FileText size={14} className="text-white" />
          </div>
          <span className="font-bold text-gray-900 tracking-tight text-lg">
            Invoify
          </span>
          <span className="text-xs text-gray-400 font-medium ml-1 hidden sm:block">
            — Freelance Invoice Generator
          </span>
        </div>

        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-fuchsia-500 to-purple-600 text-white hover:from-fuchsia-600 hover:to-purple-700 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm hover:shadow-fuchsia-200 hover:shadow-md transition-all duration-200"
        >
          {downloading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          {downloading ? 'Generating PDF…' : 'Download PDF'}
        </button>
      </header>

      {/* SPLIT PANELS */}
      <div className="flex-1 flex overflow-hidden">

        {/* LEFT — Form */}
        <div className="w-5/12 flex-shrink-0 border-r border-gray-100 overflow-hidden bg-gray-50">
          <InvoiceForm
            invoice={invoice}
            updateField={updateField}
            updateItem={updateItem}
            addItem={addItem}
            removeItem={removeItem}
            subtotal={subtotal}
            taxAmount={taxAmount}
            total={total}
            formatMoney={formatMoney}
          />
        </div>

        {/* RIGHT — Live Preview */}
        <div className="flex-1 overflow-y-auto bg-gray-200/60">
          <div className="sticky top-0 z-10 bg-gray-200/80 backdrop-blur-sm px-4 py-2 border-b border-gray-300/50">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              Live Preview
            </span>
          </div>

          <div className="p-6">
            <div
              className="bg-white rounded-2xl shadow-xl shadow-gray-300/50 overflow-hidden"
              style={{ minHeight: '297mm' }}
            >
              <InvoicePreview
                invoice={invoice}
                subtotal={subtotal}
                taxAmount={taxAmount}
                total={total}
                formatMoney={formatMoney}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

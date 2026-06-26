export default function InvoicePreview({
  invoice,
  subtotal,
  taxAmount,
  total,
  formatMoney,
}) {
  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div
      id="invoice-preview"
      className="bg-white min-h-full w-full"
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      {/* Header band */}
      <div className="bg-gradient-to-br from-fuchsia-600 to-purple-700 px-10 pt-10 pb-12">
        <div className="flex justify-between items-start">
          {/* Logo / Name */}
          <div>
            <div className="text-white text-2xl font-bold tracking-tight">
              {invoice.fromName || 'Your Studio'}
            </div>
            <div className="text-fuchsia-200 text-sm mt-1">
              {invoice.fromEmail}
            </div>
            <div className="text-fuchsia-300 text-xs mt-1 whitespace-pre-line">
              {invoice.fromAddress}
            </div>
          </div>

          {/* INVOICE label */}
          <div className="text-right">
            <div className="text-white/30 text-xs uppercase tracking-widest font-semibold mb-1">
              Invoice
            </div>
            <div className="text-white text-3xl font-black font-mono tracking-tight">
              {invoice.invoiceNumber}
            </div>
          </div>
        </div>
      </div>

      {/* White body */}
      <div className="px-10 py-8">

        {/* Bill To + Dates row */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          {/* Bill To */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-fuchsia-500 mb-2">
              Bill To
            </div>
            <div className="text-gray-900 font-semibold text-base">
              {invoice.clientName || <span className="text-gray-300">Client Name</span>}
            </div>
            <div className="text-gray-500 text-sm mt-0.5">
              {invoice.clientEmail || <span className="text-gray-300">client@email.com</span>}
            </div>
            <div className="text-gray-500 text-sm mt-0.5 whitespace-pre-line">
              {invoice.clientAddress || <span className="text-gray-300">Client Address</span>}
            </div>
          </div>

          {/* Dates */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Issue Date
              </span>
              <span className="text-sm text-gray-700 font-medium">
                {formatDate(invoice.issueDate)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Due Date
              </span>
              <span className="text-sm text-gray-700 font-medium">
                {formatDate(invoice.dueDate)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Currency
              </span>
              <span className="text-sm text-gray-700 font-medium font-mono">
                {invoice.currency}
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 mb-6" />

        {/* Items table */}
        <table className="w-full text-sm mb-6">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-semibold uppercase tracking-widest text-gray-400 pb-2 w-1/2">
                Description
              </th>
              <th className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 pb-2">
                Qty
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-widest text-gray-400 pb-2">
                Rate
              </th>
              <th className="text-right text-xs font-semibold uppercase tracking-widest text-gray-400 pb-2">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, idx) => {
              const lineTotal = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)
              return (
                <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                  <td className="py-2.5 pr-4 text-gray-800">
                    {item.description || <span className="text-gray-300 italic">Item description</span>}
                  </td>
                  <td className="py-2.5 text-center text-gray-600 font-mono">
                    {item.quantity || 0}
                  </td>
                  <td className="py-2.5 text-right text-gray-600 font-mono">
                    {formatMoney(parseFloat(item.rate) || 0)}
                  </td>
                  <td className="py-2.5 text-right font-medium text-gray-800 font-mono">
                    {formatMoney(lineTotal)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {/* Divider */}
        <div className="h-px bg-gray-100 mb-4" />

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-56 space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span className="font-mono">{formatMoney(subtotal)}</span>
            </div>
            {parseFloat(invoice.taxRate) > 0 && (
              <div className="flex justify-between text-sm text-gray-500">
                <span>Tax ({invoice.taxRate}%)</span>
                <span className="font-mono">{formatMoney(taxAmount)}</span>
              </div>
            )}
            <div className="h-px bg-gray-200" />
            <div className="flex justify-between items-center">
              <span className="text-base font-bold text-gray-900">Total</span>
              <span className="text-xl font-black text-fuchsia-600 font-mono">
                {formatMoney(total)}
              </span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoice.notes && (
          <>
            <div className="h-px bg-gray-100 mt-8 mb-4" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
                Notes
              </div>
              <p className="text-sm text-gray-500 whitespace-pre-line leading-relaxed">
                {invoice.notes}
              </p>
            </div>
          </>
        )}

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-100 flex justify-between items-center">
          <span className="text-xs text-gray-300">
            Generated with Invoify
          </span>
          <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-fuchsia-400 to-purple-400" />
        </div>
      </div>
    </div>
  )
}

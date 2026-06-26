import { Plus } from 'lucide-react'
import LineItemRow from './LineItemRow'

const CURRENCIES = ['USD', 'EUR', 'GBP', 'PKR']

export default function InvoiceForm({
  invoice,
  updateField,
  updateItem,
  addItem,
  removeItem,
  subtotal,
  taxAmount,
  total,
  formatMoney,
}) {
  return (
    <div className="h-full overflow-y-auto px-6 py-6 space-y-6">

      {/* ── FROM ── */}
      <div className="card p-5">
        <p className="section-title">Your Details</p>
        <div className="space-y-3">
          <div>
            <label className="form-label">Name / Studio</label>
            <input
              className="form-input"
              placeholder="Ariba Studio"
              value={invoice.fromName}
              onChange={e => updateField('fromName', e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Email</label>
            <input
              className="form-input"
              type="email"
              placeholder="hello@studio.com"
              value={invoice.fromEmail}
              onChange={e => updateField('fromEmail', e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Address</label>
            <textarea
              className="form-input resize-none"
              rows={2}
              placeholder="123 Street, City, Country"
              value={invoice.fromAddress}
              onChange={e => updateField('fromAddress', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* ── BILL TO ── */}
      <div className="card p-5">
        <p className="section-title">Bill To</p>
        <div className="space-y-3">
          <div>
            <label className="form-label">Client Name</label>
            <input
              className="form-input"
              placeholder="Client or Company Name"
              value={invoice.clientName}
              onChange={e => updateField('clientName', e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Client Email</label>
            <input
              className="form-input"
              type="email"
              placeholder="client@company.com"
              value={invoice.clientEmail}
              onChange={e => updateField('clientEmail', e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Client Address</label>
            <textarea
              className="form-input resize-none"
              rows={2}
              placeholder="456 Business Ave, City, Country"
              value={invoice.clientAddress}
              onChange={e => updateField('clientAddress', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* ── INVOICE META ── */}
      <div className="card p-5">
        <p className="section-title">Invoice Details</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="form-label">Invoice #</label>
            <input
              className="form-input font-mono"
              value={invoice.invoiceNumber}
              onChange={e => updateField('invoiceNumber', e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Currency</label>
            <select
              className="form-input"
              value={invoice.currency}
              onChange={e => updateField('currency', e.target.value)}
            >
              {CURRENCIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">Issue Date</label>
            <input
              className="form-input"
              type="date"
              value={invoice.issueDate}
              onChange={e => updateField('issueDate', e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Due Date</label>
            <input
              className="form-input"
              type="date"
              value={invoice.dueDate}
              onChange={e => updateField('dueDate', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* ── LINE ITEMS ── */}
      <div className="card p-5">
        <p className="section-title">Services / Items</p>

        {/* Column headers */}
        <div className="grid grid-cols-12 gap-2 mb-2 px-0">
          <div className="col-span-5 text-xs text-gray-400 font-medium uppercase tracking-wide">Description</div>
          <div className="col-span-2 text-xs text-gray-400 font-medium uppercase tracking-wide text-center">Qty</div>
          <div className="col-span-2 text-xs text-gray-400 font-medium uppercase tracking-wide">Rate</div>
          <div className="col-span-2 text-xs text-gray-400 font-medium uppercase tracking-wide text-right">Total</div>
          <div className="col-span-1" />
        </div>

        {/* Rows */}
        <div className="space-y-2">
          {invoice.items.map(item => (
            <LineItemRow
              key={item.id}
              item={item}
              onUpdate={updateItem}
              onRemove={removeItem}
              canRemove={invoice.items.length > 1}
              formatMoney={formatMoney}
            />
          ))}
        </div>

        {/* Add item */}
        <button
          onClick={addItem}
          className="mt-4 flex items-center gap-1.5 text-sm text-fuchsia-600 font-medium
                     hover:text-fuchsia-700 transition-colors duration-150"
        >
          <Plus size={15} />
          Add Item
        </button>
      </div>

      {/* ── TAX & NOTES ── */}
      <div className="card p-5">
        <p className="section-title">Tax & Notes</p>
        <div className="space-y-3">
          <div>
            <label className="form-label">Tax Rate (%)</label>
            <input
              className="form-input w-32"
              type="number"
              min="0"
              max="100"
              step="0.1"
              placeholder="0"
              value={invoice.taxRate}
              onChange={e => updateField('taxRate', e.target.value)}
            />
          </div>
          <div>
            <label className="form-label">Notes / Payment Terms</label>
            <textarea
              className="form-input resize-none"
              rows={3}
              placeholder="Payment terms, bank details, thank you note..."
              value={invoice.notes}
              onChange={e => updateField('notes', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* ── TOTALS SUMMARY (form side) ── */}
      <div className="card p-5 bg-fuchsia-50 border-fuchsia-100">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-mono">{formatMoney(subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax ({invoice.taxRate || 0}%)</span>
            <span className="font-mono">{formatMoney(taxAmount)}</span>
          </div>
          <div className="h-px bg-fuchsia-200 my-1" />
          <div className="flex justify-between text-base font-bold text-fuchsia-700">
            <span>Total</span>
            <span className="font-mono">{formatMoney(total)}</span>
          </div>
        </div>
      </div>

      <div className="pb-4" />
    </div>
  )
}

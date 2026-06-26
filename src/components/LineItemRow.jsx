import { Trash2 } from 'lucide-react'

export default function LineItemRow({ item, onUpdate, onRemove, canRemove, formatMoney }) {
  const lineTotal = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)

  return (
    <div className="grid grid-cols-12 gap-2 items-center group">
      {/* Description */}
      <div className="col-span-5">
        <input
          type="text"
          className="form-input"
          placeholder="Service or product description"
          value={item.description}
          onChange={e => onUpdate(item.id, 'description', e.target.value)}
        />
      </div>

      {/* Quantity */}
      <div className="col-span-2">
        <input
          type="number"
          className="form-input text-center"
          placeholder="1"
          min="0"
          value={item.quantity}
          onChange={e => onUpdate(item.id, 'quantity', e.target.value)}
        />
      </div>

      {/* Rate */}
      <div className="col-span-2">
        <input
          type="number"
          className="form-input"
          placeholder="0.00"
          min="0"
          step="0.01"
          value={item.rate}
          onChange={e => onUpdate(item.id, 'rate', e.target.value)}
        />
      </div>

      {/* Line total */}
      <div className="col-span-2 text-right">
        <span className="text-sm font-medium text-gray-700 font-mono">
          {formatMoney(lineTotal)}
        </span>
      </div>

      {/* Remove button */}
      <div className="col-span-1 flex justify-center">
        <button
          onClick={() => onRemove(item.id)}
          disabled={!canRemove}
          className={`p-1.5 rounded-lg transition-all duration-150 ${
            canRemove
              ? 'text-gray-300 hover:text-red-400 hover:bg-red-50 opacity-0 group-hover:opacity-100'
              : 'invisible'
          }`}
          title="Remove item"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}

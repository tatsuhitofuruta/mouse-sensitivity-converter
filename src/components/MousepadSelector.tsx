import { useState } from 'react'
import { mousepads, brands, getMousepadById } from '../data/mousepads'

interface MousepadSelectorProps {
  label: string
  mousepadId: string
  customFriction: number
  onMousepadChange: (id: string) => void
  onCustomFrictionChange: (friction: number) => void
}

export const MousepadSelector = ({
  label,
  mousepadId,
  customFriction,
  onMousepadChange,
  onCustomFrictionChange
}: MousepadSelectorProps) => {
  const [useCustom, setUseCustom] = useState(false)
  const selectedPad = getMousepadById(mousepadId)

  const handleModeChange = (custom: boolean) => {
    setUseCustom(custom)
    if (custom) {
      onMousepadChange('')
    } else {
      onCustomFrictionChange(0)
    }
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">{label}</label>

      {/* モード切替 */}
      <div className="flex gap-2">
        <button
          onClick={() => handleModeChange(false)}
          className={`px-3 py-1 text-sm rounded-md transition-colors
            ${!useCustom
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
        >
          プリセット
        </button>
        <button
          onClick={() => handleModeChange(true)}
          className={`px-3 py-1 text-sm rounded-md transition-colors
            ${useCustom
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
        >
          カスタム
        </button>
      </div>

      {useCustom ? (
        <div className="space-y-2">
          <input
            type="number"
            value={customFriction || ''}
            onChange={(e) => onCustomFrictionChange(parseFloat(e.target.value) || 0)}
            placeholder="摩擦係数 (例: 1.0)"
            min={0.1}
            max={2.0}
            step={0.05}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg
                       text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500
                       focus:border-transparent"
          />
          <p className="text-xs text-gray-500">
            1.0 = 基準 (QcK相当)、&lt;1.0 = 滑りやすい、&gt;1.0 = 止まりやすい
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <select
            value={mousepadId}
            onChange={(e) => onMousepadChange(e.target.value)}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg
                       text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500
                       focus:border-transparent"
          >
            <option value="">パッドを選択（任意）</option>
            {brands.map((brand) => (
              <optgroup key={brand} label={brand}>
                {mousepads
                  .filter((pad) => pad.brand === brand)
                  .map((pad) => (
                    <option key={pad.id} value={pad.id}>
                      {pad.name} (摩擦: {pad.friction.toFixed(2)})
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          {selectedPad && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span
                className={`px-2 py-0.5 rounded ${
                  selectedPad.type === 'speed'
                    ? 'bg-blue-900 text-blue-300'
                    : selectedPad.type === 'control'
                    ? 'bg-red-900 text-red-300'
                    : 'bg-gray-700 text-gray-300'
                }`}
              >
                {selectedPad.type}
              </span>
              {selectedPad.notes && <span>{selectedPad.notes}</span>}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

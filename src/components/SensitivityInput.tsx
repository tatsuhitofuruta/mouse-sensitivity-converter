import type { Game } from '../types'

interface SensitivityInputProps {
  sens: number
  dpi: number
  onSensChange: (sens: number) => void
  onDpiChange: (dpi: number) => void
  game?: Game
  showDpi?: boolean
}

const commonDpiValues = [400, 800, 1600, 3200]

export const SensitivityInput = ({
  sens,
  dpi,
  onSensChange,
  onDpiChange,
  game,
  showDpi = true
}: SensitivityInputProps) => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Sensitivity
          {game && (
            <span className="text-gray-500 ml-2">
              ({game.sensRange.min} ~ {game.sensRange.max})
            </span>
          )}
        </label>
        <input
          type="number"
          value={sens}
          onChange={(e) => onSensChange(parseFloat(e.target.value) || 0)}
          min={game?.sensRange.min}
          max={game?.sensRange.max}
          step={game?.sensRange.step}
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg
                     text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500
                     focus:border-transparent"
        />
      </div>

      {showDpi && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">DPI</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={dpi}
              onChange={(e) => onDpiChange(parseInt(e.target.value) || 800)}
              min={100}
              max={32000}
              step={100}
              className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg
                         text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500
                         focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            {commonDpiValues.map((d) => (
              <button
                key={d}
                onClick={() => onDpiChange(d)}
                className={`px-3 py-1 text-sm rounded-md transition-colors
                  ${dpi === d
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

import type { ConversionResult, Game } from '../types'
import { formatSens, formatCm360 } from '../utils/calculator'

interface ResultDisplayProps {
  result: ConversionResult | null
  targetGame?: Game
}

export const ResultDisplay = ({ result, targetGame }: ResultDisplayProps) => {
  if (!result || !targetGame) {
    return (
      <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 text-center text-gray-500">
        ゲームと感度を入力すると結果が表示されます
      </div>
    )
  }

  return (
    <div className="p-6 bg-gray-800 rounded-xl border border-gray-700 space-y-6">
      {/* メイン結果 */}
      <div className="text-center">
        <p className="text-sm text-gray-400 mb-1">{targetGame.name} 感度</p>
        <p className="text-4xl font-bold text-blue-400">
          {formatSens(result.targetSens, targetGame)}
        </p>
      </div>

      {/* cm/360 */}
      <div className="grid grid-cols-2 gap-4 p-4 bg-gray-900/50 rounded-lg">
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">cm/360</p>
          <p className="text-xl font-semibold text-gray-200">
            {formatCm360(result.cm360)} cm
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">inch/360</p>
          <p className="text-xl font-semibold text-gray-200">
            {result.inch360.toFixed(2)} in
          </p>
        </div>
      </div>

      {/* 摩擦補正結果 */}
      {result.frictionAdjustedSens !== undefined && (
        <div className="p-4 bg-amber-900/20 border border-amber-700/50 rounded-lg space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-amber-400">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </span>
            <p className="text-sm font-medium text-amber-300">パッド変更による体感補正</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400 mb-1">補正後 {targetGame.name} 感度</p>
            <p className="text-3xl font-bold text-amber-400">
              {formatSens(result.frictionAdjustedSens, targetGame)}
            </p>
          </div>
          {result.frictionAdjustedCm360 && (
            <p className="text-xs text-center text-gray-500">
              実効 cm/360: {formatCm360(result.frictionAdjustedCm360)} cm
            </p>
          )}
          <p className="text-xs text-gray-500">
            ※ 同じ体感を維持するための推奨値です
          </p>
        </div>
      )}
    </div>
  )
}

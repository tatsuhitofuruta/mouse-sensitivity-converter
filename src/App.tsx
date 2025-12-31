import { useState, useMemo } from 'react'
import {
  GameSelector,
  SensitivityInput,
  MousepadSelector,
  ResultDisplay
} from './components'
import { getGameById } from './data/games'
import { convertSensitivity } from './utils/calculator'
import type { ConversionInput } from './types'

function App() {
  // 変換元の状態
  const [sourceGameId, setSourceGameId] = useState('')
  const [sourceSens, setSourceSens] = useState(0)
  const [sourceDpi, setSourceDpi] = useState(800)
  const [sourceMousepadId, setSourceMousepadId] = useState('')
  const [sourceCustomFriction, setSourceCustomFriction] = useState(0)

  // 変換先の状態
  const [targetGameId, setTargetGameId] = useState('')
  const [targetDpi, setTargetDpi] = useState(800)
  const [targetMousepadId, setTargetMousepadId] = useState('')
  const [targetCustomFriction, setTargetCustomFriction] = useState(0)

  // ゲーム情報取得
  const sourceGame = useMemo(() => getGameById(sourceGameId), [sourceGameId])
  const targetGame = useMemo(() => getGameById(targetGameId), [targetGameId])

  // ゲーム選択時にデフォルト感度をセット
  const handleSourceGameChange = (gameId: string) => {
    setSourceGameId(gameId)
    const game = getGameById(gameId)
    if (game) {
      setSourceSens(game.defaultSens)
    }
  }

  // 変換計算
  const result = useMemo(() => {
    if (!sourceGameId || !targetGameId || sourceSens <= 0) {
      return null
    }

    const input: ConversionInput = {
      sourceGame: sourceGameId,
      sourceSens,
      sourceDpi,
      targetGame: targetGameId,
      targetDpi,
      sourceMousepad: sourceMousepadId || undefined,
      targetMousepad: targetMousepadId || undefined,
      sourceFriction: sourceCustomFriction || undefined,
      targetFriction: targetCustomFriction || undefined
    }

    return convertSensitivity(input)
  }, [
    sourceGameId,
    sourceSens,
    sourceDpi,
    targetGameId,
    targetDpi,
    sourceMousepadId,
    targetMousepadId,
    sourceCustomFriction,
    targetCustomFriction
  ])

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Mouse Sensitivity Converter
          </h1>
          <p className="text-gray-400">
            ゲーム間感度変換 + マウスパッド摩擦補正
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 変換元 */}
          <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 space-y-6">
            <h2 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-sm flex items-center justify-center">
                1
              </span>
              変換元
            </h2>

            <GameSelector
              label="ゲーム"
              value={sourceGameId}
              onChange={handleSourceGameChange}
              selectedGame={sourceGame}
            />

            {sourceGame && (
              <SensitivityInput
                sens={sourceSens}
                dpi={sourceDpi}
                onSensChange={setSourceSens}
                onDpiChange={setSourceDpi}
                game={sourceGame}
              />
            )}

            <MousepadSelector
              label="マウスパッド（任意）"
              mousepadId={sourceMousepadId}
              customFriction={sourceCustomFriction}
              onMousepadChange={setSourceMousepadId}
              onCustomFrictionChange={setSourceCustomFriction}
            />
          </div>

          {/* 変換先 */}
          <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 space-y-6">
            <h2 className="text-lg font-semibold text-gray-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-green-600 text-white text-sm flex items-center justify-center">
                2
              </span>
              変換先
            </h2>

            <GameSelector
              label="ゲーム"
              value={targetGameId}
              onChange={setTargetGameId}
              selectedGame={targetGame}
            />

            {targetGame && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  DPI
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={targetDpi}
                    onChange={(e) => setTargetDpi(parseInt(e.target.value) || 800)}
                    min={100}
                    max={32000}
                    step={100}
                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg
                               text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500
                               focus:border-transparent"
                  />
                </div>
                <div className="flex gap-2">
                  {[400, 800, 1600, 3200].map((d) => (
                    <button
                      key={d}
                      onClick={() => setTargetDpi(d)}
                      className={`px-3 py-1 text-sm rounded-md transition-colors
                        ${targetDpi === d
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <MousepadSelector
              label="マウスパッド（任意）"
              mousepadId={targetMousepadId}
              customFriction={targetCustomFriction}
              onMousepadChange={setTargetMousepadId}
              onCustomFrictionChange={setTargetCustomFriction}
            />
          </div>
        </div>

        {/* 結果 */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center">
              3
            </span>
            結果
          </h2>
          <ResultDisplay result={result} targetGame={targetGame} />
        </div>

        {/* フッター */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>
            ※ 摩擦係数は参考値です。実際の体感は使用環境により異なります。
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App

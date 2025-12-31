import { games } from '../data/games'
import type { Game } from '../types'

interface GameSelectorProps {
  label: string
  value: string
  onChange: (gameId: string) => void
  selectedGame?: Game
}

export const GameSelector = ({ label, value, onChange, selectedGame }: GameSelectorProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-300">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg
                   text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500
                   focus:border-transparent"
      >
        <option value="">ゲームを選択</option>
        {games.map((game) => (
          <option key={game.id} value={game.id}>
            {game.name}
          </option>
        ))}
      </select>
      {selectedGame?.notes && (
        <p className="text-xs text-gray-500">{selectedGame.notes}</p>
      )}
    </div>
  )
}

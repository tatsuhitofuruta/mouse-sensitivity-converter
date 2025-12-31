import type { Game } from '../types'

/**
 * ゲームごとのyaw値とsensitivity設定
 *
 * yaw値の意味:
 * sensitivity=1のとき、マウス1カウントあたり何度回転するか
 *
 * cm/360計算式:
 * cm/360 = (360 × 2.54) / (DPI × sens × yaw)
 */
export const games: Game[] = [
  {
    id: 'valorant',
    name: 'Valorant',
    yaw: 0.07,
    defaultSens: 0.3,
    sensRange: { min: 0.01, max: 10, step: 0.01 },
    notes: 'Riot Gamesのタクティカルシューター'
  },
  {
    id: 'cs2',
    name: 'Counter-Strike 2',
    yaw: 0.022,
    defaultSens: 1.0,
    sensRange: { min: 0.01, max: 10, step: 0.01 },
    notes: 'Source 2 Engine'
  },
  {
    id: 'apex',
    name: 'Apex Legends',
    yaw: 0.022,
    defaultSens: 2.0,
    sensRange: { min: 0.1, max: 10, step: 0.1 },
    notes: 'Source Engine派生、CS2と同じyaw'
  },
  {
    id: 'overwatch2',
    name: 'Overwatch 2',
    yaw: 0.0066,
    defaultSens: 5.0,
    sensRange: { min: 0.01, max: 100, step: 0.01 },
    notes: 'Blizzard独自エンジン'
  },
  {
    id: 'r6siege',
    name: 'Rainbow Six Siege',
    yaw: 0.00223,
    defaultSens: 50,
    sensRange: { min: 1, max: 100, step: 1 },
    notes: 'Ubisoft AnvilNext 2.0'
  },
  {
    id: 'fortnite',
    name: 'Fortnite',
    yaw: 0.5555,
    defaultSens: 0.05,
    sensRange: { min: 0.01, max: 1, step: 0.01 },
    notes: 'Unreal Engine、%表記 (5% = 0.05)'
  },
  {
    id: 'codwarzone',
    name: 'Call of Duty: Warzone',
    yaw: 0.0066,
    defaultSens: 5.0,
    sensRange: { min: 0.1, max: 20, step: 0.1 },
    notes: 'IW Engine'
  },
  {
    id: 'battlefield2042',
    name: 'Battlefield 2042',
    yaw: 0.0022,
    defaultSens: 50,
    sensRange: { min: 1, max: 100, step: 1 },
    notes: 'Frostbite Engine'
  },
  {
    id: 'pubg',
    name: 'PUBG',
    yaw: 0.002222,
    defaultSens: 50,
    sensRange: { min: 1, max: 100, step: 1 },
    notes: 'Unreal Engine 4'
  },
  {
    id: 'tarkov',
    name: 'Escape from Tarkov',
    yaw: 0.022,
    defaultSens: 0.5,
    sensRange: { min: 0.1, max: 5, step: 0.01 },
    notes: 'Unity Engine'
  }
]

export const getGameById = (id: string): Game | undefined => {
  return games.find(game => game.id === id)
}

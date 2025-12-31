import type { Mousepad } from '../types'

/**
 * マウスパッド摩擦係数データ
 *
 * friction (摩擦係数):
 * - 1.0を基準（QcK相当）として相対値で表現
 * - < 1.0: 滑りやすい（スピード系）
 * - > 1.0: 止まりやすい（コントロール系）
 *
 * 体感変換計算式:
 * 補正後sens = 元sens × (元パッドfriction / 新パッドfriction)
 *
 * 例: 飛燕(0.75) → 零(1.1) に変更時
 * 補正後sens = 元sens × (0.75 / 1.1) = 元sens × 0.68
 * → sensを下げることで同じ体感を維持
 */
export const mousepads: Mousepad[] = [
  // === Artisan ===
  {
    id: 'artisan-hien-soft',
    name: '飛燕 SOFT',
    brand: 'Artisan',
    friction: 0.75,
    type: 'speed',
    notes: 'ガラス繊維系、高速スライド'
  },
  {
    id: 'artisan-hien-mid',
    name: '飛燕 MID',
    brand: 'Artisan',
    friction: 0.80,
    type: 'speed',
    notes: 'ガラス繊維系'
  },
  {
    id: 'artisan-zero-soft',
    name: '零 SOFT',
    brand: 'Artisan',
    friction: 1.05,
    type: 'balanced',
    notes: 'バランス型の人気モデル'
  },
  {
    id: 'artisan-zero-mid',
    name: '零 MID',
    brand: 'Artisan',
    friction: 1.10,
    type: 'balanced'
  },
  {
    id: 'artisan-zero-xsoft',
    name: '零 XSOFT',
    brand: 'Artisan',
    friction: 1.00,
    type: 'balanced',
    notes: '沈み込みにより若干速い'
  },
  {
    id: 'artisan-raiden-mid',
    name: '雷電 MID',
    brand: 'Artisan',
    friction: 0.65,
    type: 'speed',
    notes: '最速クラス'
  },
  {
    id: 'artisan-hayate-otsu-soft',
    name: '疾風乙 SOFT',
    brand: 'Artisan',
    friction: 0.85,
    type: 'speed'
  },
  {
    id: 'artisan-hayate-otsu-mid',
    name: '疾風乙 MID',
    brand: 'Artisan',
    friction: 0.90,
    type: 'balanced'
  },
  {
    id: 'artisan-shidenkai-mid',
    name: '紫電改 MID',
    brand: 'Artisan',
    friction: 0.55,
    type: 'speed',
    notes: 'ガラスコーティング、超高速'
  },

  // === SteelSeries ===
  {
    id: 'steelseries-qck',
    name: 'QcK',
    brand: 'SteelSeries',
    friction: 1.00,
    type: 'control',
    notes: '基準パッド'
  },
  {
    id: 'steelseries-qck-heavy',
    name: 'QcK Heavy',
    brand: 'SteelSeries',
    friction: 1.05,
    type: 'control'
  },

  // === Logitech ===
  {
    id: 'logitech-g640',
    name: 'G640',
    brand: 'Logitech',
    friction: 0.95,
    type: 'balanced'
  },
  {
    id: 'logitech-g840',
    name: 'G840',
    brand: 'Logitech',
    friction: 0.90,
    type: 'balanced'
  },

  // === Zowie ===
  {
    id: 'zowie-gsr',
    name: 'G-SR',
    brand: 'Zowie',
    friction: 1.15,
    type: 'control',
    notes: 'コントロール重視'
  },
  {
    id: 'zowie-gsr-se',
    name: 'G-SR-SE',
    brand: 'Zowie',
    friction: 0.95,
    type: 'balanced'
  },
  {
    id: 'zowie-gtfx',
    name: 'GTF-X',
    brand: 'Zowie',
    friction: 0.85,
    type: 'speed'
  },

  // === Razer ===
  {
    id: 'razer-gigantus-v2',
    name: 'Gigantus V2',
    brand: 'Razer',
    friction: 1.00,
    type: 'balanced'
  },
  {
    id: 'razer-strider',
    name: 'Strider',
    brand: 'Razer',
    friction: 0.70,
    type: 'speed',
    notes: 'ハイブリッド素材'
  },

  // === Pulsar ===
  {
    id: 'pulsar-paracontrol-v2',
    name: 'Paracontrol V2',
    brand: 'Pulsar',
    friction: 1.10,
    type: 'control'
  },
  {
    id: 'pulsar-parabreak',
    name: 'Parabreak',
    brand: 'Pulsar',
    friction: 0.80,
    type: 'speed'
  },

  // === LGG ===
  {
    id: 'lgg-saturn',
    name: 'Saturn',
    brand: 'Lethal Gaming Gear',
    friction: 0.85,
    type: 'balanced'
  },
  {
    id: 'lgg-venus',
    name: 'Venus',
    brand: 'Lethal Gaming Gear',
    friction: 1.05,
    type: 'control'
  },

  // === X-raypad ===
  {
    id: 'xraypad-aqua-control-ii',
    name: 'Aqua Control II',
    brand: 'X-raypad',
    friction: 1.00,
    type: 'balanced',
    notes: '人気のバランスパッド'
  },
  {
    id: 'xraypad-aqua-control-plus',
    name: 'Aqua Control+',
    brand: 'X-raypad',
    friction: 1.15,
    type: 'control'
  }
]

export const getMousepadById = (id: string): Mousepad | undefined => {
  return mousepads.find(pad => pad.id === id)
}

export const getMousepadsByBrand = (brand: string): Mousepad[] => {
  return mousepads.filter(pad => pad.brand === brand)
}

export const brands = [...new Set(mousepads.map(pad => pad.brand))]

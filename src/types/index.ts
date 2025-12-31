export interface Game {
  id: string
  name: string
  yaw: number // degrees per count (sens=1での1カウントあたりの回転角度)
  defaultSens: number
  sensRange: { min: number; max: number; step: number }
  notes?: string
}

export interface Mousepad {
  id: string
  name: string
  brand: string
  friction: number // 相対摩擦係数 (1.0 = 基準)
  type: 'speed' | 'control' | 'balanced'
  notes?: string
}

export interface ConversionInput {
  sourceGame: string
  sourceSens: number
  sourceDpi: number
  targetGame: string
  targetDpi: number
  sourceMousepad?: string
  targetMousepad?: string
  sourceFriction?: number // カスタム入力用
  targetFriction?: number // カスタム入力用
}

export interface ConversionResult {
  targetSens: number
  cm360: number
  inch360: number
  frictionAdjustedSens?: number
  frictionAdjustedCm360?: number
}

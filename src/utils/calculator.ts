import type { ConversionInput, ConversionResult, Game } from '../types'
import { getGameById } from '../data/games'
import { getMousepadById } from '../data/mousepads'

/**
 * cm/360を計算する
 *
 * @param sens - ゲーム内感度
 * @param dpi - マウスDPI
 * @param yaw - ゲームのyaw値
 * @returns cm/360 (360度回転に必要なマウス移動距離)
 */
export const calculateCm360 = (sens: number, dpi: number, yaw: number): number => {
  // cm/360 = (360 * 2.54) / (DPI * sens * yaw)
  return (360 * 2.54) / (dpi * sens * yaw)
}

/**
 * cm/360をinch/360に変換
 */
export const cm360ToInch360 = (cm360: number): number => {
  return cm360 / 2.54
}

/**
 * cm/360から目標ゲームの感度を計算
 *
 * @param cm360 - 目標のcm/360
 * @param dpi - マウスDPI
 * @param yaw - ゲームのyaw値
 * @returns 感度値
 */
export const calculateSensFromCm360 = (cm360: number, dpi: number, yaw: number): number => {
  // sens = (360 * 2.54) / (cm360 * DPI * yaw)
  return (360 * 2.54) / (cm360 * dpi * yaw)
}

/**
 * 摩擦係数による補正を適用
 *
 * パッドAからパッドBへ変更時:
 * - パッドAが滑りやすい(friction小) → パッドBが止まりやすい(friction大)
 *   → 同じ体感にするにはsensを上げる必要がある
 *
 * 補正後sens = 元sens × (元friction / 新friction)
 */
export const applyFrictionAdjustment = (
  sens: number,
  sourceFriction: number,
  targetFriction: number
): number => {
  return sens * (sourceFriction / targetFriction)
}

/**
 * ゲーム間感度変換を行う
 */
export const convertSensitivity = (input: ConversionInput): ConversionResult | null => {
  const sourceGame = getGameById(input.sourceGame)
  const targetGame = getGameById(input.targetGame)

  if (!sourceGame || !targetGame) {
    return null
  }

  // 1. 元の設定からcm/360を計算
  const cm360 = calculateCm360(input.sourceSens, input.sourceDpi, sourceGame.yaw)
  const inch360 = cm360ToInch360(cm360)

  // 2. 目標ゲームでの基本感度を計算
  const targetSens = calculateSensFromCm360(cm360, input.targetDpi, targetGame.yaw)

  // 3. 摩擦係数補正を計算（パッド変更がある場合）
  let frictionAdjustedSens: number | undefined
  let frictionAdjustedCm360: number | undefined

  const sourceFriction = getEffectiveFriction(input.sourceMousepad, input.sourceFriction)
  const targetFriction = getEffectiveFriction(input.targetMousepad, input.targetFriction)

  if (sourceFriction !== undefined && targetFriction !== undefined && sourceFriction !== targetFriction) {
    frictionAdjustedSens = applyFrictionAdjustment(targetSens, sourceFriction, targetFriction)
    // 補正後の実効cm/360も計算
    frictionAdjustedCm360 = calculateCm360(frictionAdjustedSens, input.targetDpi, targetGame.yaw)
  }

  return {
    targetSens,
    cm360,
    inch360,
    frictionAdjustedSens,
    frictionAdjustedCm360
  }
}

/**
 * プリセットまたはカスタム入力から有効な摩擦係数を取得
 */
const getEffectiveFriction = (
  mousepadId?: string,
  customFriction?: number
): number | undefined => {
  if (customFriction !== undefined && customFriction > 0) {
    return customFriction
  }
  if (mousepadId) {
    const mousepad = getMousepadById(mousepadId)
    return mousepad?.friction
  }
  return undefined
}

/**
 * 感度値を適切な精度でフォーマット
 */
export const formatSens = (sens: number, game: Game): string => {
  // ゲームのstepに基づいて精度を決定
  const decimalPlaces = Math.max(0, -Math.floor(Math.log10(game.sensRange.step)))
  return sens.toFixed(decimalPlaces)
}

/**
 * cm/360をフォーマット
 */
export const formatCm360 = (cm360: number): string => {
  return cm360.toFixed(2)
}

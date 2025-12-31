# Mouse Sensitivity Converter

## 概要
ゲーム間のマウス感度変換 + マウスパッド摩擦係数を考慮した体感補正ツール

## 機能要件

### 1. ゲーム間感度変換
- **変換基準**: cm/360（360度回転に必要なマウス移動距離）
- **DPI対応**: DPI変更時のsens値も自動計算
- **対応ゲーム**:
  - Valorant (0.1 = 3.181 cm/360 @ 800DPI)
  - CS2 (sensitivity値)
  - Apex Legends
  - Overwatch 2
  - Rainbow Six Siege
  - Fortnite
  - Call of Duty (Warzone/MW)
  - その他追加可能な設計

### 2. マウスパッド摩擦係数補正
- **プリセット**: 主要マウスパッドの摩擦係数データ
  - Artisan (飛燕, 零, 紫電改 等)
  - その他人気パッド（QcK, Hayate Otsu等）
- **カスタム入力**: 任意の摩擦係数を入力可能
- **体感変換**: パッドAからパッドBへ変更時、同じ体感を維持するための補正値を算出

### 3. UI要件
- 変換元ゲーム/sens/DPI入力
- 変換先ゲーム選択
- パッド選択（プリセット or カスタム）
- 結果表示（変換後sens + cm/360表示）

## 技術スタック
- React + TypeScript
- Vite
- Tailwind CSS
- 状態管理: React hooks（zustand検討）

## 計算式

### cm/360計算
```
cm/360 = (360 / sens) * (2.54 / DPI) * yaw値
```
※yaw値はゲームごとに異なる（Valorant: 0.07, CS2: 0.022等）

### 摩擦係数補正
```
補正後sens = 元sens * (元パッド摩擦係数 / 新パッド摩擦係数)
```
※摩擦が高い→低いパッドへ: sensを下げる
※摩擦が低い→高いパッドへ: sensを上げる

## ディレクトリ構成（予定）
```
src/
├── components/
│   ├── GameSelector.tsx
│   ├── SensitivityInput.tsx
│   ├── MousepadSelector.tsx
│   └── ResultDisplay.tsx
├── data/
│   ├── games.ts          # ゲームごとのyaw値等
│   └── mousepads.ts      # パッドの摩擦係数
├── utils/
│   └── calculator.ts     # 変換計算ロジック
├── App.tsx
└── main.tsx
```

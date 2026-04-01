# Warikan App

このフォルダは、Expo を使った iPhone 向けアプリのプロジェクトです。

## できること

- 合計金額を入力
- 人数を入力
- `1円 / 10円 / 100円` 単位を選ぶ
- 1人あたりの金額を計算する

## TestFlight へ進めるために必要なもの

1. Apple Developer Program の加入
2. Expo アカウント
3. この Windows PC 上での EAS CLI 実行

## まずやること

1. Expo にログインする
```powershell
npm run eas:login
```

2. EAS Build の設定を作る
```powershell
npm run eas:configure
```

3. TestFlight 向けの iOS ビルドを作る
```powershell
npm run build:ios
```

4. ビルドができたら App Store Connect に送る
```powershell
npm run submit:ios
```

## 補足

- `production` プロファイルは `App Store / TestFlight` 向けです。
- `preview` プロファイルは社内確認向けです。
- 途中で Apple 側のログインや連携が止まったら、その画面の文言を貼ってください。そこから一緒に進めます。

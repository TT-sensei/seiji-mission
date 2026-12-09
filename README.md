# 政治ミッション

**その仕事、だれの役割？ 60秒で見きわめろ。**

小学6年社会「国の政治のしくみ」「地方公共団体のはたらき」を、短い問題にテンポよく答えるスピードチャレンジ型の学習ゲームです。

## 遊び方

- **国のしくみ**：国会・内閣・裁判所・天皇の役割を判断
- **地方のしごと**：国・県・市町村の役割を判断
- **総合ミックス**：両方の問題からランダム出題
- 1回60秒。正解で得点、連続正解でコンボボーナス
- 間違えた問題は結果画面から特訓できる
- 記録・ミッション進捗・バッジはブラウザ内に保存

## 技術構成

HTML / CSS / Vanilla JavaScript。ビルド、APIキー、外部データベースは使いません。GitHub Pages向けの静的構成で、mainブランチ直下の `index.html` を配信する設定で動作します。

- [edu-components](https://github.com/TT-sensei/edu-components)：出題、採点、コンボ、60秒チャレンジ、記録、保存、間違い直し
- [edu-effects](https://github.com/TT-sensei/edu-effects)：学習UI、正誤、コンボの視覚表現
- [edu-assets](https://github.com/TT-sensei/edu-assets)：獲得バッジ
- [navi-character-](https://github.com/TT-sensei/navi-character-)：6人の集合画像、場面に応じたナビキャラ

共通資産の詳細仕様を教材側へ複製せず、公開カタログと各リポジトリの正本を参照します。効果音は使用していません。

## 問題の構成・監修メモ

政治のしくみは日本国憲法、地方公共団体の役割は地方自治法と自治体の公式資料をもとに、学習者向けに言い換えています。

- [日本国憲法（e-Gov法令検索）](https://laws.e-gov.go.jp/law/321CONSTITUTION)
- [地方自治法（e-Gov法令検索）](https://laws.e-gov.go.jp/law/322AC0000000067)
- [地方公務員（行政事務）— 職業情報提供サイト](https://shigoto.mhlw.go.jp/User/Occupation/Detail/139)
- [国・県・市町村の違い — 千葉県資料](https://www.pref.chiba.lg.jp/jinji/ninyou/documents/setumeikai4-9jidouhukushi.pdf)

地方の仕事は、自治体の規模や制度によって担当が異なる場合があります。そのため、問題文では「県立」「市町村立」「市道」など、担当が分かる条件をできるだけ明確にしています。政令指定都市などでは県と市の役割分担に例外があります。

## 利用・表示

- ナビキャラ画像・バッジ画像は各資産リポジトリのライセンスに従い、公開済みの軽量WebPを参照しています。
- 教材の問題文・解説は本リポジトリで管理します。
- 記録は使用中のブラウザ内に保存されます。端末間同期はありません。

© 2026 TT-sensei

## 資産の帰属表示・ライセンス

- 共通ロジック：TT-sensei / [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0)
- 共通UI・演出CSS：TT-sensei / [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0)
- ナビキャラ・集合イラスト：© 2026 TT-sensei / [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- 学習用バッジ画像：© 2026 TT-sensei / [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)

画像素材は加工・再配布せず、各資産リポジトリのWeb用画像を参照しています。利用条件は各リポジトリのLICENSEも確認してください。

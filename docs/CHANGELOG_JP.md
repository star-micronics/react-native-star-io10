- [English](../CHANGELOG.md)

# 変更履歴

## 1.15.1 (2026/12/22)

#### 修正

* mPOPでバーコードを1回読み取ったときに、`InputDeviceDelegate.onDataReceived`が同じデータで繰り返し呼び出されることがある問題を修正

## 1.15.0 (2026/11/30)

#### 追加

* mC-Label2 (ファームウェア Ver 3.0以降) で利用可能な、縦1.41倍フォントを設定するAPIを追加
  * Enum `BaseMagnification.X1_41_Height`
* `StarPrinter`クラスのメソッドの引数として利用する、以下のOptionsクラスを追加
  * `OpenOptions`
  * `PrintOptions`
  * `SpoolPrintOptions`
  * `GetStatusOptions`
  * `GetSpoolJobStatusOptions`
  * `GetSpoolJobStatusListOptions`
  * `GetStarConfigurationOptions`
  * `SetStarConfigurationOptions`
* プリンターが用紙切れやカバーオープンなどのエラー状態でも、プリンターにデータを送信可能にするためのプロパティを追加
  * `PrintOptions.enableCheckStatus`
* 印刷処理の進捗、エラー、プリンターが印刷可能になるまでの待機を通知するAPIを追加
  * `StarPrinter.printProgressDelegate`
  * `PrintProgressDelegate`
  * Enum `PrintProgressStep`
  * `PrintOptions.requestId` : 通知に含める識別子を指定可能
* ファームウェア更新の状態を表すEnum `FirmwareUpdateStep`に値 (`Transmitting10Percent`〜`Transmitting90Percent`) を追加し、より詳しい進捗を確認可能
* 端末のメモリを確保できなかったことを表すエラーを追加
  * `StarIO10MemoryAllocationFailedError`

#### 変更

* パッケージの`src`ディレクトリに含まれるファイルを、TypeScriptのソースファイル (`.ts`) から、ビルド済みのJavaScriptファイル (`.js`) と型定義ファイル (`.d.ts`) に変更
* React Nativeのバージョンを0.88.0に更新
* Android : 以下のAPIで印刷データを生成する際のメモリ使用量を削減
  * `PrinterBuilder.actionPrintImage`
  * `PageModeBuilder.actionPrintImage`
  * `DisplayBuilder.actionShowImage`

#### 廃止予定

* 以下のAPIを非推奨に設定 : これらは、2028年11月以降の機能追加のリリースで削除する予定です
  * `StarPrinter.openTimeout`
  * `StarPrinter.getStatusTimeout`
  * `StarPrinter.printTimeout`
  * `StarPrinter.template`
  * `StarPrinter.starConfigurationTimeout`
  * `StarPrinter.getStarConfiguration(password: string | undefined)`
* `src`のディレクトリ構成を変更。以前のファイルパス (例: `react-native-star-io10/src/StarXpandCommand/...`) から直接importすることを非推奨とし、これらのパスは将来のバージョンで削除する予定です。パッケージルート (`react-native-star-io10`) からimportしてください。

#### 修正

* 以下のAPIで印刷データを生成する際、画像処理のためのメモリ確保に失敗した場合にクラッシュする問題を修正 : 本バージョンより、左記ケースでは、`StarPrinter.print()`で`StarIO10MemoryAllocationFailedError`が発生します。印刷データをテンプレートとして指定した場合も同様です
  * `PrinterBuilder.actionPrintImage`
  * `PageModeBuilder.actionPrintImage`
  * `DisplayBuilder.actionShowImage`
* `StarIO10Logger` クラスでログ収集中に、約2.5MB以上のデータを一度にプリンターへ送信すると、StarIO10ライブラリが提供するAPIが応答しなくなることがある問題を修正

#### 変更の予告

* Android : StarIO10ライブラリのkotlinバージョンは、次回以降のアップデート時に[AGP組み込みのkotlinバージョン](https://developer.android.com/build/migrate-to-built-in-kotlin)となる予定です。

## 1.14.0 (2026/9/15)

#### 追加

* プリンターのメンテナンス情報を取得・リセットするAPIを追加
  * `StarPrinterSetting`の`maintenance`プロパティ
  * `StarPrinterSettingMaintenance`
  * `MaintenanceInformationType`

#### 変更

* サンプルアプリの`react-native-star-io10`の依存解決を`file:`から`link:`に変更

#### 修正

* `buffer`モジュールが推移的にのみ解決されており、依存関係によってはビルドエラーとなる可能性があった問題を修正。`buffer`をパッケージのdependenciesに明示的に追加しました。
* `verbatimModuleSyntax`有効時にライブラリのビルドが失敗する問題を修正（`EventSubscription`を型のみのインポートに変更） [#156](https://github.com/star-micronics/react-native-star-io10/issues/156)

#### 破壊的な変更

* react-native-star-io10でのWindows (UWP) サポートを終了し、関連コードを削除しました。詳細は[こちら](https://github.com/star-micronics/react-native-star-io10/wiki/FAQ#windows-regarding-the-discontinuation-of-windows-uwp-support)をご参照ください。新しいWindows用SDKとして、[StarXpand SDK for Windows](https://github.com/star-micronics/Starlabs-StarXpand-SDK-Windows) を提供しています。

## 1.13.0 (2026/7/10)

#### 追加

* Bluetooth LE通信用情報取得API (`StarPrinterInformationBluetoothLE`) に`rssi`プロパティを追加 (Windowsを除く)
* デバイス検索用API (`StarDeviceDiscoveryManager`) に、同じデバイスに対する発見通知 (`onPrinterFound`) を繰り返し行えるようにするプロパティ`isEnabledFindSameDevice`を追加

#### 破壊的な変更の予告

* react-native-star-io10によるWindows (UWP) プラットフォームのサポートは、本バージョンにて終了予定です。次の機能アップデートリリースで削除されます。詳細は[こちら](https://github.com/star-micronics/react-native-star-io10/wiki/FAQ#windows-regarding-the-discontinuation-of-windows-uwp-support)をご参照ください。

## 1.12.1 (2026/05/22)

#### 追加

* Android : JNIによる呼び出し箇所のPAC/BTI対応

#### 修正

* 接続先のLANプリンターが他ホストデバイスから利用されていて接続できなかったとき、`StarPrinter.errorDetail`に格納される接続失敗要因が`StarIO10InUseError`にならないことがある問題を修正
* Android : LAN通信を可能とするアドレス範囲の制限を解除 [#56](https://github.com/star-micronics/StarXpand-SDK-Android/issues/56)

## 1.12.0 (2026/03/31)

#### 追加

* MCD10UEWB(mC-Connect Drawer)、およびCD5に対応
* mC-Label2のBluetooth Low Energy (BluetoothLE) インターフェイス通信に対応
* StarPrinterクラスにバイナリデータ送受信API (`write()` / `read()`) を追加
* 以下APIに2個目の外部機器駆動用ポート対応を追加
  * 詳細ステータス取得API (`StarPrinterStatusDetail`)
  * キャッシュドロアーチャネル (`stario10.starxpandcommand.drawer.Channel`)
  * ブザーチャネル (`stario10.starxpandcommand.buzzer.Channel`)
* キャッシュドロアーのステータスイベント取得API (`DrawerDelegate`) に、接続状態などの詳細情報取得機能を追加
* LAN通信用情報取得API (`StarPrinterInformationLan`) に`uniqueId`プロパティを追加
* Bluetooth Low Energy通信用情報取得API (`StarPrinterInformationBluetoothLE`)に`deviceName`プロパティを追加

#### 変更

* React Native のバージョンを0.84.1に更新
* React Native for Windows のバージョンを0.81.4に更新
* Android: 最低サポートOSバージョンを10から11に変更
* Windows: 最低サポートOSバージョンをWindows 10から11に変更

#### 修正

* インターフェイス自動切り替え機能 (デフォルトで有効)が有効の場合、まれにLANインターフェイス通信が失敗する不具合を修正
* インターフェイス自動切り替え機能が無効の場合、LANインターフェイス通信で切断直後に再接続を行うと、まれに通信が失敗する不具合を修正 (iOS)

## 1.10.3 (2025/12/24)

* package.json中のpeerDependenciesのバージョン指定を改善 [#149](https://github.com/star-micronics/react-native-star-io10/issues/149)

## 1.10.2 (2025/12/08)

* Android : USBプリンター(Android Open Accessory)との通信がまれに失敗することがある問題を修正 [#49](https://github.com/star-micronics/StarXpand-SDK-Android/issues/49)
* Android : USBプリンターを検索する際、USB権限がないとクラッシュする問題を修正 [#52](https://github.com/star-micronics/StarXpand-SDK-Android/issues/52)
* iOS : "useFrameworks"指定時のビルドエラーを修正 [#147](https://github.com/star-micronics/react-native-star-io10/issues/147)

## 1.10.1 (2025/10/31)

* Android : USBプリンター(USB Printer Class)との通信がまれに失敗することがある問題を修正 [#49](https://github.com/star-micronics/StarXpand-SDK-Android/issues/49)

## 1.10.0 (2025/7/14)

* プリンターファームウェアの更新を行うAPIを追加
* 以下のプリンター機種をメンテナンスサポートとして対応
  * TSP100LAN
  * TSP100ECO (Androidのみ)
  * TSP650II (LAN : IFBD-HE05)
  * SP700 (LAN : IFBD-HE06)
* 詳細ステータス取得API (StarPrinterStatusDetail)にプロパティを追加
* PrinterBuilder actionSeparatorFeed()メソッドの対応機種を追加
* Android : ネイティブライブラリの16KBページサイズのサポート
* Android : StarIO10Loggerによるログ保存のパフォーマンス改善
* 不具合修正
  * Android : actionPrintImage()メソッドのパフォーマンス改善
  * Android : 権限がない状態でBluetoothプリンターの検索を行うとクラッシュする
  * Android : 位置情報権限のコンフリクト [#140](https://github.com/star-micronics/react-native-star-io10/issues/140)
  * StarXpandCommandBuilder APIのパラメータの指定によっては、StarPrinter.print()メソッドでクラッシュする
  * iOS : Bluetooth, USBインターフェイス通信に関する不具合を修正

## 1.9.0 (2025/05/19)

* mC-Label2 に対応
* ブラックマークやダイカットラベル紙等のギャップ単位で用紙送りを実行するactionSeparatorFeedメソッドを追加
* 基本印字サイズを設定するstyleBaseMagnificationメソッドを追加
* mC-Label2（300dpiモデル）用の[Printing Samples](../example/samples/printing_samples/README.md)を追加
* サンプルアプリでCheckBoxからPressableを使うよう変更
* React Native のバージョンを0.78.2に更新
* React Native for Windows のバージョンを0.78.4に更新
* iOS: 最低サポートOSバージョンを13から15.1に変更
* Android: 最低サポートOSバージョンを9から10に変更
* Android: Android16 に対応（プラットフォーム安定版で動作確認）
* 不具合修正
  * TSP650II、TSP700II、TSP800II、SP700、TUP500のLAN I/Fでオンライン復帰直後（PrinterDelegateのonReady()が呼ばれた時）のStarPrinter.print()の実行がまれに失敗する問題を修正

## 1.8.0 (2024/11/01)

* TSP100IV-UEWB およびTSP100IV-UEWB SK に対応
* プリンターの詳細情報を取得するAPIを追加
  * StarPrinterInformationのdetailプロパティ
  * StarPrinterInformationDetail
  * StarPrinterInformationLan
  * StarPrinterInformationBluetooth
  * StarPrinterInformationBluetoothLE
  * StarPrinterInformationUsb
* エラーの詳細情報を取得するAPIを追加
  * StarPrinterのerrorDetailプロパティ
  * StarIO10ErrorDetail
* 不具合修正
  * Xcode16とiOS18の組み合わせで、LAN経由でプリンターの検索・通信に失敗する問題を修正 [#124](https://github.com/star-micronics/react-native-star-io10/issues/124)

## 1.7.0 (2024/06/24)

* BSC10II に対応
* CutTypeのenumにTearOff（ティアバーまで用紙送り）を追加
* Printer.InternationalCharacterTypeのenumにIndiaを追加
* サンプルアプリでクラスコンポーネントから関数コンポーネントを使うよう変更
* サンプルアプリでPickerからCheckBoxを使うよう変更
* React Native のバージョンを0.73.8に更新
* React Native for Windows のバージョンを0.73.13に更新
* iOS/Windows: autoSwitchInterfaceがfalseの場合、既に他端末がopen済みのLANプリンターに対してStarPrinter.open()を実行したとき、すぐにStarIO10InUseErrorをスローするよう変更
* 不具合修正
  * iOS: 複数台のプリンターに対して同時に印刷処理を実行した場合に、まれにクラッシュする問題を修正
  * minifyオプションを有効にしてアプリのbundleを生成したとき、StarIO10Errorのサブクラスのnameプロパティの値がクラス名の文字列となるよう修正
  * iOS: 実際にはiOS端末がネットワークに接続されていても、まれにStarIO10IllegalDeviceStateError(message: "Network Unavailable.")がスローされることがある問題を修正

## 1.6.1 (2024/03/27)

* 不具合修正
  * iOS: Apple社のApp Reviewに従い、`react-native-star-io10`のプライバシーマニフェストファイルを修正（Required Reason APIは使用していません）
* React Native のバージョンを0.73.6に更新
* React Native Windows のバージョンを0.73.11に更新

## 1.6.0 (2024/02/09)

* POP10CBI に対応
* テンプレート印刷APIを追加
* サンプルアプリにテンプレート印刷画面を追加
* 文字数指定APIを追加
* Unicodeあいまい文字全半角設定APIを追加
* インターフェイス自動切り替え機能をデフォルト有効に変更
* インターフェイス自動切り替え機能の切り替え速度を改善
* テンプレート印刷APIを使った印刷パターンのサンプルを複数追加
* Apple社の指針に従い、`react-native-star-io10`にプライバシーマニフェストファイルを追加（Required Reason APIは使用していません）
* React Native のバージョンを0.73.2に更新
* React Native for Windows のバージョンを0.73.4に更新
* Android: Android14 に対応
* iOS: use_frameworks! に対応 [#90](https://github.com/star-micronics/react-native-star-io10/issues/90)
* 使用していないimportと変数を削除 [#107](https://github.com/star-micronics/react-native-star-io10/pull/107)

## 1.5.0 (2023/10/27)

* MCP31CI/CBI に対応
* 印刷データ生成の高速化
* iOS/Android: テキストデータからレシート画像を生成するサンプルを追加

* 不具合修正
  * iOS/Windows: 異なるセグメントのネットワークのプリンターにIPアドレス指定で印刷できるよう修正
  * `DocumentBuilder.addPrinter()`で設定した装飾（styleで始まるメソッド）が、メソッド終了時に解除されない問題を修正

## 1.4.0 (2023/09/08)

* TSP100IV SK に対応
* React Native のバージョンを0.72.4に更新
* React Native for Windows のバージョンを0.72.7に更新
* iOS: 最低サポートOSバージョンを12から13に変更
* Android: 最低サポートOSバージョンを6から9に変更
* Windows: 最低サポートOSバージョンをWindows 10 1909から22H2に変更
* Android/Windows: SM-L200のBluetoothモジュール情報を更新

## 1.3.0 (2023/05/29)

* Xcode14.3においてexampleアプリがビルドできない問題を修正するため、React Native のバージョンを0.71.6に更新([詳細](https://github.com/facebook/react-native/issues/36739))
* Windowsにおいて、x86アーキテクチャ向けビルドに失敗する問題とReact Native CodeGenのビルドに失敗する問題を解消するため、React Native for Windows のバージョンを0.71.6に更新

## 1.3.0 (2023/03/31)

* mC-Label3 に対応
* SM-S210i/SM-S230i/SM-T300i/SM-T400iのBluetooth変更に伴い必要な内部処理を追加
* React Native のバージョンを0.71.4に更新
* スプーラー機能APIを追加
* ページモードAPIを追加
* Star Configuration設定・読み込みAPIを追加
* 詳細ステータス取得APIを追加
* exampleにスプーラー機能の印刷サンプルと、ラベル用の印刷パターンのサンプルを複数追加
* iOS: Xcode 14に対応
  * Appleの指針に基づき、Bitcodeを含まないように変更
* Windows: Visual Studio 2022に対応
* Windows: StarDeviceDiscoveryManagerクラスを利用した際かつ、一部のプリンター(TSP100IIIBI、mPOP、mC-Print2/3、mC-Label3、SM-L200/300)のBluetoothデバイス名が初期値の場合において、モデルを推定し取得できる仕様を追加

* 不具合修正
  * インスタンス生成直後のBuilderをaddすると、コマンド生成が行われない問題を修正 [#72](https://github.com/star-micronics/react-native-star-io10/issues/72)

  * Android
    * 検索の実行中にまれにクラッシュする問題を修正
    * 特定の端末においてUSBで印刷に失敗することがあり、失敗後はUSBケーブルの挿抜を行わないと復帰しない問題を修正

## 1.2.0 (2022/05/10)

* POP10CI に対応
* SM-L200のBluetoothモジュール情報を新規追加
* React Native のバージョンを0.67.2に更新
* Android: StarDeviceDiscoveryManagerクラスを利用した際かつ、一部のプリンター(TSP100IIIBI、mPOP、mC-Print2/3、SM-L200/300)のBluetoothデバイス名が初期値の場合において、モデルを推定し取得できる仕様を追加
* Android: 不要な部分まで難読化されないように修正
* Windows: Microsoft Storeからインストールしたアプリにおいて、本ライブラリのいずれかのAPI呼び出しによりクラッシュする問題を修正

## 1.1.0 (2021/11/19)

* TSP100IV に対応
* React Native のバージョンを0.66に更新
* 使用するライブラリの更新
* 印刷速度の高速化
* TypeScript用の型定義ファイルを追加
* iOS: Xcode 13 に対応
* iOS: Apple Silicon Mac上のiOSシミュレーターに対応
* Android: JCenter廃止への対応
* 不具合修正
  * iOS
    * アプリ終了時にStarLoggerクラスがクラッシュする問題を修正
    * LANプリンター検索中にメモリ使用量が増加し続ける問題を修正
    * StarDeviceDiscoveryManagerクラスのstartDiscoveryメソッドが、検索開始後にネットワークに参加したプリンターを検出できない問題を修正
    * 実機ビルド時、StarIO10からシミュレータ用バイナリを除外する処理を追加
    * 内部処理改善
  * Android
    * USBアクセスを求めるダイアログにて、数秒間放置するかキャンセルを選択するとクラッシュする問題を修正
    * StarDeviceDiscoveryManagerクラスのstartDiscoveryメソッドが、検索開始後にネットワークに参加したプリンターを検出できない問題を修正
    * Android 12にてUSB通信をする際のAndroid OS仕様変更に対応

* example (Android:1.0.1)
    * Android 12をターゲットとする場合の新しいBluetooth権限に対応

## 1.0.0 (2021/05/14)

* example (iOS:1.0.1)
    * Xcode12.5において、ビルドができない不具合を修正。([詳細](https://github.com/facebook/react-native/issues/31480))

## 1.0.0 (2021/03/28)

* 初回リリース

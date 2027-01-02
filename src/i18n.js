// One entry per language: it fills the language menu, and `text` below needs the same key
export const languages = { en: 'English', ko: '한국어', ja: '日本語', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文', es: 'Español', fr: 'Français', de: 'Deutsch', 'pt-BR': 'Português (Brasil)' };

export const text = {
  en: {
    title: 'MealKit Engine: a fast 3D multiplayer game engine',
    description: 'A free, open source C++ engine and editor for 3D multiplayer games. Runs well on integrated graphics.',
    skip: 'Skip to content', menu: 'Menu', language: 'Language',
    nav: { learn: 'Learn more', download: 'Download', docs: 'Docs', modules: 'Modules' },
    hero: { h1: ['Fast 3D multiplayer,', 'no gaming PC needed'], lead: ['MealKit Engine', ' is a free C++ engine and editor for games where everyone shares the same match.'], note: 'Open source, in beta for Windows and Linux. macOS, browser, Android and iOS are experimental.', alt: 'Three players on a grassy hill in the co-op sample game' },
    learn: {
      title: 'Learn more about MealKit Engine', description: 'What MealKit Engine can do, what its tools look like, and how to begin.',
      lead: 'How fast it runs, and the tools you build with.', tutorial: 'Read the tutorial',
      facts: [['2.8 ms', 'per frame on integrated graphics'], ['8 bytes', 'of input per player, per tick'], ['About 20 MB', 'for a whole co-op game on Linux'], ['24 engine modules', 'each in its own repository']],
      how: 'Frame time measured on an Intel Core Ultra 5 125U at 1280×720 on Linux, with 2,003 moving boxes.',
    },
    viewer: { h2: 'Look inside', tabs: { edit: 'Edit', scenes: 'Scenes', ui: 'Game UI', sound: 'Sound', fx: 'Effects' },
      alt: { edit: 'MkEditor with a scene open', scenes: 'A sample level in MkRender with its character selected', ui: 'A game screen in the MkUI designer', sound: 'Sound events in MkAudio', fx: 'A particle effect in MkFx' } },
    footer: { label: 'Community and project', releases: 'Release notes', forum: 'Discussions', bug: 'Report a bug', contribute: 'Contribute', security: 'Security', license: 'MIT license' },
    dl: {
      title: 'Download MkManager', description: 'Download MkManager for Windows and Linux. It installs the engine, the editor and the tools. Free, MIT.',
      lead: 'One app installs the engine, the editor and every tool.', pick: 'Operating system', get: 'Download for {os}', copy: 'Copy the SHA-256', copied: 'Copied', how: 'How to install',
      mac: 'macOS support is experimental and there is no macOS download. You can build MealKit Engine from source.',
      experimental: 'macOS, browser, Android and iOS support is experimental: it may have faults that Windows and Linux do not.', phone: 'MkManager runs on a Windows or Linux computer, not on a phone or tablet.',
      steps: {
        windows: ['Unzip the file and run <code>MkManager.exe</code> (<code>MealKitManager.exe</code> before version 0.8).', 'In <b>Settings › Engines</b>, install an engine.', 'Create or open a project.'],
        linux: ['Unzip the file and run <code>./MkManager</code> (<code>./MealKitManager</code> before version 0.8) from a terminal.', 'In <b>Settings › Engines</b>, install an engine.', 'Create or open a project.'],
      },
      needs: { windows: 'Needs Windows 10 or 11 (x64) and DirectX 12 graphics with Shader Model 6.6.', linux: 'Needs x64 Linux (tested on Ubuntu) and a graphics driver with Vulkan 1.1 and descriptor indexing.' },
    },
    missing: { h1: 'Page not found', p: 'This page has moved or never existed.', button: 'Go to the home page' },
  },
  ko: {
    title: 'MealKit Engine: 빠른 3D 멀티플레이 게임 엔진',
    description: '3D 멀티플레이 게임을 위한 무료 오픈 소스 C++ 엔진과 에디터. 내장 그래픽에서도 잘 돌아갑니다.',
    skip: '본문으로 건너뛰기', menu: '메뉴', language: '언어',
    nav: { learn: '자세히 보기', download: '다운로드', docs: '문서', modules: '모듈' },
    hero: { h1: ['게이밍 PC 없이도', '빠른 3D 멀티플레이'], lead: ['MealKit Engine', '은 모두가 같은 매치를 함께하는 게임을 위한 무료 C++ 엔진과 에디터입니다.'], note: '오픈 소스, Windows와 Linux용 베타. macOS, 브라우저, Android, iOS는 실험적 지원입니다.', alt: '협동 샘플 게임의 풀밭 언덕에 있는 세 명의 플레이어' },
    learn: {
      title: 'MealKit Engine 더 알아보기', description: 'MealKit Engine으로 할 수 있는 일과 도구의 모습, 시작하는 방법.',
      lead: '얼마나 빠른지, 어떤 도구로 만드는지 살펴보세요.', tutorial: '튜토리얼 읽기',
      facts: [['2.8 ms', '내장 그래픽에서 한 프레임'], ['8바이트', '플레이어당 틱마다 보내는 입력'], ['약 20MB', 'Linux용 협동 게임 전체 크기'], ['엔진 모듈 24개', '각각의 저장소로 분리']],
      how: '프레임 시간은 Intel Core Ultra 5 125U, 1280×720, Linux에서 움직이는 상자 2,003개로 측정했습니다.',
    },
    viewer: { h2: '둘러보기', tabs: { edit: '편집', scenes: '장면', ui: '게임 UI', sound: '사운드', fx: '이펙트' },
      alt: { edit: '장면을 연 MkEditor', scenes: '캐릭터를 선택한 MkRender의 샘플 레벨', ui: 'MkUI 디자이너의 게임 화면', sound: 'MkAudio의 사운드 이벤트', fx: 'MkFx의 파티클 이펙트' } },
    footer: { label: '커뮤니티와 프로젝트', releases: '릴리스 노트', forum: '토론', bug: '버그 신고', contribute: '기여하기', security: '보안', license: 'MIT 라이선스' },
    dl: {
      title: 'MkManager 다운로드', description: 'Windows와 Linux용 MkManager를 내려받으세요. 엔진, 에디터, 도구를 설치해 줍니다. 무료, MIT.',
      lead: '앱 하나로 엔진과 에디터, 모든 도구를 설치합니다.', pick: '운영체제', get: '{os}용 다운로드', copy: 'SHA-256 복사', copied: '복사됨', how: '설치 방법',
      mac: 'macOS 지원은 실험적이며 macOS용 다운로드는 없습니다. 소스에서 빌드할 수 있습니다.',
      experimental: 'macOS, 브라우저, Android, iOS 지원은 실험적입니다. Windows와 Linux에는 없는 결함이 있을 수 있습니다.', phone: 'MkManager는 휴대기기가 아닌 Windows나 Linux 컴퓨터에서 실행됩니다.',
      steps: {
        windows: ['압축을 풀고 <code>MkManager.exe</code>(0.8 이전 버전은 <code>MealKitManager.exe</code>)를 실행합니다.', '<b>설정 › 엔진</b>에서 엔진을 설치합니다.', '프로젝트를 만들거나 엽니다.'],
        linux: ['압축을 풀고 터미널에서 <code>./MkManager</code>(0.8 이전 버전은 <code>./MealKitManager</code>)를 실행합니다.', '<b>설정 › 엔진</b>에서 엔진을 설치합니다.', '프로젝트를 만들거나 엽니다.'],
      },
      needs: { windows: '필요: Windows 10/11 x64, Shader Model 6.6을 지원하는 DirectX 12 그래픽.', linux: '필요: x64 Linux(Ubuntu에서 확인), Vulkan 1.1과 descriptor indexing을 지원하는 그래픽 드라이버.' },
    },
    missing: { h1: '페이지를 찾을 수 없습니다', p: '옮겨졌거나 없는 페이지입니다.', button: '홈으로' },
  },
  "ja": {
    "title": "MealKit Engine: 高速な3Dマルチプレイゲームエンジン",
    "description": "3Dマルチプレイゲーム向けの無料・オープンソースのC++エンジンとエディター。内蔵グラフィックスでも快適に動きます。",
    "skip": "本文へスキップ",
    "menu": "メニュー",
    "language": "言語",
    "nav": {
      "learn": "詳しく見る",
      "download": "ダウンロード",
      "docs": "ドキュメント",
      "modules": "モジュール"
    },
    "hero": {
      "h1": [
        "ゲーミングPCがなくても",
        "高速な3Dマルチプレイ"
      ],
      "lead": [
        "MealKit Engine",
        "は、全員が同じマッチを共有するゲームのための無料のC++エンジンとエディターです。"
      ],
      "note": "オープンソース。WindowsとLinux向けベータ版。macOS、ブラウザー、Android、iOSは試験的な対応です。",
      "alt": "サンプル協力ゲームの丘にいる3人のプレイヤー"
    },
    "learn": {
      "title": "MealKit Engine の詳細",
      "description": "MealKit Engine でできること、ツールの画面、始め方。",
      "lead": "どのくらい速いか、どんなツールで作るかをご紹介します。",
      "tutorial": "チュートリアルを読む",
      "facts": [
        [
          "2.8 ms",
          "内蔵グラフィックスでの1フレーム"
        ],
        [
          "8バイト",
          "プレイヤーごと・ティックごとの入力"
        ],
        [
          "約 20 MB",
          "Linux版サンプルゲーム全体のサイズ"
        ],
        [
          "24 個のモジュール",
          "それぞれ独立したリポジトリ"
        ]
      ],
      "how": "フレーム時間は Intel Core Ultra 5 125U、1280×720、Linux で、動く箱2,003個の場面を計測したものです。"
    },
    "viewer": {
      "h2": "中を見る",
      "tabs": {
        "edit": "編集",
        "scenes": "シーン",
        "ui": "ゲームUI",
        "sound": "サウンド",
        "fx": "エフェクト"
      },
      "alt": {
        "edit": "シーンを開いた MkEditor",
        "scenes": "キャラクターを選択した MkRender のサンプルレベル",
        "ui": "MkUI デザイナーのゲーム画面",
        "sound": "MkAudio のサウンドイベント",
        "fx": "MkFx のパーティクルエフェクト"
      }
    },
    "footer": {
      "label": "コミュニティとプロジェクト",
      "releases": "リリースノート",
      "forum": "ディスカッション",
      "bug": "バグを報告",
      "contribute": "開発に参加",
      "security": "セキュリティ",
      "license": "MITライセンス"
    },
    "dl": {
      "title": "MkManager をダウンロード",
      "description": "WindowsとLinux用の MkManager。エンジン、エディター、ツールをインストールします。無料、MIT。",
      "lead": "1つのアプリで、エンジン、エディター、すべてのツールをインストールできます。",
      "pick": "OS",
      "get": "{os}版をダウンロード",
      "copy": "SHA-256をコピー",
      "copied": "コピーしました",
      "how": "インストール方法",
      "mac": "macOSは試験的な対応で、macOS版のダウンロードはありません。ソースからビルドできます。",
      "experimental": "macOS、ブラウザー、Android、iOSの対応は試験的です。WindowsとLinuxにはない不具合がある場合があります。",
      "phone": "MkManager はスマートフォンやタブレットではなく、WindowsまたはLinuxのパソコンで動きます。",
      "steps": {
        "windows": [
          "ファイルを展開して <code>MkManager.exe</code>(0.8より前のバージョンは <code>MealKitManager.exe</code>)を実行します。",
          "<b>設定 › エンジン</b> でエンジンをインストールします。",
          "プロジェクトを作成するか開きます。"
        ],
        "linux": [
          "ファイルを展開し、ターミナルで <code>./MkManager</code>(0.8より前のバージョンは <code>./MealKitManager</code>)を実行します。",
          "<b>設定 › エンジン</b> でエンジンをインストールします。",
          "プロジェクトを作成するか開きます。"
        ]
      },
      "needs": {
        "windows": "必要環境: Windows 10 / 11(x64)と、Shader Model 6.6 に対応した DirectX 12 グラフィックス。",
        "linux": "必要環境: x64 Linux(Ubuntuで確認)と、Vulkan 1.1 および descriptor indexing に対応したグラフィックスドライバー。"
      }
    },
    "missing": {
      "h1": "ページが見つかりません",
      "p": "このページは移動したか、存在しません。",
      "button": "ホームへ戻る"
    }
  },
  "zh-Hans": {
    "title": "MealKit Engine：快速的 3D 多人游戏引擎",
    "description": "用于 3D 多人游戏的免费开源 C++ 引擎和编辑器,在集成显卡上也能流畅运行。",
    "skip": "跳到正文",
    "menu": "菜单",
    "language": "语言",
    "nav": {
      "learn": "了解更多",
      "download": "下载",
      "docs": "文档",
      "modules": "模块"
    },
    "hero": {
      "h1": [
        "不需要游戏电脑",
        "也能跑快速的 3D 多人游戏"
      ],
      "lead": [
        "MealKit Engine",
        " 是一个免费的 C++ 引擎和编辑器，用来制作所有人共享同一场对局的游戏。"
      ],
      "note": "开源,Windows 和 Linux 测试版。macOS、浏览器、Android 和 iOS 为实验性支持。",
      "alt": "示例合作游戏中山丘上的三名玩家"
    },
    "learn": {
      "title": "进一步了解 MealKit Engine",
      "description": "MealKit Engine 能做什么、工具长什么样,以及如何开始。",
      "lead": "看看它有多快,以及用哪些工具制作。",
      "tutorial": "阅读教程",
      "facts": [
        [
          "2.8 ms",
          "集成显卡上的每帧耗时"
        ],
        [
          "8 字节",
          "每位玩家每个 tick 的输入"
        ],
        [
          "约 20 MB",
          "Linux 版完整示例游戏大小"
        ],
        [
          "24 个引擎模块",
          "各自位于独立的仓库"
        ]
      ],
      "how": "帧时间在 Intel Core Ultra 5 125U、1280×720、Linux 上以 2,003 个运动方块测得。"
    },
    "viewer": {
      "h2": "看看里面",
      "tabs": {
        "edit": "编辑",
        "scenes": "场景",
        "ui": "游戏 UI",
        "sound": "声音",
        "fx": "特效"
      },
      "alt": {
        "edit": "打开了场景的 MkEditor",
        "scenes": "在 MkRender 中选中角色的示例关卡",
        "ui": "MkUI 设计器中的游戏界面",
        "sound": "MkAudio 中的声音事件",
        "fx": "MkFx 中的粒子特效"
      }
    },
    "footer": {
      "label": "社区与项目",
      "releases": "版本说明",
      "forum": "讨论区",
      "bug": "报告问题",
      "contribute": "参与贡献",
      "security": "安全",
      "license": "MIT 许可证"
    },
    "dl": {
      "title": "下载 MkManager",
      "description": "下载适用于 Windows 和 Linux 的 MkManager。它会安装引擎、编辑器和工具。免费,MIT。",
      "lead": "一个应用即可安装引擎、编辑器和所有工具。",
      "pick": "操作系统",
      "get": "下载 {os} 版",
      "copy": "复制 SHA-256",
      "copied": "已复制",
      "how": "安装方法",
      "mac": "macOS 为实验性支持,没有 macOS 下载包。你可以从源代码构建。",
      "experimental": "macOS、浏览器、Android 和 iOS 的支持是实验性的,可能存在 Windows 和 Linux 上没有的问题。",
      "phone": "MkManager 运行在 Windows 或 Linux 电脑上,而不是手机或平板上。",
      "steps": {
        "windows": [
          "解压文件并运行 <code>MkManager.exe</code>(0.8 之前的版本为 <code>MealKitManager.exe</code>)。",
          "在 <b>设置 › 引擎</b> 中安装引擎。",
          "创建或打开一个项目。"
        ],
        "linux": [
          "解压文件，在终端中运行 <code>./MkManager</code>(0.8 之前的版本为 <code>./MealKitManager</code>)。",
          "在 <b>设置 › 引擎</b> 中安装引擎。",
          "创建或打开一个项目。"
        ]
      },
      "needs": {
        "windows": "要求:Windows 10 或 11(x64),以及支持 Shader Model 6.6 的 DirectX 12 显卡。",
        "linux": "要求:x64 Linux(在 Ubuntu 上测试),以及支持 Vulkan 1.1 和 descriptor indexing 的显卡驱动。"
      }
    },
    "missing": {
      "h1": "找不到页面",
      "p": "该页面已移动或从未存在。",
      "button": "返回首页"
    }
  },
  "zh-Hant": {
    "title": "MealKit Engine：快速的 3D 多人遊戲引擎",
    "description": "用於 3D 多人遊戲的免費開源 C++ 引擎與編輯器,在內建顯示晶片上也能流暢執行。",
    "skip": "跳至主要內容",
    "menu": "選單",
    "language": "語言",
    "nav": {
      "learn": "深入了解",
      "download": "下載",
      "docs": "文件",
      "modules": "模組"
    },
    "hero": {
      "h1": [
        "不需要電競電腦",
        "也能跑快速的 3D 多人遊戲"
      ],
      "lead": [
        "MealKit Engine",
        " 是一套免費的 C++ 引擎與編輯器，用來製作所有人共享同一場對戰的遊戲。"
      ],
      "note": "開源,Windows 與 Linux 測試版。macOS、瀏覽器、Android 與 iOS 為實驗性支援。",
      "alt": "範例合作遊戲中山丘上的三名玩家"
    },
    "learn": {
      "title": "深入了解 MealKit Engine",
      "description": "MealKit Engine 能做什麼、工具長什麼樣子,以及如何開始。",
      "lead": "看看它有多快,以及用哪些工具製作。",
      "tutorial": "閱讀教學",
      "facts": [
        [
          "2.8 ms",
          "內建顯示晶片上的每幀耗時"
        ],
        [
          "8 位元組",
          "每位玩家每個 tick 的輸入"
        ],
        [
          "約 20 MB",
          "Linux 版完整範例遊戲大小"
        ],
        [
          "24 個引擎模組",
          "各自位於獨立的儲存庫"
        ]
      ],
      "how": "幀時間是在 Intel Core Ultra 5 125U、1280×720、Linux 上以 2,003 個移動方塊測得。"
    },
    "viewer": {
      "h2": "看看內部",
      "tabs": {
        "edit": "編輯",
        "scenes": "場景",
        "ui": "遊戲 UI",
        "sound": "音效",
        "fx": "特效"
      },
      "alt": {
        "edit": "開啟場景的 MkEditor",
        "scenes": "在 MkRender 中選取角色的範例關卡",
        "ui": "MkUI 設計工具中的遊戲畫面",
        "sound": "MkAudio 中的聲音事件",
        "fx": "MkFx 中的粒子特效"
      }
    },
    "footer": {
      "label": "社群與專案",
      "releases": "版本說明",
      "forum": "討論區",
      "bug": "回報問題",
      "contribute": "參與貢獻",
      "security": "安全性",
      "license": "MIT 授權"
    },
    "dl": {
      "title": "下載 MkManager",
      "description": "下載適用於 Windows 與 Linux 的 MkManager。它會安裝引擎、編輯器與工具。免費,MIT。",
      "lead": "一個應用程式即可安裝引擎、編輯器與所有工具。",
      "pick": "作業系統",
      "get": "下載 {os} 版",
      "copy": "複製 SHA-256",
      "copied": "已複製",
      "how": "安裝方式",
      "mac": "macOS 為實驗性支援,沒有 macOS 下載檔。你可以從原始碼建置。",
      "experimental": "macOS、瀏覽器、Android 與 iOS 的支援是實驗性的,可能有 Windows 與 Linux 上沒有的問題。",
      "phone": "MkManager 在 Windows 或 Linux 電腦上執行,而不是手機或平板。",
      "steps": {
        "windows": [
          "解壓縮檔案並執行 <code>MkManager.exe</code>(0.8 之前的版本為 <code>MealKitManager.exe</code>)。",
          "在 <b>設定 › 引擎</b> 中安裝引擎。",
          "建立或開啟專案。"
        ],
        "linux": [
          "解壓縮檔案，在終端機中執行 <code>./MkManager</code>(0.8 之前的版本為 <code>./MealKitManager</code>)。",
          "在 <b>設定 › 引擎</b> 中安裝引擎。",
          "建立或開啟專案。"
        ]
      },
      "needs": {
        "windows": "需求:Windows 10 或 11(x64),以及支援 Shader Model 6.6 的 DirectX 12 顯示卡。",
        "linux": "需求:x64 Linux(於 Ubuntu 測試),以及支援 Vulkan 1.1 與 descriptor indexing 的顯示驅動程式。"
      }
    },
    "missing": {
      "h1": "找不到頁面",
      "p": "此頁面已移動或不存在。",
      "button": "回到首頁"
    }
  },
  "es": {
    "title": "MealKit Engine: un motor 3D rápido para juegos multijugador",
    "description": "Motor y editor en C++, gratuitos y de código abierto, para juegos 3D multijugador. Funciona bien en gráficos integrados.",
    "skip": "Saltar al contenido",
    "menu": "Menú",
    "language": "Idioma",
    "nav": {
      "learn": "Más información",
      "download": "Descargar",
      "docs": "Documentación",
      "modules": "Módulos"
    },
    "hero": {
      "h1": [
        "Multijugador 3D rápido,",
        "sin PC para juegos"
      ],
      "lead": [
        "MealKit Engine",
        " es un motor y editor gratuito en C++ para juegos en los que todos comparten la misma partida."
      ],
      "note": "Código abierto, en beta para Windows y Linux. macOS, navegador, Android e iOS son experimentales.",
      "alt": "Tres jugadores en una colina del juego cooperativo de ejemplo"
    },
    "learn": {
      "title": "Más sobre MealKit Engine",
      "description": "Qué puede hacer MealKit Engine, cómo son sus herramientas y cómo empezar.",
      "lead": "Cuánto corre y con qué herramientas se trabaja.",
      "tutorial": "Leer el tutorial",
      "facts": [
        [
          "2,8 ms",
          "por fotograma en gráficos integrados"
        ],
        [
          "8 bytes",
          "de entrada por jugador y tick"
        ],
        [
          "Unos 20 MB",
          "un juego de ejemplo completo en Linux"
        ],
        [
          "24 módulos del motor",
          "cada uno en su propio repositorio"
        ]
      ],
      "how": "Tiempo de fotograma medido en un Intel Core Ultra 5 125U a 1280×720 en Linux, con 2003 cajas en movimiento."
    },
    "viewer": {
      "h2": "Por dentro",
      "tabs": {
        "edit": "Edición",
        "scenes": "Escenas",
        "ui": "Interfaz",
        "sound": "Sonido",
        "fx": "Efectos"
      },
      "alt": {
        "edit": "MkEditor con una escena abierta",
        "scenes": "Un nivel de ejemplo en MkRender con su personaje seleccionado",
        "ui": "Una pantalla de juego en el diseñador MkUI",
        "sound": "Eventos de sonido en MkAudio",
        "fx": "Un efecto de partículas en MkFx"
      }
    },
    "footer": {
      "label": "Comunidad y proyecto",
      "releases": "Notas de versión",
      "forum": "Debates",
      "bug": "Informar de un error",
      "contribute": "Colaborar",
      "security": "Seguridad",
      "license": "Licencia MIT"
    },
    "dl": {
      "title": "Descargar MkManager",
      "description": "Descarga MkManager para Windows y Linux. Instala el motor, el editor y las herramientas. Gratis, MIT.",
      "lead": "Una sola aplicación instala el motor, el editor y todas las herramientas.",
      "pick": "Sistema operativo",
      "get": "Descargar para {os}",
      "copy": "Copiar el SHA-256",
      "copied": "Copiado",
      "how": "Cómo instalar",
      "mac": "macOS es experimental y no hay descarga para macOS. Puedes compilar MealKit Engine desde el código fuente.",
      "experimental": "La compatibilidad con macOS, navegador, Android e iOS es experimental: puede tener fallos que Windows y Linux no tienen.",
      "phone": "MkManager funciona en un ordenador con Windows o Linux, no en un teléfono o una tableta.",
      "steps": {
        "windows": [
          "Descomprime el archivo y ejecuta <code>MkManager.exe</code> (<code>MealKitManager.exe</code> antes de la versión 0.8).",
          "En <b>Ajustes › Motores</b>, instala un motor.",
          "Crea o abre un proyecto."
        ],
        "linux": [
          "Descomprime el archivo y ejecuta <code>./MkManager</code> (<code>./MealKitManager</code> antes de la versión 0.8) desde un terminal.",
          "En <b>Ajustes › Motores</b>, instala un motor.",
          "Crea o abre un proyecto."
        ]
      },
      "needs": {
        "windows": "Requiere Windows 10 u 11 (x64) y gráficos DirectX 12 con Shader Model 6.6.",
        "linux": "Requiere Linux x64 (probado en Ubuntu) y un controlador gráfico con Vulkan 1.1 y descriptor indexing."
      }
    },
    "missing": {
      "h1": "Página no encontrada",
      "p": "Esta página se ha movido o nunca existió.",
      "button": "Ir al inicio"
    }
  },
  "fr": {
    "title": "MealKit Engine : un moteur 3D multijoueur rapide",
    "description": "Moteur et éditeur C++ gratuits et open source pour des jeux 3D multijoueurs. Fluide sur une carte graphique intégrée.",
    "skip": "Aller au contenu",
    "menu": "Menu",
    "language": "Langue",
    "nav": {
      "learn": "En savoir plus",
      "download": "Télécharger",
      "docs": "Documentation",
      "modules": "Modules"
    },
    "hero": {
      "h1": [
        "Du multijoueur 3D rapide,",
        "sans PC de jeu"
      ],
      "lead": [
        "MealKit Engine",
        " est un moteur et un éditeur C++ gratuits pour des jeux où tout le monde partage la même partie."
      ],
      "note": "Open source, en bêta pour Windows et Linux. macOS, navigateur, Android et iOS sont expérimentaux.",
      "alt": "Trois joueurs sur une colline du jeu coopératif d’exemple"
    },
    "learn": {
      "title": "En savoir plus sur MealKit Engine",
      "description": "Ce que fait MealKit Engine, à quoi ressemblent ses outils et comment commencer.",
      "lead": "Sa vitesse, et les outils avec lesquels vous créez.",
      "tutorial": "Lire le tutoriel",
      "facts": [
        [
          "2,8 ms",
          "par image sur une carte graphique intégrée"
        ],
        [
          "8 octets",
          "d’entrée par joueur et par tick"
        ],
        [
          "Environ 20 Mo",
          "pour un jeu d’exemple complet sous Linux"
        ],
        [
          "24 modules du moteur",
          "chacun dans son propre dépôt"
        ]
      ],
      "how": "Temps par image mesuré sur un Intel Core Ultra 5 125U en 1280×720 sous Linux, avec 2 003 boîtes en mouvement."
    },
    "viewer": {
      "h2": "Un aperçu",
      "tabs": {
        "edit": "Édition",
        "scenes": "Scènes",
        "ui": "Interface",
        "sound": "Son",
        "fx": "Effets"
      },
      "alt": {
        "edit": "MkEditor avec une scène ouverte",
        "scenes": "Un niveau d’exemple dans MkRender, personnage sélectionné",
        "ui": "Un écran de jeu dans le concepteur MkUI",
        "sound": "Des événements sonores dans MkAudio",
        "fx": "Un effet de particules dans MkFx"
      }
    },
    "footer": {
      "label": "Communauté et projet",
      "releases": "Notes de version",
      "forum": "Discussions",
      "bug": "Signaler un bug",
      "contribute": "Contribuer",
      "security": "Sécurité",
      "license": "Licence MIT"
    },
    "dl": {
      "title": "Télécharger MkManager",
      "description": "Téléchargez MkManager pour Windows et Linux. Il installe le moteur, l’éditeur et les outils. Gratuit, MIT.",
      "lead": "Une seule application installe le moteur, l’éditeur et tous les outils.",
      "pick": "Système d’exploitation",
      "get": "Télécharger pour {os}",
      "copy": "Copier le SHA-256",
      "copied": "Copié",
      "how": "Installation",
      "mac": "La prise en charge de macOS est expérimentale et il n’y a pas de téléchargement pour macOS. Vous pouvez compiler MealKit Engine à partir des sources.",
      "experimental": "La prise en charge de macOS, du navigateur, d’Android et d’iOS est expérimentale : elle peut avoir des défauts absents de Windows et Linux.",
      "phone": "MkManager fonctionne sur un ordinateur Windows ou Linux, pas sur un téléphone ni une tablette.",
      "steps": {
        "windows": [
          "Décompressez le fichier et lancez <code>MkManager.exe</code> (<code>MealKitManager.exe</code> avant la version 0.8).",
          "Dans <b>Paramètres › Moteurs</b>, installez un moteur.",
          "Créez ou ouvrez un projet."
        ],
        "linux": [
          "Décompressez le fichier et lancez <code>./MkManager</code> (<code>./MealKitManager</code> avant la version 0.8) depuis un terminal.",
          "Dans <b>Paramètres › Moteurs</b>, installez un moteur.",
          "Créez ou ouvrez un projet."
        ]
      },
      "needs": {
        "windows": "Nécessite Windows 10 ou 11 (x64) et une carte graphique DirectX 12 avec Shader Model 6.6.",
        "linux": "Nécessite Linux x64 (testé sur Ubuntu) et un pilote graphique avec Vulkan 1.1 et descriptor indexing."
      }
    },
    "missing": {
      "h1": "Page introuvable",
      "p": "Cette page a été déplacée ou n’a jamais existé.",
      "button": "Retour à l’accueil"
    }
  },
  "de": {
    "title": "MealKit Engine: eine schnelle 3D-Multiplayer-Engine",
    "description": "Kostenlose Open-Source-Engine mit Editor in C++ für 3D-Multiplayerspiele. Läuft gut auf integrierter Grafik.",
    "skip": "Zum Inhalt springen",
    "menu": "Menü",
    "language": "Sprache",
    "nav": {
      "learn": "Mehr erfahren",
      "download": "Download",
      "docs": "Dokumentation",
      "modules": "Module"
    },
    "hero": {
      "h1": [
        "Schneller 3D-Multiplayer,",
        "ganz ohne Gaming-PC"
      ],
      "lead": [
        "MealKit Engine",
        " ist eine kostenlose Engine mit Editor in C++ für Spiele, in denen alle dasselbe Match teilen."
      ],
      "note": "Open Source, Beta für Windows und Linux. macOS, Browser, Android und iOS sind experimentell.",
      "alt": "Drei Spieler auf einem Hügel im Koop-Beispielspiel"
    },
    "learn": {
      "title": "Mehr über MealKit Engine",
      "description": "Was MealKit Engine kann, wie die Werkzeuge aussehen und wie du anfängst.",
      "lead": "Wie schnell sie ist und womit du baust.",
      "tutorial": "Tutorial lesen",
      "facts": [
        [
          "2,8 ms",
          "pro Bild auf integrierter Grafik"
        ],
        [
          "8 Byte",
          "Eingabe pro Spieler und Tick"
        ],
        [
          "Rund 20 MB",
          "für ein ganzes Beispielspiel unter Linux"
        ],
        [
          "24 Engine-Module",
          "jedes in eigenem Repository"
        ]
      ],
      "how": "Bildzeit gemessen auf einem Intel Core Ultra 5 125U bei 1280×720 unter Linux mit 2.003 bewegten Kisten."
    },
    "viewer": {
      "h2": "Ein Blick hinein",
      "tabs": {
        "edit": "Bearbeiten",
        "scenes": "Szenen",
        "ui": "Spiel-UI",
        "sound": "Sound",
        "fx": "Effekte"
      },
      "alt": {
        "edit": "MkEditor mit geöffneter Szene",
        "scenes": "Ein Beispiellevel in MkRender mit ausgewählter Figur",
        "ui": "Ein Spielbildschirm im MkUI-Designer",
        "sound": "Sound-Ereignisse in MkAudio",
        "fx": "Ein Partikeleffekt in MkFx"
      }
    },
    "footer": {
      "label": "Community und Projekt",
      "releases": "Versionshinweise",
      "forum": "Diskussionen",
      "bug": "Fehler melden",
      "contribute": "Mitmachen",
      "security": "Sicherheit",
      "license": "MIT-Lizenz"
    },
    "dl": {
      "title": "MkManager herunterladen",
      "description": "MkManager für Windows und Linux herunterladen. Er installiert Engine, Editor und Werkzeuge. Kostenlos, MIT.",
      "lead": "Eine App installiert die Engine, den Editor und alle Werkzeuge.",
      "pick": "Betriebssystem",
      "get": "Für {os} herunterladen",
      "copy": "SHA-256 kopieren",
      "copied": "Kopiert",
      "how": "Installation",
      "mac": "macOS ist experimentell und es gibt keinen macOS-Download. Du kannst MealKit Engine aus dem Quellcode bauen.",
      "experimental": "Die Unterstützung für macOS, Browser, Android und iOS ist experimentell: Sie kann Fehler haben, die Windows und Linux nicht haben.",
      "phone": "MkManager läuft auf einem Windows- oder Linux-Computer, nicht auf einem Handy oder Tablet.",
      "steps": {
        "windows": [
          "Datei entpacken und <code>MkManager.exe</code> starten (vor Version 0.8: <code>MealKitManager.exe</code>).",
          "Unter <b>Einstellungen › Engines</b> eine Engine installieren.",
          "Ein Projekt anlegen oder öffnen."
        ],
        "linux": [
          "Datei entpacken und <code>./MkManager</code> (vor Version 0.8: <code>./MealKitManager</code>) in einem Terminal starten.",
          "Unter <b>Einstellungen › Engines</b> eine Engine installieren.",
          "Ein Projekt anlegen oder öffnen."
        ]
      },
      "needs": {
        "windows": "Benötigt Windows 10 oder 11 (x64) und DirectX-12-Grafik mit Shader Model 6.6.",
        "linux": "Benötigt x64-Linux (getestet unter Ubuntu) und einen Grafiktreiber mit Vulkan 1.1 und Descriptor Indexing."
      }
    },
    "missing": {
      "h1": "Seite nicht gefunden",
      "p": "Diese Seite wurde verschoben oder hat nie existiert.",
      "button": "Zur Startseite"
    }
  },
  "pt-BR": {
    "title": "MealKit Engine: um motor 3D rápido para jogos multiplayer",
    "description": "Motor e editor em C++, gratuitos e de código aberto, para jogos 3D multiplayer. Roda bem em vídeo integrado.",
    "skip": "Pular para o conteúdo",
    "menu": "Menu",
    "language": "Idioma",
    "nav": {
      "learn": "Saiba mais",
      "download": "Baixar",
      "docs": "Documentação",
      "modules": "Módulos"
    },
    "hero": {
      "h1": [
        "Multiplayer 3D rápido,",
        "sem precisar de PC gamer"
      ],
      "lead": [
        "MealKit Engine",
        " é um motor e editor gratuito em C++ para jogos em que todos compartilham a mesma partida."
      ],
      "note": "Código aberto, em beta para Windows e Linux. macOS, navegador, Android e iOS são experimentais.",
      "alt": "Três jogadores em um morro no jogo cooperativo de exemplo"
    },
    "learn": {
      "title": "Mais sobre o MealKit Engine",
      "description": "O que o MealKit Engine faz, como são as ferramentas e como começar.",
      "lead": "Quão rápido ele é e com que ferramentas você cria.",
      "tutorial": "Ler o tutorial",
      "facts": [
        [
          "2,8 ms",
          "por quadro em vídeo integrado"
        ],
        [
          "8 bytes",
          "de entrada por jogador, por tick"
        ],
        [
          "Cerca de 20 MB",
          "um jogo de exemplo completo no Linux"
        ],
        [
          "24 módulos do motor",
          "cada um em seu próprio repositório"
        ]
      ],
      "how": "Tempo de quadro medido em um Intel Core Ultra 5 125U a 1280×720 no Linux, com 2.003 caixas em movimento."
    },
    "viewer": {
      "h2": "Veja por dentro",
      "tabs": {
        "edit": "Edição",
        "scenes": "Cenas",
        "ui": "Interface",
        "sound": "Som",
        "fx": "Efeitos"
      },
      "alt": {
        "edit": "MkEditor com uma cena aberta",
        "scenes": "Uma fase de exemplo no MkRender com o personagem selecionado",
        "ui": "Uma tela de jogo no designer MkUI",
        "sound": "Eventos de som no MkAudio",
        "fx": "Um efeito de partículas no MkFx"
      }
    },
    "footer": {
      "label": "Comunidade e projeto",
      "releases": "Notas de versão",
      "forum": "Discussões",
      "bug": "Relatar um erro",
      "contribute": "Contribuir",
      "security": "Segurança",
      "license": "Licença MIT"
    },
    "dl": {
      "title": "Baixar o MkManager",
      "description": "Baixe o MkManager para Windows e Linux. Ele instala o motor, o editor e as ferramentas. Grátis, MIT.",
      "lead": "Um só aplicativo instala o motor, o editor e todas as ferramentas.",
      "pick": "Sistema operacional",
      "get": "Baixar para {os}",
      "copy": "Copiar o SHA-256",
      "copied": "Copiado",
      "how": "Como instalar",
      "mac": "O suporte a macOS é experimental e não há download para macOS. Você pode compilar o MealKit Engine a partir do código-fonte.",
      "experimental": "O suporte a macOS, navegador, Android e iOS é experimental: pode ter falhas que o Windows e o Linux não têm.",
      "phone": "O MkManager roda em um computador com Windows ou Linux, não em celular ou tablet.",
      "steps": {
        "windows": [
          "Descompacte o arquivo e execute <code>MkManager.exe</code> (<code>MealKitManager.exe</code> antes da versão 0.8).",
          "Em <b>Configurações › Engines</b>, instale um motor.",
          "Crie ou abra um projeto."
        ],
        "linux": [
          "Descompacte o arquivo e execute <code>./MkManager</code> (<code>./MealKitManager</code> antes da versão 0.8) em um terminal.",
          "Em <b>Configurações › Engines</b>, instale um motor.",
          "Crie ou abra um projeto."
        ]
      },
      "needs": {
        "windows": "Requer Windows 10 ou 11 (x64) e vídeo DirectX 12 com Shader Model 6.6.",
        "linux": "Requer Linux x64 (testado no Ubuntu) e um driver de vídeo com Vulkan 1.1 e descriptor indexing."
      }
    },
    "missing": {
      "h1": "Página não encontrada",
      "p": "Esta página mudou de lugar ou nunca existiu.",
      "button": "Ir para o início"
    }
  },
};

// One entry per language: it fills the language menu, and `text` below needs the same key
export const languages = { en: 'English', ko: '한국어' };

export const text = {
  en: {
    title: 'MealKit Engine: a fast 3D multiplayer game engine',
    description: 'A free, open source C++ engine and editor for 3D multiplayer games. Runs well on integrated graphics.',
    skip: 'Skip to content', menu: 'Menu', language: 'Language',
    nav: { learn: 'Learn more', download: 'Download', docs: 'Docs', modules: 'Modules' },
    hero: { h1: ['Fast 3D multiplayer,', 'no gaming PC needed'], lead: ['MealKit Engine', ' is a free C++ engine and editor for games where everyone shares the same match.'], note: 'Open source, in beta for Windows and Linux', alt: 'Players running through an arena full of colored boxes' },
    learn: {
      title: 'Learn more about MealKit Engine', description: 'What MealKit Engine can do, what its tools look like, and how to begin.',
      lead: 'How fast it runs, and the tools you build with.', tutorial: 'Read the tutorial',
      facts: [['2.8 ms', 'per frame on integrated graphics'], ['8 bytes', 'of input per player, per tick'], ['Under 10 MB', 'for a whole sample game on Linux'], ['22 engine modules', 'each in its own repository']],
      how: 'Frame time measured on an Intel Core Ultra 5 125U at 1280×720 on Linux, with 2,003 moving boxes.',
    },
    viewer: { h2: 'Look inside', tabs: { edit: 'Edit', scenes: 'Scenes', ui: 'Game UI', sound: 'Sound', fx: 'Effects' },
      alt: { edit: 'MkEditor with a scene open', scenes: 'A grass and rock scene in MkRender', ui: 'A game screen in the MkUI designer', sound: 'Sound events in MkAudio', fx: 'A particle effect in MkFx' } },
    footer: { label: 'Community and project', releases: 'Release notes', forum: 'Discussions', bug: 'Report a bug', contribute: 'Contribute', security: 'Security', license: 'MIT license' },
    dl: {
      title: 'Download MkManager', description: 'Download MkManager for Windows and Linux. It installs the engine, the editor and the tools. Free, MIT.',
      lead: 'One app installs the engine, the editor and every tool.', pick: 'Operating system', get: 'Download for', copy: 'Copy the SHA-256', copied: 'Copied', how: 'How to install',
      mac: 'There is no macOS build yet. You can build MealKit Engine from source.', phone: 'MkManager runs on a Windows or Linux computer, not on a phone or tablet.',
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
    hero: { h1: ['게이밍 PC 없이도', '빠른 3D 멀티플레이'], lead: ['MealKit Engine', '은 모두가 같은 매치를 함께하는 게임을 위한 무료 C++ 엔진과 에디터입니다.'], note: '오픈 소스, Windows와 Linux용 베타', alt: '색색의 상자로 가득한 경기장을 달리는 플레이어들' },
    learn: {
      title: 'MealKit Engine 더 알아보기', description: 'MealKit Engine으로 할 수 있는 일과 도구의 모습, 시작하는 방법.',
      lead: '얼마나 빠른지, 어떤 도구로 만드는지 살펴보세요.', tutorial: '튜토리얼 읽기',
      facts: [['2.8 ms', '내장 그래픽에서 한 프레임'], ['8바이트', '플레이어당 틱마다 보내는 입력'], ['10MB 미만', 'Linux용 샘플 게임 전체 크기'], ['엔진 모듈 22개', '각각의 저장소로 분리']],
      how: '프레임 시간은 Intel Core Ultra 5 125U, 1280×720, Linux에서 움직이는 상자 2,003개로 측정했습니다.',
    },
    viewer: { h2: '둘러보기', tabs: { edit: '편집', scenes: '장면', ui: '게임 UI', sound: '사운드', fx: '이펙트' },
      alt: { edit: '장면을 연 MkEditor', scenes: 'MkRender의 풀과 바위 장면', ui: 'MkUI 디자이너의 게임 화면', sound: 'MkAudio의 사운드 이벤트', fx: 'MkFx의 파티클 이펙트' } },
    footer: { label: '커뮤니티와 프로젝트', releases: '릴리스 노트', forum: '토론', bug: '버그 신고', contribute: '기여하기', security: '보안', license: 'MIT 라이선스' },
    dl: {
      title: 'MkManager 다운로드', description: 'Windows와 Linux용 MkManager를 내려받으세요. 엔진, 에디터, 도구를 설치해 줍니다. 무료, MIT.',
      lead: '앱 하나로 엔진과 에디터, 모든 도구를 설치합니다.', pick: '운영체제', get: '다운로드:', copy: 'SHA-256 복사', copied: '복사됨', how: '설치 방법',
      mac: 'macOS 빌드는 아직 없습니다. 소스에서 빌드할 수 있습니다.', phone: 'MkManager는 휴대기기가 아닌 Windows나 Linux 컴퓨터에서 실행됩니다.',
      steps: {
        windows: ['압축을 풀고 <code>MkManager.exe</code>(0.8 이전 버전은 <code>MealKitManager.exe</code>)를 실행합니다.', '<b>설정 › 엔진</b>에서 엔진을 설치합니다.', '프로젝트를 만들거나 엽니다.'],
        linux: ['압축을 풀고 터미널에서 <code>./MkManager</code>(0.8 이전 버전은 <code>./MealKitManager</code>)를 실행합니다.', '<b>설정 › 엔진</b>에서 엔진을 설치합니다.', '프로젝트를 만들거나 엽니다.'],
      },
      needs: { windows: '필요: Windows 10/11 x64, Shader Model 6.6을 지원하는 DirectX 12 그래픽.', linux: '필요: x64 Linux(Ubuntu에서 확인), Vulkan 1.1과 descriptor indexing을 지원하는 그래픽 드라이버.' },
    },
    missing: { h1: '페이지를 찾을 수 없습니다', p: '옮겨졌거나 없는 페이지입니다.', button: '홈으로' },
  },
};

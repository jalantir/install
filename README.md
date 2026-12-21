# install

우리가게 PC 스타터를 받는 한 페이지와 설치 파일(Releases)이 있는 저장소입니다.

- 페이지: https://jalantir.github.io/install/ (검색에 잡히지 않게 해 두었고, 링크를 아는 사람만 들어옵니다)
- 설치 파일: 이 저장소의 Releases. 앱 저장소(`jalantir/biz-automation`, 비공개)에서 만든 파일을 올립니다(방법은 그 저장소 README).
- 페이지의 버튼은 항상 최신 릴리스의 아래 세 파일을 가리킵니다.
  - `jalantier-starter-mac-arm64.dmg` (Apple 칩 맥)
  - `jalantier-starter-mac-x64.dmg` (인텔 맥)
  - `jalantier-starter-win-x64.exe` (윈도우)

## 고치기

```bash
npm install
npm run dev
```

- **문구만 고칠 때**: `src/content.js` 하나만 고칩니다.
- 떠 있는 3D 물체(모양·색·자리): `src/scene/Scene.jsx`의 `ITEMS`, 가운데 창에 보이는 앱 화면: `public/app-screen.png`(앱의 AI와 함께 만들기 화면을 1280×800 창에서 찍은 그림. 앱 화면이 바뀌면 다시 찍어 바꾼다)
- `main`에 올리면 `.github/workflows/pages.yml`이 빌드해서 페이지로 내보냅니다. 1~2분 뒤 반영됩니다.

## 확인용 주소 파라미터

| 파라미터 | 뜻 |
|---|---|
| `?guide=1` | 경고 안내 창을 연 상태로 시작 |
| `?os=mac` / `?os=win` | 그 OS 버튼을 강조 |
| `?tab=mac` / `?tab=win` | 경고 안내를 그 탭으로 열고 시작 |
| `?no3d=1` | 3D 없이 대체 화면으로 시작 |

## 지금 상태

- 코드 서명·공증이 없습니다. 처음 열 때 경고가 뜨고, 넘기는 방법을 페이지에 적어 두었습니다.
- 맥은 인증서 없이 할 수 있는 임시 서명만 되어 있습니다. v0.1.0은 내려받아 설치하면 "손상됨"으로 막혔고(앱 안의 한글 파일명 때문), v0.1.1에서 고쳤습니다. 고친 뒤의 경고 화면이 페이지 안내와 같은지는 아직 확인하지 못했습니다.
- 윈도우 설치 파일은 맥에서 만든 것이고, 윈도우에서 아직 설치해 보지 않았습니다.
- 지금은 공통 기반(`main`)과 헬스장 데모만 냅니다. 가게별 설치 파일은 아직 없습니다.

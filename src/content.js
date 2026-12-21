// 화면에 나오는 문구는 전부 이 파일에 있습니다. 문구만 고칠 때는 여기만 고치면 됩니다.

const RELEASE = "https://github.com/jalantir/install/releases/latest/download";

export const content = {
  eyebrow: "우리가게 PC 스타터",
  title: ["우리 가게 홈페이지,", "말로 시켜서 고쳐요"],

  downloads: {
    mac: {
      label: "맥용 받기",
      href: `${RELEASE}/jalantier-starter-mac-arm64.dmg`,
      alt: {
        label: "인텔 맥용",
        href: `${RELEASE}/jalantier-starter-mac-x64.dmg`,
      },
    },
    win: {
      label: "윈도우용 받기",
      href: `${RELEASE}/jalantier-starter-win-x64.exe`,
    },
  },

  mobileNote: "휴대폰에서는 설치할 수 없어요. 가게 PC에서 이 주소를 열어 주세요.",

  firstRun: {
    link: "처음 열 때 경고가 뜨면",
    heading: "처음 열 때 경고가 한 번 떠요",
    why: "아직 정식 인증을 받지 않은 시험판이라 그렇습니다. 아래 순서대로 한 번만 넘기면 됩니다.",
    mac: {
      tab: "맥",
      steps: [
        "받은 파일을 열고, 앱을 '응용 프로그램' 폴더로 끌어 놓습니다.",
        "앱을 한 번 엽니다. 경고 창이 뜨면 '완료'를 누릅니다.",
        "시스템 설정 › 개인정보 보호 및 보안 › 맨 아래 '그래도 열기'를 누릅니다.",
        "확인 창이 한 번 더 뜨면 '그래도 열기'를 누르고 맥 암호를 넣습니다. 이 창에 답해야 앱이 열립니다. 안 보이면 다른 창 뒤를 확인하세요.",
      ],
    },
    win: {
      tab: "윈도우",
      steps: [
        "받은 파일을 실행합니다.",
        "'Windows의 PC 보호' 화면이 뜨면 '추가 정보'를 누릅니다.",
        "아래에 나타난 '실행'을 누르면 설치됩니다.",
      ],
    },
  },

  notes: [
    "AI에게 시켜 고치려면 Claude Code 설치와 로그인이 따로 필요해요. 보기만 할 때는 없어도 됩니다.",
    "예시 홈페이지의 예약 칸에는 실제 이름·연락처를 넣지 마세요.",
  ],

  mockCaption: "앱의 AI와 함께 만들기 화면. 왼쪽에 헬스장 예시 홈페이지 미리보기, 오른쪽에 말로 부탁하는 대화 칸이 있어요",
  close: "닫기",

};

// 가운데 창에 보이는 앱 화면. 이미지 파일 없이 캔버스 2D로 그린다.
const FONT = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

function rr(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

/** 모니터 화면: 가게 PC 스타터 안에 헬스장 예시 홈페이지가 떠 있는 모습 */
export function drawScreen(g, W, H) {
  // 앱 틀
  g.fillStyle = "#f6f4ef";
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#efede7";
  g.fillRect(0, 0, 250, H);
  rr(g, 28, 34, 44, 44, 10);
  g.fillStyle = "#3a6f5c";
  g.fill();
  g.fillStyle = "#1e1c19";
  g.font = `700 22px ${FONT}`;
  g.fillText("[가게 이름]", 86, 52);
  g.fillStyle = "#77736b";
  g.font = `500 17px ${FONT}`;
  g.fillText("가게 PC 스타터", 86, 78);
  rr(g, 18, 112, 214, 50, 10);
  g.fillStyle = "#ffffff";
  g.fill();
  g.fillStyle = "#1e1c19";
  g.font = `600 21px ${FONT}`;
  g.fillText("사이트", 62, 144);
  g.fillStyle = "#55514a";
  g.font = `500 21px ${FONT}`;
  g.fillText("AI와 함께 만들기", 62, 202);
  g.fillText("기록", 62, 256);
  g.fillText("설정", 62, H - 40);

  // 본문 머리
  const x0 = 300;
  g.fillStyle = "#1e1c19";
  g.font = `700 36px ${FONT}`;
  g.fillText("헬스장 홈페이지 (데모)", x0, 78);
  g.fillStyle = "#77736b";
  g.font = `500 19px ${FONT}`;
  g.fillText("손님이 보는 화면 그대로예요", x0, 112);
  rr(g, W - 266, 48, 226, 56, 10);
  g.fillStyle = "#3a6f5c";
  g.fill();
  g.fillStyle = "#ffffff";
  g.font = `700 21px ${FONT}`;
  g.textAlign = "center";
  g.fillText("AI와 함께 고치기", W - 153, 83);
  g.textAlign = "left";

  // 사이트 창
  const sx = x0, sy = 150, sw = W - x0 - 40, sh = H - sy - 34;
  g.save();
  rr(g, sx, sy, sw, sh, 14);
  g.clip();
  g.fillStyle = "#121214";
  g.fillRect(sx, sy, sw, sh);
  g.fillStyle = "#ec7430";
  g.fillRect(sx, sy, sw, 46);
  g.fillStyle = "#1b1208";
  g.font = `700 19px ${FONT}`;
  g.textAlign = "center";
  g.fillText("데모 사이트예요. 예약 칸에 실제 이름·연락처를 넣지 마세요.", sx + sw / 2, sy + 30);
  g.textAlign = "left";
  // 머리줄
  g.fillStyle = "#ec7430";
  g.beginPath();
  g.moveTo(sx + 40, sy + 106);
  g.lineTo(sx + 58, sy + 106);
  g.lineTo(sx + 50, sy + 76);
  g.lineTo(sx + 32, sy + 76);
  g.fill();
  g.fillStyle = "#ffffff";
  g.font = `800 28px ${FONT}`;
  g.fillText("자란티어 GYM", sx + 70, sy + 102);
  g.fillStyle = "#c9c6c0";
  g.font = `500 20px ${FONT}`;
  g.textAlign = "right";
  g.fillText("소개     가격     체험 예약     오시는 길", sx + sw - 40, sy + 100);
  g.textAlign = "left";
  // 본문
  const hy = sy + 136;
  const grad = g.createLinearGradient(sx, hy, sx + sw, sy + sh);
  grad.addColorStop(0, "#17130f");
  grad.addColorStop(1, "#33200f");
  g.fillStyle = grad;
  g.fillRect(sx, hy, sw, sh);
  g.strokeStyle = "rgba(255,255,255,0.035)";
  g.lineWidth = 16;
  for (let i = -sh; i < sw; i += 54) {
    g.beginPath();
    g.moveTo(sx + i, sy + sh);
    g.lineTo(sx + i + sh, hy);
    g.stroke();
  }
  g.fillStyle = "#ec7430";
  g.beginPath();
  g.moveTo(sx + sw, sy + sh);
  g.lineTo(sx + sw - 380, sy + sh);
  g.lineTo(sx + sw - 330, sy + sh - 120);
  g.lineTo(sx + sw, sy + sh - 120);
  g.fill();
  g.save();
  g.transform(1, 0, -0.14, 1, 60, 0);
  g.fillStyle = "#ffffff";
  g.font = `800 92px ${FONT}`;
  g.fillText("오늘도 함께 운동해요", sx + 44, hy + 190);
  g.restore();
  g.fillStyle = "#d8d3cb";
  g.font = `500 24px ${FONT}`;
  g.fillText("처음 오시는 분도 편하게 시작할 수 있도록 체험 수업을 준비했어요.", sx + 46, hy + 256);
  rr(g, sx + 46, hy + 300, 216, 70, 6);
  g.fillStyle = "#ec7430";
  g.fill();
  g.fillStyle = "#1b1208";
  g.font = `800 24px ${FONT}`;
  g.textAlign = "center";
  g.fillText("체험 예약하기", sx + 154, hy + 344);
  rr(g, sx + 282, hy + 300, 170, 70, 6);
  g.strokeStyle = "#ffffff";
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = "#ffffff";
  g.fillText("가격 보기", sx + 367, hy + 344);
  g.textAlign = "left";
  g.restore();
}

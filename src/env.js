// 주소 파라미터와 기기 상태를 한 곳에서 읽는다.
//   ?guide=1  경고 안내 창을 연 상태로 시작
//   ?os=mac|win   접속 기기와 상관없이 그 OS 버튼을 강조(확인용)
//   ?tab=mac|win  경고 안내 탭을 그쪽으로 열고 시작(확인용)
//   ?no3d=1   3D 없이 대체 화면으로 시작(확인용)
//   ?og=1     링크 미리보기 그림용 화면(제목과 물체만, 1200x630으로 캡처해 public/og.png로 쓴다)

const q = new URLSearchParams(window.location.search);

function detectOs() {
  const forced = q.get("os");
  if (forced === "mac" || forced === "win") return forced;
  const ua = navigator.userAgent || "";
  if (/Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "mobile";
  if (/Windows/i.test(ua)) return "win";
  if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
  return "other";
}

function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const og = q.get("og") === "1";

export const env = {
  og,
  os: detectOs(),
  startGuide: q.get("guide") === "1",
  startTab: q.get("tab") === "win" || q.get("tab") === "mac" ? q.get("tab") : null,
  // 좁은 화면(휴대폰)에서는 3D를 띄우지 않는다. 받기 안내만 있으면 된다.
  no3d: !og && (q.get("no3d") === "1" || window.innerWidth < 1100 || !webglOk()),
  reducedMotion: og || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};

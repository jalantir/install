import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { content } from "./content.js";
import { env } from "./env.js";
import { drawScreen } from "./screen.js";

const Scene = lazy(() => import("./scene/Scene.jsx"));

/** 3D가 죽어도 문구와 버튼은 남는다. */
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
    />
  </svg>
);
const WindowsIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path fill="currentColor" d="M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z" />
  </svg>
);

function DownloadButton({ os, primary }) {
  const item = content.downloads[os];
  return (
    <a className={primary ? "dl primary" : "dl"} href={item.href} download>
      {os === "mac" ? <AppleIcon /> : <WindowsIcon />}
      <span>{item.label}</span>
    </a>
  );
}

/** 가운데 창: 설치하면 뜨는 앱 화면 */
function Mock() {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current;
    const paint = () => drawScreen(c.getContext("2d"), c.width, c.height);
    paint();
    // 글꼴은 글자를 처음 그릴 때부터 받아 오기 시작한다. 도착하면 다시 그린다.
    document.fonts?.addEventListener("loadingdone", paint);
    document.fonts?.ready.then(paint);
    return () => document.fonts?.removeEventListener("loadingdone", paint);
  }, []);
  // 마우스를 따라 창이 아주 조금 기운다.
  const fig = useRef();
  useEffect(() => {
    if (env.reducedMotion || env.no3d) return;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const move = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      if (fig.current) fig.current.style.transform = `perspective(1600px) rotateY(${x * 2.2}deg) rotateX(${-y * 1.6}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <figure className="mock" ref={fig}>
      <div className="mock-bar" aria-hidden="true">
        <i /><i /><i />
      </div>
      <canvas ref={ref} width={1600} height={900} role="img" aria-label={content.mockCaption} />
    </figure>
  );
}

function Guide({ onClose }) {
  const [tab, setTab] = useState(env.startTab ?? (env.os === "win" ? "win" : "mac"));
  const g = content.firstRun;
  return (
    <div className="guide-back" onClick={onClose}>
      <section className="guide" role="dialog" aria-modal="true" aria-labelledby="guide-h" onClick={(e) => e.stopPropagation()}>
        <h2 id="guide-h">{g.heading}</h2>
        <p className="guide-why">{g.why}</p>
        <div className="tabs" role="tablist">
          {["mac", "win"].map((k) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "tab on" : "tab"} onClick={() => setTab(k)}>
              {g[k].tab}
            </button>
          ))}
        </div>
        <ol className="steps">
          {g[tab].steps.map((s, i) => (
            <li key={i}>
              <span className="n">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <ul className="notes">
          {content.notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
        <button className="guide-close" onClick={onClose} autoFocus>
          {content.close}
        </button>
      </section>
    </div>
  );
}

export default function App() {
  const [guide, setGuide] = useState(env.startGuide);

  // 기준 화면은 1920x1080. 더 작은 화면에서는 가운데 묶음을 비율대로 줄여 한 화면에 담는다.
  useEffect(() => {
    const fit = () => {
      const k = Math.min(1, window.innerWidth / 1920, window.innerHeight / 1080);
      document.documentElement.style.setProperty("--fit", String(Math.max(0.5, k)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setGuide(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const winFirst = env.os === "win";
  const rise = (i) =>
    env.reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
        };

  // 링크 미리보기 그림: 제목과 물체만 둔다.
  if (env.og) {
    return (
      <div className="page og">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
        <h1>
          {content.title.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </h1>
      </div>
    );
  }

  return (
    <div className="page">
      {!env.no3d && (
        <SceneBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </SceneBoundary>
      )}

      <main className="stage">
        <motion.p className="eyebrow" {...rise(0)}>{content.eyebrow}</motion.p>
        <motion.h1 {...rise(1)}>
          {content.title.map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </motion.h1>
        <motion.div className="buttons" {...rise(2)}>
          <DownloadButton os={winFirst ? "win" : "mac"} primary={env.os === "mac" || env.os === "win"} />
          <DownloadButton os={winFirst ? "mac" : "win"} />
        </motion.div>
        <motion.p className="sub" {...rise(3)}>
          <a href={content.downloads.mac.alt.href} download>{content.downloads.mac.alt.label}</a>
          <span aria-hidden="true">·</span>
          <button onClick={() => setGuide(true)}>{content.firstRun.link}</button>
        </motion.p>
        {env.os === "mobile" && <p className="mobile-note">{content.mobileNote}</p>}
        <motion.div {...rise(4)}>
          <Mock />
        </motion.div>
      </main>

      {guide && <Guide onClose={() => setGuide(false)} />}
    </div>
  );
}

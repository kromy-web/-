import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";

// ---------- fonts (local, OFL) ----------
loadFont({ family: "RK", url: staticFile("fonts/ReemKufi.ttf"), weight: "700" });
loadFont({ family: "TJ", url: staticFile("fonts/Tajawal-Bold.ttf"), weight: "700" });
loadFont({ family: "TJR", url: staticFile("fonts/Tajawal-Regular.ttf"), weight: "400" });
loadFont({ family: "AQ", url: staticFile("fonts/AmiriQuran-Regular.ttf") });

const FPS = 30;
const DUR = 300;
const TOP = 462; // where the footage sits on the 1080x1920 canvas
const ORIGIN = "540px 800px"; // camera pivot near the sheikh's face

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
const ramp = Easing.bezier(0.7, 0, 0.2, 1); // CAM-01 speed curve
const pad = (n: number) => String(n).padStart(4, "0");

// Word timings (seconds) from the confirmed transcript, as frames.
const f = (s: number) => Math.round(s * FPS);

// ---------- camera ----------
// Hard cuts at 2.08 s (close), 3.98 s (back to medium), whip punch at 7.76 s.
const cameraScale = (fr: number) => {
  if (fr < f(2.08)) return interpolate(fr, [0, f(2.08)], [1.0, 1.06], { ...clamp, easing: ramp });
  if (fr < f(3.98)) return interpolate(fr, [f(2.08), f(3.98)], [1.2, 1.24], clamp);
  if (fr < f(5.5)) return interpolate(fr, [f(3.98), f(5.5)], [1.06, 1.09], clamp);
  if (fr < f(7.76)) return interpolate(fr, [f(5.5), f(7.76)], [1.09, 1.14], clamp);
  if (fr < f(8.62)) return interpolate(fr, [f(7.76), f(7.76) + 7, f(8.62)], [1.14, 1.33, 1.36], { ...clamp, easing: ramp });
  // pull back to reveal the word and its meaning together
  return interpolate(fr, [f(8.62), f(8.62) + 12, DUR], [1.36, 1.2, 1.17], { ...clamp, easing: outExpo });
};
// motion blur only during the whip
const cameraBlur = (fr: number) =>
  interpolate(fr, [f(7.76), f(7.76) + 3, f(7.76) + 7], [0, 7, 0], clamp);

// ---------- text pieces ----------
type WordProps = {
  at: number; // frame it starts
  out: number; // frame it leaves
  x: number;
  y: number;
  kind: "small" | "gold" | "chip";
  size?: number;
  calm?: boolean; // narration words: calm rise only (rule 11)
  children: React.ReactNode;
};

const goldText: React.CSSProperties = {
  fontFamily: "RK",
  fontWeight: 700,
  backgroundImage: "linear-gradient(180deg,#FFF4D8 0%,#F5CB7A 45%,#D9A24F 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};
const goldGlow = "drop-shadow(0 0 18px rgba(255,205,120,.8)) drop-shadow(0 0 54px rgba(235,182,98,.45)) drop-shadow(0 8px 20px rgba(0,0,0,.55))";

const Word: React.FC<WordProps> = ({ at, out, x, y, kind, size, calm = true, children }) => {
  const fr = useCurrentFrame();
  if (fr < at - 1 || fr > out + 10) return null;
  const inK = interpolate(fr, [at, at + 12], [0, 1], { ...clamp, easing: outExpo });
  const outK = interpolate(fr, [out, out + 8], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const blur = (1 - inK) * 8 + outK * 6;
  const rise = (1 - inK) * 26 - outK * 30;
  const base: React.CSSProperties = {
    position: "absolute",
    left: x,
    top: y,
    whiteSpace: "nowrap",
    direction: "rtl",
    opacity: inK * (1 - outK),
  };
  if (kind === "small") {
    return (
      <div
        style={{
          ...base,
          fontFamily: "TJ",
          fontSize: size ?? 54,
          color: "#E8DEC6",
          textShadow: "0 2px 6px rgba(0,0,0,.9), 0 0 26px rgba(0,0,0,.65)",
          translate: `-50% calc(-50% + ${rise}px)`,
          filter: `blur(${blur}px)`,
        }}
      >
        {children}
      </div>
    );
  }
  if (kind === "chip") {
    const pop = interpolate(fr, [at, at + 9], [1.25, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
    return (
      <div
        style={{
          ...base,
          translate: "-50% -50%",
          filter: `blur(${outK * 6}px)`,
          fontFamily: "RK",
          fontWeight: 700,
          fontSize: size ?? 96,
          color: "#071E3C",
          background: "linear-gradient(180deg,#F8E3B4,#EBB662 60%,#C99A52)",
          padding: "4px 34px 14px",
          borderRadius: 18,
          boxShadow: "0 0 40px rgba(235,182,98,.45), 0 16px 40px rgba(0,0,0,.55)",
          rotate: "-2deg",
          scale: String(pop),
        }}
      >
        {children}
      </div>
    );
  }
  // gold accent word
  return (
    <div
      style={{
        ...base,
        translate: `-50% calc(-50% + ${calm ? rise : 0}px)`,
        scale: calm ? "1" : String(interpolate(fr, [at, at + 10], [1.12, 1], { ...clamp, easing: outExpo })),
        filter: `${goldGlow} blur(${blur}px)`,
      }}
    >
      <div style={{ ...goldText, fontSize: size ?? 200, lineHeight: 1.15 }}>{children}</div>
    </div>
  );
};

// TXT-19: pixel-block reveal for the sheikh's own explanation word (not narration).
const PixelReveal: React.FC<{ at: number; out: number; x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({
  at,
  out,
  x,
  y,
  w,
  h,
  children,
}) => {
  const fr = useCurrentFrame();
  if (fr < at || fr > out + 10) return null;
  const cols = 14;
  const rows = 5;
  const bw = w / cols;
  const bh = h / rows;
  const steps = 10; // frames of the sweep
  const k = Math.min(1, (fr - at) / steps);
  // reveal sweeps right to left (reading direction), in whole block columns
  const shownCols = Math.floor(k * cols + 0.0001);
  const shownPct = (shownCols / cols) * 100;
  const outK = interpolate(fr, [out, out + 8], [0, 1], clamp);
  const blocks: React.ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const seed = Math.sin((c + 1) * 12.9898 + (r + 1) * 78.233) * 43758.5453;
      const rnd = seed - Math.floor(seed);
      const life = fr - at - (cols - 1 - c) * 0.7; // blocks flicker at the sweep edge, right first
      const visible = life > 0 && life < 5 + rnd * 6 && rnd > 0.45;
      if (!visible) continue;
      blocks.push(
        <div
          key={`${c}-${r}`}
          style={{
            position: "absolute",
            left: x - w / 2 + c * bw,
            top: y - h / 2 + r * bh,
            width: bw - 4,
            height: bh - 4,
            background: rnd > 0.75 ? "#F8E6B9" : "#EBB662",
            opacity: 0.85 * (1 - outK),
            boxShadow: "0 0 14px rgba(235,182,98,.6)",
          }}
        />,
      );
    }
  }
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x - w / 2,
          top: y - h / 2,
          width: w,
          height: h,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          clipPath: `inset(0 0 0 ${100 - shownPct}%)`,
          opacity: 1 - outK,
          translate: `0 ${-outK * 30}px`,
          filter: `${goldGlow} blur(${outK * 6}px)`,
        }}
      >
        <div style={{ ...goldText, fontSize: 185, lineHeight: 1.15, direction: "rtl", whiteSpace: "nowrap" }}>{children}</div>
      </div>
      {blocks}
    </>
  );
};

// Words that bend along the sheikh's hood/shoulder edge (owner: text shaped on his edges, not straight).
const CurvedLine: React.FC<{ at: number; out: number; d: string; text: string }> = ({ at, out, d, text }) => {
  const fr = useCurrentFrame();
  if (fr < at - 1 || fr > out + 10) return null;
  const inK = interpolate(fr, [at, at + 14], [0, 1], { ...clamp, easing: outExpo });
  const outK = interpolate(fr, [out, out + 8], [0, 1], clamp);
  return (
    <svg
      width={1080}
      height={1920}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        overflow: "visible",
        opacity: inK * (1 - outK),
        filter: `drop-shadow(0 2px 10px rgba(0,0,0,.85)) blur(${(1 - inK) * 6 + outK * 5}px)`,
      }}
    >
      <defs>
        <path id="edge" d={d} />
      </defs>
      <text fontFamily="TJ" fontSize={52} fill="#E8DEC6" direction="rtl">
        <textPath href="#edge" startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
};

// ---------- the sample ----------
export const SheikhKinetic: React.FC = () => {
  const fr = useCurrentFrame();
  const n = pad(Math.min(DUR, fr + 1));
  const handOn = fr + 1 >= 150 && fr + 1 <= 240;
  const sourceIn = interpolate(fr, [8, 26], [0, 1], clamp);
  const endDim = interpolate(fr, [f(9.22), DUR], [0, 0.18], clamp);
  const glow = 0.28 + 0.06 * Math.sin(fr / 9);

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070A", fontFeatureSettings: '"cv01" 1' }}>
      {/* everything that lives in the scene moves with one camera */}
      <AbsoluteFill
        style={{
          transformOrigin: ORIGIN,
          scale: String(cameraScale(fr)),
          filter: `blur(${cameraBlur(fr)}px)`,
        }}
      >
        {/* 1. graded background (garden lights calmed, warm and dark) */}
        <Img src={staticFile(`bg/f${n}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />

        {/* 2. warm light pool behind his head (LGT-03) */}
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 380,
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(235,182,98,.55) 0%, rgba(235,182,98,0) 65%)",
            opacity: glow,
          }}
        />

        {/* 3. words BEHIND the sheikh (TXT-01) */}
        <Word at={f(0.52)} out={f(2.08) - 2} x={540} y={470} kind="gold" size={250}>
          واللهِ
        </Word>
        <Word at={f(3.58)} out={f(3.98) - 2} x={540} y={455} kind="gold" size={210}>
          عُمَرَ
        </Word>

        {/* 4. the sheikh, original colours */}
        <Img src={staticFile(`person/f${n}.webp`)} style={{ position: "absolute", left: 0, top: TOP, width: 1080, height: 1458 }} />

        {/* 5. words IN FRONT of his body */}
        <Word at={0} out={f(2.08) - 2} x={280} y={680} kind="small">
          سعيدٌ
        </Word>
        <Word at={f(0.36)} out={f(2.08) - 2} x={250} y={750} kind="small" size={46}>
          هذا
        </Word>
        <Word at={f(1.76)} out={f(2.08) - 1} x={810} y={720} kind="small" size={46}>
          لقد
        </Word>

        <Word at={f(2.08)} out={f(3.98) - 2} x={640} y={1110} kind="small" size={54}>
          لقد رأيتُني
        </Word>
        <Word at={f(2.72)} out={f(3.98) - 2} x={385} y={1110} kind="small" size={54}>
          وإنَّ
        </Word>

        <Word at={f(3.98)} out={f(5.5) - 2} x={540} y={1150} kind="gold" size={190}>
          لَمُوثِقي
        </Word>
        <CurvedLine at={f(4.86)} out={f(5.5) - 2} d="M 120 1080 Q 150 760 400 640" text="على الإسلامِ" />

        <Word at={f(5.5)} out={f(7.76) - 2} x={720} y={1235} kind="small" size={52}>
          أنا وأختُه
        </Word>
        <Word at={f(6.56)} out={f(7.76) - 2} x={330} y={1330} kind="gold" size={170}>
          فاطمة
        </Word>
        <Word at={f(7.04)} out={f(7.76) - 2} x={720} y={1470} kind="small" size={46}>
          قبل أن يُسلِمَ
        </Word>

        {/* 6. his hand in front of «فاطمة» (TXT-15) */}
        {handOn ? (
          <Img src={staticFile(`hand/f${n}.webp`)} style={{ position: "absolute", left: 0, top: TOP, width: 1080, height: 1458 }} />
        ) : null}

        {/* 7. the sheikh's explanation: energetic treatment */}
        <PixelReveal at={f(7.76)} out={f(9.22) + 12} x={540} y={1225} w={720} h={230}>
          يُوثِقُه
        </PixelReveal>
        <Word at={f(8.62)} out={f(9.22) + 12} x={540} y={1400} kind="chip" size={80}>
          يَربِطُه
        </Word>
      </AbsoluteFill>

      {/* screen-fixed: vignette and end dim (LGT-02) */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.72) 100%)",
        }}
      />
      <AbsoluteFill style={{ backgroundColor: "black", opacity: endDim }} />

      {/* source line (rule 9d) */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 1630px, rgba(0,0,0,.55) 1920px)" }} />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1700,
          textAlign: "center",
          direction: "rtl",
          fontFamily: "TJR",
          fontSize: 34,
          color: "#BDB9AC",
          WebkitTextStroke: "0.6px #BDB9AC",
          textShadow: "0 2px 5px rgba(0,0,0,.8)",
          opacity: sourceIn,
        }}
      >
        المصدر: سيرة الحبيب <span style={{ fontFamily: "AQ" }}>ﷺ</span> المبتدأ والخبر للشيخ سعيد الكملي
      </div>
      <div style={{ position: "absolute", left: 90, width: 900, top: 1770, height: 2, background: "rgba(235,182,98,.22)", opacity: sourceIn }}>
        <div style={{ width: `${(fr / DUR) * 100}%`, height: 2, background: "#EBB662", marginLeft: "auto" }} />
      </div>

      <Audio src={staticFile("voice.m4a")} />
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition id="SheikhKinetic" component={SheikhKinetic} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
  );
};

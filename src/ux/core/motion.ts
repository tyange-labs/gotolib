// 디자인 시스템(@tyange-labs/design-system) recipes/core에서 복사했다. 고칠 때는 디자인 시스템 쪽도 함께 고친다.
// 모든 움직임의 공통 값. 프레임워크 무관(motion-v · motion/react · Solid의 motion 모두 같은 모양을 받는다).
// 숫자를 컴포넌트에 직접 쓰지 않고 여기서 고른다. CSS 쪽 짝은 css/tokens.css의 --tl-spring-* (같은 숫자, `bun run springs`로 생성).
// 원칙과 이유: docs/motion.md

/**
 * 스프링 프리셋.
 * - tap: 눌렀을 때 줄었다 돌아오는 반응. 빠르고 거의 안 튄다
 * - swap: 글자·숫자가 위아래로 밀려 바뀔 때, 옆에서 미끄러져 들어오고 나갈 때
 * - list: 목록 항목이 나타나고 자리를 옮길 때(layout)
 * - sheet: 시트·펼침 상자처럼 큰 덩어리
 * - bounce: 체크·+ 같은 작은 요소가 통통 튀며 나타날 때
 */
export const SPRING = {
  tap: { type: "spring", stiffness: 600, damping: 30 },
  swap: { type: "spring", stiffness: 500, damping: 32 },
  list: { type: "spring", stiffness: 420, damping: 34 },
  sheet: { type: "spring", stiffness: 380, damping: 38 },
  bounce: { type: "spring", stiffness: 600, damping: 22 },
} as const;

/** 빠르게 시작해서 천천히 잦아드는 곡선(ease-out-expo 계열). */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * 뼈대 ↔ 내용 교차 페이드. 나가는 쪽과 들어오는 쪽에 같은 값을 쓴다 — 같은 시간 동안 겹쳐서 둘 다 안 보이는 순간(깜빡임)이 없다.
 * css/tokens.css의 --tl-duration-crossfade(280ms)와 같은 값.
 */
export const CROSSFADE = { duration: 0.28, ease: "easeOut" } as const;

/** 항목이 나타날 때의 가벼운 스프링. */
export const POP = { type: "spring", stiffness: 380, damping: 32 } as const;

/** 항목 i의 지연(초). 첫 항목은 바로, 상한(cap)이 있어 목록이 길어도 총 시간이 늘지 않는다. css의 --tl-stagger-step/cap과 같은 값(70ms, 5). */
export const stagger = (i: number, step = 0.07, cap = 5) => Math.min(Math.max(i, 0), cap) * step;

/**
 * 높이 펼침(max-height 방식). 열린 높이 만큼이 아니라 "화면에 보이는 만큼(cap)"만 움직이고, 끝나면 제한을 푼다.
 * 3000px짜리 목록을 0.4초에 늘리면 화면 안에서는 한 프레임에 끝나 툭 튀어나온 것처럼 보이기 때문이다.
 * overflow:hidden은 움직이는 동안만 건다(항상 걸면 테두리·배지가 잘리고 position:sticky가 갇힌다).
 * CSS만으로 충분하면 css/motion.css의 .tl-fold를 쓴다.
 */
export const fold = (cap: number) => ({
  hidden: { maxHeight: 0, opacity: 0, overflow: "hidden" },
  shown: { maxHeight: cap, opacity: 1, overflow: "hidden", transitionEnd: { maxHeight: "none", overflow: "visible" } },
  // 닫을 때는 cap에서 시작해(밖은 잘라 두고) 0으로 줄인다.
  leave: { maxHeight: [cap, 0], opacity: 0, overflow: "hidden" },
});

export const FOLD_TRANSITION = {
  maxHeight: { duration: 0.5, ease: [0.32, 0.72, 0, 1] },
  opacity: { duration: 0.28, ease: "easeOut" },
} as const;

/** 움직임 줄이기 설정(OS)을 켠 사용자인가. 스크롤·비행처럼 모션 라이브러리 밖의 움직임에서 확인한다. */
export const prefersReducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 부드럽게 스크롤한다. 움직임 줄이기면 바로 이동한다. window.scrollTo({behavior})를 직접 쓰지 않는다. */
export const smoothScrollTo = (top: number) => window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? "auto" : "smooth" });
